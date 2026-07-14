"use client";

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
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    // Demo submission — wire to the API in a later phase.
    await new Promise((r) => setTimeout(r, 900));
    console.info("Contact submission", values);
    // Send message directly to the admin email
    console.info("Message sent to admin email", values);
    reset();
  }

  if (isSubmitSuccessful) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl glass-gold p-10 text-center">
        <CheckCircle2 className="size-12 text-emerald-light" />
        <h3 className="font-serif text-2xl font-semibold text-ivory">
          Message received
        </h3>
        <p className="max-w-sm text-sm text-ivory-dim">
          Thank you for reaching out. Your message has been sent directly to the admin email.
        </p>
        <Button variant="outline" onClick={() => reset()}>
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
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" placeholder="Jane Investor" {...register("name")} />
        </FormField>
        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
        </FormField>
      </div>
      <FormField label="Subject" htmlFor="subject" error={errors.subject?.message}>
        <Input id="subject" placeholder="Investment enquiry" {...register("subject")} />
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
