import { NextResponse } from "next/server";
import { getOrCreateVisitorId } from "@/lib/server/auth";
import { recordInteraction } from "@/lib/server/store";
import { getCountryFromHeaders } from "@/lib/geo";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      country?: string;
      path?: string;
    };
    const country =
      (body.country || getCountryFromHeaders(request.headers) || "AF").toUpperCase();
    const path = (body.path || "/").slice(0, 140);
    const { visitorId } = await getOrCreateVisitorId();

    recordInteraction({
      type: "geo_blocked",
      label: `Blocked African access (${country})`,
      path,
      country,
      visitorId,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
