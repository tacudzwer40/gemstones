import { NextResponse } from "next/server";
import { clearSessionCookie, getAuthResolution, getOrCreateVisitorId } from "@/lib/server/auth";
import { createCommunityPost } from "@/lib/server/store";
import type { PostTopic } from "@/lib/types";

const ALLOWED_TOPICS = new Set<PostTopic>(["Gemstones", "Market", "Strategy", "Gold"]);

export async function POST(request: Request) {
  const auth = await getAuthResolution();
  if (auth.banned) {
    const res = NextResponse.json(
      { error: auth.banReason || "Your access has been permanently removed.", banned: true },
      { status: 403 },
    );
    clearSessionCookie(res);
    return res;
  }

  if (!auth.user || (!auth.user.communityMember && auth.user.role !== "admin")) {
    return NextResponse.json(
      { error: "Join the community to publish posts." },
      { status: 401 },
    );
  }

  try {
    const body = (await request.json()) as {
      title?: string;
      topic?: PostTopic;
      content?: string;
    };

    const content = (body.content || "").trim();
    if (content.length < 5) {
      return NextResponse.json(
        { error: "Post content must be at least 5 characters." },
        { status: 400 },
      );
    }

    const topic: PostTopic =
      body.topic && ALLOWED_TOPICS.has(body.topic) ? body.topic : "Gemstones";

    const { visitorId } = await getOrCreateVisitorId();
    const post = createCommunityPost({
      author: auth.user,
      topic,
      title: body.title,
      content,
      pinned: false,
      isOfficialUpdate: false,
      visitorId,
    });

    return NextResponse.json({ post }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to publish post." }, { status: 500 });
  }
}
