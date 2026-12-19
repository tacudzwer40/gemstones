import { NextResponse } from "next/server";
import { clearSessionCookie, getAuthResolution } from "@/lib/server/auth";
import { toPublicUser } from "@/lib/server/store";

export async function GET() {
  const auth = await getAuthResolution();
  if (auth.banned) {
    const res = NextResponse.json(
      { user: null, banned: true, reason: auth.banReason },
      { status: 403 },
    );
    clearSessionCookie(res);
    return res;
  }

  return NextResponse.json({
    user: auth.user ? toPublicUser(auth.user) : null,
    banned: false,
  });
}
