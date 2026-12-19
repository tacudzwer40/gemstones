import { NextResponse } from "next/server";
import { getOrCreateVisitorId, VISITOR_COOKIE_NAME } from "@/lib/server/auth";
import { createInquiry, isPermanentlyBanned, readDb } from "@/lib/server/store";
import { buildWhatsAppUrl, getAdminContact, sendMail, type AdminIndex } from "@/lib/server/mail";
import { isAfricanCountryInput } from "@/lib/geo";
import type { InquiryKind } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      kind?: InquiryKind;
      name?: string;
      email?: string;
      country?: string;
      stoneSlug?: string;
      stoneName?: string;
      amount?: string;
      subject?: string;
      message?: string;
    };

    const kind: InquiryKind = body.kind === "investment" ? "investment" : "contact";
    const name = (body.name || "").trim();
    const email = (body.email || "").trim().toLowerCase();
    const country = (body.country || "").trim();
    const message = (body.message || "").trim();

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid name and email are required." }, { status: 400 });
    }

    if (kind === "investment" && country && isAfricanCountryInput(country)) {
      return NextResponse.json(
        {
          error:
            "Investment services are unavailable in African countries.",
          code: "GEO_RESTRICTED",
        },
        { status: 451 },
      );
    }

    const db = readDb();
    if (isPermanentlyBanned(email, db)) {
      return NextResponse.json(
        { error: "Access denied for this email address.", banned: true },
        { status: 403 },
      );
    }

    const { visitorId, isNew } = await getOrCreateVisitorId();
    const stone = body.stoneSlug
      ? db.stones.find((s) => s.slug === body.stoneSlug)
      : undefined;

    // Contact messages go to Admin 1 and Admin 2 in turn.
    let assignedAdmin: AdminIndex | undefined;
    if (kind === "contact") {
      const last = db.inquiries.find((i) => i.kind === "contact" && i.assignedAdmin);
      assignedAdmin = last?.assignedAdmin === 1 ? 2 : 1;
    }

    const finalMessage =
      message || (kind === "investment" ? "Requested stone allocation details." : "");

    const inquiry = createInquiry({
      kind,
      name,
      email,
      country,
      stoneSlug: stone?.slug || body.stoneSlug,
      stoneName: stone?.name || body.stoneName,
      amount: body.amount,
      subject: body.subject,
      message: finalMessage,
      visitorId,
      assignedAdmin,
    });

    let whatsappUrl: string | null = null;
    if (assignedAdmin) {
      const admin = getAdminContact(assignedAdmin);
      const subjectLine = (body.subject || "Website contact").trim();
      const text = [
        "New message from the Bold Minerals website contact form",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subjectLine}`,
        "",
        finalMessage,
      ].join("\n");
      await sendMail({
        to: admin.email,
        subject: `Website contact: ${subjectLine}`,
        text,
        user: admin.email,
        pass: admin.smtpPass,
      });
      whatsappUrl = buildWhatsAppUrl(admin.whatsapp, text);
    }

    const response = NextResponse.json({ inquiry, assignedAdmin, whatsappUrl }, { status: 201 });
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
    return NextResponse.json({ error: "Failed to submit inquiry." }, { status: 500 });
  }
}
