import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import { createStone, readDb } from "@/lib/server/store";
import type { StoneAvailability, StoneCategory, StoneSpec } from "@/lib/types";

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const db = readDb();
  return NextResponse.json({ stones: db.stones });
}

export async function POST(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      name?: string;
      category?: StoneCategory;
      type?: string;
      purity?: string;
      origin?: string;
      availability?: StoneAvailability;
      priceIndicator?: string;
      gradient?: string;
      imageUrl?: string;
      summary?: string;
      investmentThesis?: string;
      specs?: StoneSpec[];
      featured?: boolean;
      published?: boolean;
    };

    if (!body.name?.trim() || !body.type?.trim() || !body.summary?.trim()) {
      return NextResponse.json(
        { error: "Stone name, type, and summary are required." },
        { status: 400 },
      );
    }

    const stone = createStone({
      name: body.name,
      category: body.category === "gold" ? "gold" : "gemstones",
      type: body.type,
      purity: body.purity || "Certified Grade",
      origin: body.origin || "Certified Vault Origin",
      availability: body.availability || "In Stock",
      priceIndicator: body.priceIndicator || "By Request",
      gradient: body.gradient,
      imageUrl: body.imageUrl,
      summary: body.summary,
      investmentThesis: body.investmentThesis,
      specs: body.specs,
      featured: body.featured ?? true,
      published: body.published ?? true,
      actorEmail: auth.user.email,
    });

    return NextResponse.json({ stone }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create stone." }, { status: 500 });
  }
}
