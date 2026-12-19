import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import { addAuditLog, readDb, sendPrivateMessage, writeDb } from "@/lib/server/store";

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const db = readDb();
  return NextResponse.json({ messages: db.messages });
}

export async function POST(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      toEmail?: string;
      subject?: string;
      body?: string;
    };

    if (!body.toEmail?.trim() || !body.subject?.trim() || !body.body?.trim()) {
      return NextResponse.json(
        { error: "Recipient email, subject, and message body are required." },
        { status: 400 },
      );
    }

    const msg = sendPrivateMessage({
      toEmail: body.toEmail,
      sentByAdminEmail: auth.user.email,
      subject: body.subject,
      body: body.body,
    });

    return NextResponse.json({ message: msg }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to send message." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Message id is required." }, { status: 400 });
  }

  const db = readDb();
  db.messages = db.messages.filter((m) => m.id !== id);
  addAuditLog(db, auth.user.email, "PRIVATE_MESSAGE_DELETED", id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
