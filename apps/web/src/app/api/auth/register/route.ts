import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/server/crypto";
import {
  attachSessionCookie,
  clearSessionCookie,
  getOrCreateVisitorId,
  VISITOR_COOKIE_NAME,
} from "@/lib/server/auth";
import {
  addAuditLog,
  isPermanentlyBanned,
  normalizeEmail,
  readDb,
  recordInteraction,
  toPublicUser,
  writeDb,
} from "@/lib/server/store";
import { isAfricanCountryInput } from "@/lib/geo";
import type { UserRecord } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      firstName?: string;
      lastName?: string;
      name?: string;
      email?: string;
      country?: string;
      password?: string;
      joinCommunity?: boolean;
    };

    const email = normalizeEmail(body.email || "");
    const name = (
      body.name ||
      `${body.firstName || ""} ${body.lastName || ""}`.trim()
    ).trim();
    const country = (body.country || "").trim();
    const password = body.password || "";
    const joinCommunity = body.joinCommunity !== false;

    if (!email || !name || !country || password.length < 8) {
      return NextResponse.json(
        { error: "Name, valid email, country, and password (8+ chars) are required." },
        { status: 400 },
      );
    }

    if (isAfricanCountryInput(country)) {
      return NextResponse.json(
        {
          error:
            "Registration is unavailable in African countries. This platform is available worldwide except in African countries.",
          code: "GEO_RESTRICTED",
        },
        { status: 451 },
      );
    }

    const db = readDb();

    if (joinCommunity && !db.settings.communityOpen) {
      return NextResponse.json(
        { error: "Public community registration is currently paused by the administrator." },
        { status: 403 },
      );
    }

    const ban = isPermanentlyBanned(email, db);
    if (ban) {
      const res = NextResponse.json(
        {
          error: "This email was permanently removed from the community and cannot rejoin.",
          banned: true,
        },
        { status: 403 },
      );
      clearSessionCookie(res);
      return res;
    }

    const existing = db.users.find((u) => u.email === email);
    if (existing) {
      if (existing.role === "admin") {
        return NextResponse.json(
          { error: "This email address is reserved." },
          { status: 403 },
        );
      }
      if (existing.status === "permanently_removed") {
        return NextResponse.json(
          { error: "This account has been permanently removed.", banned: true },
          { status: 403 },
        );
      }
      return NextResponse.json(
        { error: "An account with this email already exists. Please sign in instead." },
        { status: 409 },
      );
    }

    const now = new Date().toISOString();
    const newUser: UserRecord = {
      id: `usr_${crypto.randomBytes(6).toString("hex")}`,
      name,
      email,
      passwordHash: hashPassword(password),
      role: "member",
      country,
      communityMember: joinCommunity,
      joinedCommunityAt: joinCommunity ? now : undefined,
      status: "active",
      createdAt: now,
      lastActiveAt: now,
    };

    db.users.unshift(newUser);
    addAuditLog(db, email, joinCommunity ? "MEMBER_REGISTERED_AND_JOINED" : "MEMBER_REGISTERED", email, country);
    writeDb(db);

    const { visitorId, isNew } = await getOrCreateVisitorId();
    if (joinCommunity) {
      recordInteraction({
        type: "community_join",
        label: `${name} (${country}) joined community`,
        path: "/register",
        country,
        visitorId,
      });
    }

    const response = NextResponse.json({ user: toPublicUser(newUser) }, { status: 201 });
    attachSessionCookie(response, newUser);
    if (isNew) {
      response.cookies.set(VISITOR_COOKIE_NAME, visitorId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 365 * 24 * 60 * 60,
      });
    }
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to complete registration." }, { status: 500 });
  }
}
