import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import {
  addAuditLog,
  createCommunityPost,
  readDb,
  writeDb,
} from "@/lib/server/store";
import type { PostTopic } from "@/lib/types";

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const db = readDb();
  const posts = [...db.posts].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      title?: string;
      topic?: PostTopic;
      content?: string;
      pinned?: boolean;
      isOfficialUpdate?: boolean;
    };

    const content = (body.content || "").trim();
    if (!content) {
      return NextResponse.json({ error: "Content is required." }, { status: 400 });
    }

    const post = createCommunityPost({
      author: auth.user,
      topic: body.topic || (body.isOfficialUpdate ? "Official Update" : "Gemstones"),
      title: body.title,
      content,
      pinned: body.pinned ?? Boolean(body.isOfficialUpdate),
      isOfficialUpdate: Boolean(body.isOfficialUpdate),
    });

    const db = readDb();
    addAuditLog(
      db,
      auth.user.email,
      body.isOfficialUpdate ? "OFFICIAL_UPDATE_PUBLISHED" : "ADMIN_POST_PUBLISHED",
      post.id,
      post.title || post.topic,
    );
    writeDb(db);

    return NextResponse.json({ post }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to publish post." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as { id?: string; pinned?: boolean };
    const db = readDb();
    const post = db.posts.find((p) => p.id === body.id);
    if (!post) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    post.pinned = body.pinned !== undefined ? Boolean(body.pinned) : !post.pinned;
    addAuditLog(db, auth.user.email, "POST_PIN_TOGGLED", post.id, String(post.pinned));
    writeDb(db);

    return NextResponse.json({ post });
  } catch {
    return NextResponse.json({ error: "Unable to update post." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const commentId = searchParams.get("commentId");

  const db = readDb();

  if (id && commentId) {
    const post = db.posts.find((p) => p.id === id);
    if (!post) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }
    post.comments = post.comments.filter((c) => c.id !== commentId);
    addAuditLog(db, auth.user.email, "COMMENT_DELETED", commentId, `Post ${id}`);
    writeDb(db);
    return NextResponse.json({ ok: true });
  }

  if (!id) {
    return NextResponse.json({ error: "Post id is required." }, { status: 400 });
  }

  db.posts = db.posts.filter((p) => p.id !== id);
  addAuditLog(db, auth.user.email, "POST_DELETED", id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
