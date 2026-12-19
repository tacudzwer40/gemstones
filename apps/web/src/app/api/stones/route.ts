import { NextResponse } from "next/server";
import { readDb } from "@/lib/server/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const db = readDb();
  const stones = db.stones.filter((s) => {
    if (!s.published) return false;
    if (category && category !== "all" && s.category !== category) return false;
    if (featured === "true" && !s.featured) return false;
    if (
      q &&
      !s.name.toLowerCase().includes(q) &&
      !s.type.toLowerCase().includes(q) &&
      !s.origin.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  return NextResponse.json({ stones });
}
