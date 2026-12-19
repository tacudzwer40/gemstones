import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import { addAuditLog, readDb, writeDb } from "@/lib/server/store";
import type { SiteSettings } from "@/lib/types";

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const db = readDb();
  return NextResponse.json({ settings: db.settings });
}

function normalizeWebsiteUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    if (!url.hostname || !url.hostname.includes(".")) return null;
    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const db = readDb();

    let nextPublicWebsiteUrl: string | undefined;
    let nextMovedToUrl: string | undefined;

    if (body.publicWebsiteUrl !== undefined) {
      const normalized = normalizeWebsiteUrl(String(body.publicWebsiteUrl));
      if (normalized === null) {
        return NextResponse.json(
          { error: "Enter a valid website URL, for example https://bold-minerals.com" },
          { status: 400 },
        );
      }
      nextPublicWebsiteUrl = normalized;
    }

    if (body.movedToUrl !== undefined) {
      const normalized = normalizeWebsiteUrl(String(body.movedToUrl));
      if (normalized === null) {
        return NextResponse.json(
          { error: "Enter a valid new website URL, for example https://bold-minerals-new.com" },
          { status: 400 },
        );
      }
      nextMovedToUrl = normalized;
    }

    if (body.siteName !== undefined) db.settings.siteName = body.siteName.trim();
    if (body.announcementEnabled !== undefined) {
      db.settings.announcementEnabled = Boolean(body.announcementEnabled);
    }
    if (body.announcementText !== undefined) {
      db.settings.announcementText = body.announcementText.trim();
    }
    if (body.maintenanceMode !== undefined) {
      db.settings.maintenanceMode = Boolean(body.maintenanceMode);
    }
    if (body.communityOpen !== undefined) {
      db.settings.communityOpen = Boolean(body.communityOpen);
    }
    if (body.heroBadge !== undefined) db.settings.heroBadge = body.heroBadge.trim();
    if (body.heroTitle !== undefined) db.settings.heroTitle = body.heroTitle.trim();
    if (body.heroSubtitle !== undefined) db.settings.heroSubtitle = body.heroSubtitle.trim();
    if (nextPublicWebsiteUrl !== undefined) db.settings.publicWebsiteUrl = nextPublicWebsiteUrl;
    if (nextMovedToUrl !== undefined) db.settings.movedToUrl = nextMovedToUrl;

    addAuditLog(db, auth.user.email, "SITE_SETTINGS_UPDATED", "settings");
    writeDb(db);

    return NextResponse.json({ settings: db.settings });
  } catch {
    return NextResponse.json({ error: "Unable to update settings." }, { status: 500 });
  }
}
