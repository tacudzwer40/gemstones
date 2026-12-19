import { NextResponse } from "next/server";
import { readDb } from "@/lib/server/store";

export const dynamic = "force-dynamic";

// Public endpoint used by the admin mobile app to find the current website URL.
export async function GET() {
  const db = readDb();
  const movedToUrl = db.settings.movedToUrl || "";
  const publicWebsiteUrl = db.settings.publicWebsiteUrl || "";
  const websiteUrl = movedToUrl || publicWebsiteUrl || "";

  return NextResponse.json(
    { websiteUrl, movedToUrl, publicWebsiteUrl },
    { headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}
