import { NextResponse, type NextRequest } from "next/server";
import { getCountryFromHeaders, isAfricanCountryCode } from "@/lib/geo";

const BYPASS_PREFIXES = [
  "/_next",
  "/favicon.ico",
  "/restricted",
  "/api/analytics/blocked",
  "/api/admin/geo-check",
];

export function proxy(request: NextRequest) {
  if (process.env.DISABLE_GEO_BLOCK === "true") {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  if (BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  if (/\.(?:svg|png|jpg|jpeg|webp|ico|css|js|map)$/i.test(pathname)) {
    return NextResponse.next();
  }

  const country = getCountryFromHeaders(request.headers);

  if (isAfricanCountryCode(country)) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        {
          error: "Service unavailable in African countries.",
          code: "GEO_RESTRICTED",
          country,
        },
        { status: 451 },
      );
    }

    const url = request.nextUrl.clone();
    url.pathname = "/restricted";
    url.searchParams.set("country", country ?? "AF");
    url.searchParams.set("from", pathname);

    return NextResponse.rewrite(url, { status: 451 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
