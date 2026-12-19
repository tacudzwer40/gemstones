import { NextResponse } from "next/server";
import { clearSessionCookie, getAuthResolution } from "@/lib/server/auth";
import { readDb, toPublicUser } from "@/lib/server/store";

export async function GET() {
  const auth = await getAuthResolution();
  if (auth.banned) {
    const res = NextResponse.json(
      { error: auth.banReason || "Access permanently removed.", banned: true },
      { status: 403 },
    );
    clearSessionCookie(res);
    return res;
  }

  const db = readDb();
  const posts = [...db.posts].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const activeMembersCount = db.users.filter(
    (u) => u.communityMember && u.status === "active",
  ).length;

  return NextResponse.json({
    posts,
    activeMembersCount,
    communityOpen: db.settings.communityOpen,
    currentUser: auth.user ? toPublicUser(auth.user) : null,
  });
}
