import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import { addAuditLog, readDb, writeDb } from "@/lib/server/store";
import type { StoneAvailability, StoneCategory, StoneSpec } from "@/lib/types";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const db = readDb();
  const stone = db.stones.find((s) => s.id === id);
  if (!stone) {
    return NextResponse.json({ error: "Stone not found." }, { status: 404 });
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      category?: StoneCategory;
      type?: string;
      purity?: string;
      origin?: string;
      availability?: StoneAvailability;
      priceIndicator?: string;
      imageUrl?: string;
      summary?: string;
      investmentThesis?: string;
      specs?: StoneSpec[];
      featured?: boolean;
      published?: boolean;
    };

    if (body.name !== undefined) stone.name = body.name.trim();
    if (body.category !== undefined) stone.category = body.category;
    if (body.type !== undefined) stone.type = body.type.trim();
    if (body.purity !== undefined) stone.purity = body.purity.trim();
    if (body.origin !== undefined) stone.origin = body.origin.trim();
    if (body.availability !== undefined) stone.availability = body.availability;
    if (body.priceIndicator !== undefined) stone.priceIndicator = body.priceIndicator.trim();
    if (body.imageUrl !== undefined) stone.imageUrl = body.imageUrl.trim() || undefined;
    if (body.summary !== undefined) stone.summary = body.summary.trim();
    if (body.investmentThesis !== undefined) stone.investmentThesis = body.investmentThesis.trim();
    if (body.specs !== undefined) stone.specs = body.specs;
    if (body.featured !== undefined) stone.featured = Boolean(body.featured);
    if (body.published !== undefined) stone.published = Boolean(body.published);
    stone.updatedAt = new Date().toISOString();

    addAuditLog(db, auth.user.email, "STONE_UPDATED", stone.slug, stone.name);
    writeDb(db);
    return NextResponse.json({ stone });
  } catch {
    return NextResponse.json({ error: "Unable to update stone." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const db = readDb();
  const existing = db.stones.find((s) => s.id === id);
  if (!existing) {
    return NextResponse.json({ error: "Stone not found." }, { status: 404 });
  }

  db.stones = db.stones.filter((s) => s.id !== id);
  addAuditLog(db, auth.user.email, "STONE_DELETED", existing.slug, existing.name);
  writeDb(db);

  return NextResponse.json({ ok: true });
}
