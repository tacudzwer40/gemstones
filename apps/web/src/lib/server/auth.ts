import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { signSessionToken, verifySessionToken } from "@/lib/server/crypto";
import { isPermanentlyBanned, normalizeEmail, readDb } from "@/lib/server/store";
import type { UserRecord } from "@/lib/types";

export const SESSION_COOKIE_NAME = "aurelia_session";
export const VISITOR_COOKIE_NAME = "aurelia_vid";

export interface AuthResolution {
  user: UserRecord | null;
  banned: boolean;
  banReason?: string;
}

export async function getAuthResolution(): Promise<AuthResolution> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return { user: null, banned: false };
  }

  const payload = verifySessionToken(token);
  if (!payload) {
    return { user: null, banned: false };
  }

  const db = readDb();
  const email = normalizeEmail(payload.email);
  const ban = isPermanentlyBanned(email, db);
  if (ban) {
    return { user: null, banned: true, banReason: ban.reason };
  }

  const user = db.users.find((u) => u.email === email && u.id === payload.userId);
  if (!user) {
    return { user: null, banned: false };
  }

  if (user.status === "permanently_removed") {
    return {
      user: null,
      banned: true,
      banReason: "Your access to this community has been permanently removed.",
    };
  }

  if (user.status === "suspended") {
    return {
      user: null,
      banned: true,
      banReason: "Your account is currently suspended.",
    };
  }

  return { user, banned: false };
}

export async function requireAdminUser(): Promise<
  { ok: true; user: UserRecord } | { ok: false; response: NextResponse }
> {
  const auth = await getAuthResolution();
  if (auth.banned) {
    const res = NextResponse.json(
      { error: auth.banReason || "Access permanently revoked." },
      { status: 403 },
    );
    clearSessionCookie(res);
    return { ok: false, response: res };
  }

  if (!auth.user || auth.user.role !== "admin") {
    return {
      ok: false,
      response: NextResponse.json({ error: "Administrator authorization required." }, { status: 401 }),
    };
  }

  return { ok: true, user: auth.user };
}

export function attachSessionCookie(response: NextResponse, user: UserRecord): void {
  const token = signSessionToken({
    userId: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  });

  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getOrCreateVisitorId(): Promise<{ visitorId: string; isNew: boolean }> {
  const cookieStore = await cookies();
  const existing = cookieStore.get(VISITOR_COOKIE_NAME)?.value;
  if (existing && existing.length >= 8) {
    return { visitorId: existing, isNew: false };
  }
  const hdrs = await headers();
  const ua = hdrs.get("user-agent") || "ua";
  const seed = `${Date.now()}-${Math.random()}-${ua}`;
  const visitorId = "vis_" + crypto.createHash("sha256").update(seed).digest("hex").slice(0, 16);
  return { visitorId, isNew: true };
}
