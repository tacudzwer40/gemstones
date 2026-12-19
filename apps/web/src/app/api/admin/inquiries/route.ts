import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import { readDb, updateInquiryStatus } from "@/lib/server/store";
import type { InquiryStatus } from "@/lib/types";

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const db = readDb();
  return NextResponse.json({ inquiries: db.inquiries });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as { id?: string; status?: InquiryStatus };
    if (!body.id || !body.status) {
      return NextResponse.json({ error: "id and status are required." }, { status: 400 });
    }

    const updated = updateInquiryStatus(body.id, body.status, auth.user.email);
    if (!updated) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }

    return NextResponse.json({ inquiry: updated });
  } catch {
    return NextResponse.json({ error: "Unable to update inquiry." }, { status: 500 });
  }
}
