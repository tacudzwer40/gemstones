import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/server/crypto";
import {
  attachSessionCookie,
  clearSessionCookie,
  getAuthResolution,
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
    const auth = await getAuthResolution();
    if (auth.banned) {
      const res = NextResponse.json(
        { error: auth.banReason || "Your access has been permanently removed.", banned: true },
        { status: 403 },
      );
      clearSessionCookie(res);
      return res;
    }

    const db = readDb();

    // Case 1: Already logged-in user activating community membership
    if (auth.user) {
      if (auth.user.communityMember) {
        return NextResponse.json({ user: toPublicUser(auth.user), alreadyMember: true });
      }
      if (!db.settings.communityOpen) {
        return NextResponse.json(
          { error: "Public community registration is currently paused by the administrator." },
          { status: 403 },
        );
      }

      const target = db.users.find((u) => u.id === auth.user!.id);
      if (target) {
        target.communityMember = true;
        target.joinedCommunityAt = new Date().toISOString();
        addAuditLog(db, target.email, "COMMUNITY_JOINED", target.email);
        writeDb(db);

        const { visitorId, isNew } = await getOrCreateVisitorId();
        recordInteraction({
          type: "community_join",
          label: `${target.name} joined community`,
          path: "/community",
          country: target.country,
          visitorId,
        });

        const res = NextResponse.json({ user: toPublicUser(target) });
        if (isNew) {
          res.cookies.set(VISITOR_COOKIE_NAME, visitorId, {
            httpOnly: true,
            sameSite: "lax",
            path: "/",
            maxAge: 365 * 24 * 60 * 60,
          });
        }
        return res;
      }
    }

    // Case 2: New visitor joining community directly from /community
    if (!db.settings.communityOpen) {
      return NextResponse.json(
        { error: "Public community joins are currently paused by the administrator." },
        { status: 403 },
      );
    }

    const body = (await request.json()) as {
      name?: string;
      email?: string;
      country?: string;
      password?: string;
    };

    const name = (body.name || "").trim();
    const email = normalizeEmail(body.email || "");
    const country = (body.country || "").trim();
    const password = body.password || "";

    if (!name || !email || !email.includes("@") || !country || password.length < 8) {
      return NextResponse.json(
        { error: "Full name, valid email, country, and password (8+ chars) are required." },
        { status: 400 },
      );
    }

    if (isAfricanCountryInput(country)) {
      return NextResponse.json(
        {
          error:
            "Community membership is unavailable in African countries.",
          code: "GEO_RESTRICTED",
        },
        { status: 451 },
      );
    }

    const ban = isPermanentlyBanned(email, db);
    if (ban) {
      const res = NextResponse.json(
        {
          error: "This email has been permanently removed from the community forever.",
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
        return NextResponse.json({ error: "Reserved email address." }, { status: 403 });
      }
      if (existing.status === "permanently_removed") {
        return NextResponse.json(
          { error: "Your access has been permanently removed.", banned: true },
          { status: 403 },
        );
      }
      return NextResponse.json(
        { error: "An account with this email already exists. Please sign in to access the community." },
        { status: 409 },
      );
    }

    const now = new Date().toISOString();
    const newMember: UserRecord = {
      id: `usr_${crypto.randomBytes(6).toString("hex")}`,
      name,
      email,
      passwordHash: hashPassword(password),
      role: "member",
      country,
      communityMember: true,
      joinedCommunityAt: now,
      status: "active",
      createdAt: now,
      lastActiveAt: now,
    };

    db.users.unshift(newMember);
    addAuditLog(db, email, "COMMUNITY_JOINED", email, country);
    writeDb(db);

    const { visitorId, isNew } = await getOrCreateVisitorId();
    recordInteraction({
      type: "community_join",
      label: `${name} (${country}) joined community`,
      path: "/community",
      country,
      visitorId,
    });

    const response = NextResponse.json({ user: toPublicUser(newMember) }, { status: 201 });
    attachSessionCookie(response, newMember);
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
    return NextResponse.json({ error: "Unable to join community." }, { status: 500 });
  }
}
