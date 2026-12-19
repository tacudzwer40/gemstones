import { NextResponse } from "next/server";
import { clearSessionCookie, getAuthResolution } from "@/lib/server/auth";
import { readDb, writeDb } from "@/lib/server/store";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await getAuthResolution();
  if (auth.banned) {
    const res = NextResponse.json({ error: "Access removed.", banned: true }, { status: 403 });
    clearSessionCookie(res);
    return res;
  }
  if (!auth.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const db = readDb();
  const msg = db.messages.find((m) => m.id === id && m.toEmail === auth.user!.email);
  if (!msg) {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }

  msg.read = true;
  writeDb(db);
  return NextResponse.json({ ok: true });
}
