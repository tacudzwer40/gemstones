import { NextResponse } from "next/server";
import { verifyPassword } from "@/lib/server/crypto";
import { attachSessionCookie, clearSessionCookie } from "@/lib/server/auth";
import {
  isPermanentlyBanned,
  normalizeEmail,
  readDb,
  toPublicUser,
  writeDb,
} from "@/lib/server/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = normalizeEmail(body.email || "");
    const password = body.password || "";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const db = readDb();
    const ban = isPermanentlyBanned(email, db);
    if (ban) {
      const res = NextResponse.json(
        {
          error: "Your access to this community and platform has been permanently removed.",
          banned: true,
          reason: ban.reason,
        },
        { status: 403 },
      );
      clearSessionCookie(res);
      return res;
    }

    const user = db.users.find((u) => u.email === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    if (user.status === "permanently_removed") {
      const res = NextResponse.json(
        { error: "Your account has been permanently removed.", banned: true },
        { status: 403 },
      );
      clearSessionCookie(res);
      return res;
    }

    if (user.status === "suspended") {
      const res = NextResponse.json(
        { error: "Your account is currently suspended. Contact support.", banned: true },
        { status: 403 },
      );
      clearSessionCookie(res);
      return res;
    }

    user.lastActiveAt = new Date().toISOString();
    writeDb(db);

    const response = NextResponse.json({
      user: toPublicUser(user),
    });
    attachSessionCookie(response, user);
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to process sign-in." }, { status: 500 });
  }
}
