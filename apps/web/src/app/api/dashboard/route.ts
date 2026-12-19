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

  if (!auth.user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const db = readDb();
  const messages = db.messages.filter((m) => m.toEmail === auth.user!.email);
  const myInquiries = db.inquiries.filter((i) => i.email === auth.user!.email);
  const officialUpdates = db.posts.filter((p) => p.isOfficialUpdate).slice(0, 5);

  return NextResponse.json({
    user: toPublicUser(auth.user),
    messages,
    inquiries: myInquiries,
    officialUpdates,
    communityMembersCount: db.users.filter((u) => u.communityMember && u.status === "active").length,
  });
}
