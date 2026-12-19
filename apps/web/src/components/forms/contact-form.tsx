"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, Input, Textarea } from "@/components/ui/field";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(3, "Please add a subject"),
  message: z.string().min(10, "Tell us a little more"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    // Open a blank tab now so the browser does not block the WhatsApp redirect after the request.
    const whatsappTab = window.open("about:blank", "_blank");
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "contact",
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      banned?: boolean;
      whatsappUrl?: string | null;
    };
    if (res.status === 403 && data.banned) {
      whatsappTab?.close();
      window.location.href = "/banned";
      return;
    }
    if (!res.ok) {
      whatsappTab?.close();
      setServerError(data.error || "Unable to send message.");
      return;
    }

    if (data.whatsappUrl && whatsappTab) {
      whatsappTab.location.href = data.whatsappUrl;
    } else {
      whatsappTab?.close();
    }
    setWhatsappUrl(data.whatsappUrl || null);
    setSubmitted(true);
    reset();
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl glass-gold p-10 text-center">
        <CheckCircle2 className="size-12 text-emerald-light" />
        <h3 className="font-serif text-2xl font-semibold text-ivory">
          Message received
        </h3>
        <p className="max-w-sm text-sm text-ivory-dim">
          Thank you for reaching out. Your inquiry has been delivered confidentially to our advisory team.
        </p>
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gold underline underline-offset-4"
          >
            Open WhatsApp if it did not open
          </a>
        )}
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 rounded-3xl glass p-8 shadow-luxe"
    >
      {serverError && (
        <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
          {serverError}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" placeholder="Jane Investor" {...register("name")} />
        </FormField>
        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
        </FormField>
      </div>
      <FormField label="Subject" htmlFor="subject" error={errors.subject?.message}>
        <Input id="subject" placeholder="Gemstone dossier enquiry" {...register("subject")} />
      </FormField>
      <FormField label="Message" htmlFor="message" error={errors.message?.message}>
        <Textarea id="message" placeholder="How can we help you?" {...register("message")} />
      </FormField>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send message"} <Send className="size-4" />
      </Button>
    </form>
  );
}
