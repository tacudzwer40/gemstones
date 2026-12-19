import { NextResponse } from "next/server";
import { clearSessionCookie, getAuthResolution, getOrCreateVisitorId } from "@/lib/server/auth";
import { readDb, recordInteraction, writeDb } from "@/lib/server/store";

export async function POST(
  _request: Request,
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

  const { id } = await params;
  const db = readDb();
  const post = db.posts.find((p) => p.id === id);
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  const { visitorId } = await getOrCreateVisitorId();
  const actorKey = auth.user?.email || visitorId;
  const alreadyLiked = post.likedByEmails.includes(actorKey);

  if (alreadyLiked) {
    post.likedByEmails = post.likedByEmails.filter((e) => e !== actorKey);
    post.likesCount = Math.max(0, post.likesCount - 1);
  } else {
    post.likedByEmails.push(actorKey);
    post.likesCount += 1;
  }

  writeDb(db);

  recordInteraction({
    type: "community_like",
    label: `${alreadyLiked ? "Unliked" : "Liked"} post: ${post.title || post.topic}`,
    path: "/community",
    country: auth.user?.country || "INTL",
    visitorId,
  });

  return NextResponse.json({
    likesCount: post.likesCount,
    liked: !alreadyLiked,
  });
}
