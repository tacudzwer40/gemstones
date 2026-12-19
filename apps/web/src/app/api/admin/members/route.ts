import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import { hashPassword } from "@/lib/server/crypto";
import {
  addAuditLog,
  isPermanentlyBanned,
  normalizeEmail,
  permanentlyRemoveMember,
  readDb,
  recordInteraction,
  toPublicUser,
  writeDb,
} from "@/lib/server/store";
import type { UserRecord } from "@/lib/types";

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const db = readDb();
  const members = db.users
    .filter((u) => u.role !== "admin")
    .map(toPublicUser);

  return NextResponse.json({
    members,
    permanentBans: db.permanentBans,
  });
}

export async function POST(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      country?: string;
      password?: string;
      notes?: string;
    };

    const email = normalizeEmail(body.email || "");
    const name = (body.name || email.split("@")[0] || "Community Member").trim();
    const country = (body.country || "International").trim();
    const password = body.password?.trim() || "InvestorMember123!";

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email address is required." }, { status: 400 });
    }

    const db = readDb();
    const ban = isPermanentlyBanned(email, db);
    if (ban) {
      return NextResponse.json(
        {
          error: `This email (${email}) was permanently removed forever on ${new Date(ban.removedAt).toLocaleDateString()} and cannot be re-added.`,
        },
        { status: 403 },
      );
    }

    const existing = db.users.find((u) => u.email === email);
    if (existing) {
      if (existing.role === "admin") {
        return NextResponse.json({ error: "Email belongs to an administrator." }, { status: 400 });
      }
      if (!existing.communityMember) {
        existing.communityMember = true;
        existing.joinedCommunityAt = new Date().toISOString();
        existing.status = "active";
        addAuditLog(db, auth.user.email, "ADMIN_ADDED_TO_COMMUNITY", email, name);
        writeDb(db);
        return NextResponse.json({ member: toPublicUser(existing) });
      }
      return NextResponse.json(
        { error: "This person is already a community member." },
        { status: 409 },
      );
    }

    const now = new Date().toISOString();
    const member: UserRecord = {
      id: `usr_${crypto.randomBytes(6).toString("hex")}`,
      name,
      email,
      passwordHash: hashPassword(password),
      role: "member",
      country,
      communityMember: true,
      joinedCommunityAt: now,
      status: "active",
      notes: body.notes?.trim() || `Added by ${auth.user.email}`,
      createdAt: now,
      lastActiveAt: now,
    };

    db.users.unshift(member);
    addAuditLog(db, auth.user.email, "ADMIN_ADDED_COMMUNITY_MEMBER", email, `${name} (${country})`);
    writeDb(db);

    recordInteraction({
      type: "community_join",
      label: `${name} added to community by admin`,
      path: "/admin/operations",
      country,
      visitorId: `admin_add_${member.id}`,
    });

    return NextResponse.json({ member: toPublicUser(member) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to add member." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      email?: string;
      action?: "remove_forever" | "suspend" | "restore";
      reason?: string;
      removePosts?: boolean;
    };

    const email = normalizeEmail(body.email || "");
    if (!email) {
      return NextResponse.json({ error: "Member email is required." }, { status: 400 });
    }

    if (body.action === "remove_forever") {
      const result = permanentlyRemoveMember({
        email,
        adminEmail: auth.user.email,
        reason: body.reason,
        removePosts: body.removePosts ?? true,
      });
      if (!result.ok) {
        return NextResponse.json({ error: result.error }, { status: 400 });
      }
      const db = readDb();
      return NextResponse.json({
        ok: true,
        members: db.users.filter((u) => u.role !== "admin").map(toPublicUser),
        permanentBans: db.permanentBans,
      });
    }

    const db = readDb();
    if (isPermanentlyBanned(email, db)) {
      return NextResponse.json(
        { error: "Permanently removed members cannot be restored." },
        { status: 403 },
      );
    }

    const user = db.users.find((u) => u.email === email && u.role !== "admin");
    if (!user) {
      return NextResponse.json({ error: "Member not found." }, { status: 404 });
    }

    if (body.action === "suspend") {
      user.status = "suspended";
      addAuditLog(db, auth.user.email, "MEMBER_SUSPENDED", email, body.reason);
    } else if (body.action === "restore") {
      user.status = "active";
      user.communityMember = true;
      addAuditLog(db, auth.user.email, "MEMBER_RESTORED", email);
    } else {
      return NextResponse.json({ error: "Invalid member action." }, { status: 400 });
    }

    writeDb(db);
    return NextResponse.json({
      ok: true,
      members: db.users.filter((u) => u.role !== "admin").map(toPublicUser),
      permanentBans: db.permanentBans,
    });
  } catch {
    return NextResponse.json({ error: "Unable to update member." }, { status: 500 });
  }
}
