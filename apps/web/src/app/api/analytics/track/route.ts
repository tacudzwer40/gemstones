import { NextResponse } from "next/server";
import { getOrCreateVisitorId, VISITOR_COOKIE_NAME } from "@/lib/server/auth";
import { recordInteraction } from "@/lib/server/store";
import { getCountryFromHeaders } from "@/lib/geo";
import type { InteractionEventType } from "@/lib/types";

const ALLOWED_TYPES = new Set<InteractionEventType>([
  "page_view",
  "stone_view",
  "community_share",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      type?: InteractionEventType;
      path?: string;
      label?: string;
      stoneSlug?: string;
    };

    const type: InteractionEventType =
      body.type && ALLOWED_TYPES.has(body.type) ? body.type : "page_view";
    const path = (body.path || "/").slice(0, 140);
    const label = (body.label || path).slice(0, 140);
    const country = getCountryFromHeaders(request.headers) || "INTL";

    const { visitorId, isNew } = await getOrCreateVisitorId();

    recordInteraction({
      type,
      label,
      path,
      country,
      visitorId,
      stoneSlug: body.stoneSlug,
    });

    const response = NextResponse.json({ ok: true });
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
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
