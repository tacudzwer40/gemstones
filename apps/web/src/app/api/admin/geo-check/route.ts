import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import { AFRICAN_COUNTRIES, getCountryName, isAfricanCountryCode } from "@/lib/geo";

export async function GET(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const country = (searchParams.get("country") || "US").trim().toUpperCase();
  const blocked = isAfricanCountryCode(country);

  return NextResponse.json({
    country,
    countryName: getCountryName(country),
    blocked,
    status: blocked ? "BLOCKED_AFRICA" : "ALLOWED_WORLDWIDE",
    blockedCountriesCount: Object.keys(AFRICAN_COUNTRIES).length,
  });
}
