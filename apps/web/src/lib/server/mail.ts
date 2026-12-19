import nodemailer from "nodemailer";

export type AdminIndex = 1 | 2;

export interface AdminContact {
  index: AdminIndex;
  email: string;
  whatsapp: string;
  smtpPass: string;
}

export function getAdminContact(index: AdminIndex): AdminContact {
  const email =
    index === 1
      ? process.env.ADMIN1_EMAIL || "admin1@aurelia.com"
      : process.env.ADMIN2_EMAIL || "admin2@aurelia.com";
  const whatsapp = index === 1 ? process.env.ADMIN1_WHATSAPP || "" : process.env.ADMIN2_WHATSAPP || "";
  const smtpPass =
    index === 1
      ? process.env.ADMIN1_SMTP_PASS || process.env.SMTP_PASS || ""
      : process.env.ADMIN2_SMTP_PASS || process.env.SMTP_PASS || "";
  return {
    index,
    email: email.trim().toLowerCase(),
    whatsapp: whatsapp.replace(/[^\d]/g, ""),
    smtpPass,
  };
}

export function buildWhatsAppUrl(whatsapp: string, text: string): string | null {
  if (!whatsapp) return null;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
}

export async function sendMail(params: {
  to: string;
  subject: string;
  text: string;
  user?: string;
  pass?: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const host = process.env.SMTP_HOST;
  const user = params.user || process.env.SMTP_USER || "";
  const pass = params.pass ?? process.env.SMTP_PASS ?? "";
  if (!host || !user || !pass) {
    console.error("SMTP is not configured: set SMTP_HOST, SMTP_USER, SMTP_PASS.");
    return { sent: false, reason: "SMTP not configured" };
  }
  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: { user, pass },
  });
  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM || user,
      to: params.to,
      subject: params.subject,
      text: params.text,
    });
    return { sent: true };
  } catch (error) {
    console.error("Failed to send admin email:", error);
    return { sent: false, reason: "Email delivery failed" };
  }
}
