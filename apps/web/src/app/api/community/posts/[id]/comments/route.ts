import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { clearSessionCookie, getAuthResolution, getOrCreateVisitorId } from "@/lib/server/auth";
import { readDb, recordInteraction, writeDb } from "@/lib/server/store";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await getAuthResolution();
  if (auth.banned) {
    const res = NextResponse.json(
      { error: auth.banReason || "Access permanently removed.", banned: true },
      { status: 403 },
    );
    clearSessionCookie(res);
    return res;
  }

  if (!auth.user || (!auth.user.communityMember && auth.user.role !== "admin")) {
    return NextResponse.json(
      { error: "Join the community to post comments." },
      { status: 401 },
    );
  }

  const { id } = await params;
  const body = (await request.json().catch(() => ({}))) as { content?: string };
  const content = (body.content || "").trim();

  if (content.length < 2) {
    return NextResponse.json({ error: "Comment cannot be empty." }, { status: 400 });
  }

  const db = readDb();
  const post = db.posts.find((p) => p.id === id);
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  const comment = {
    id: `cmt_${crypto.randomBytes(5).toString("hex")}`,
    authorId: auth.user.id,
    authorName: auth.user.role === "admin" ? `${auth.user.name} (Admin)` : auth.user.name,
    authorEmail: auth.user.email,
    content,
    createdAt: new Date().toISOString(),
  };

  post.comments.push(comment);
  writeDb(db);

  const { visitorId } = await getOrCreateVisitorId();
  recordInteraction({
    type: "community_comment",
    label: `${auth.user.name} commented on ${post.title || post.topic}`,
    path: "/community",
    country: auth.user.country,
    visitorId,
  });

  return NextResponse.json({ comment }, { status: 201 });
}
