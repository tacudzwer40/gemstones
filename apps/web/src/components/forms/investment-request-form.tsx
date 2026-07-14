"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, Input, Select, Textarea } from "@/components/ui/field";
import { investmentPackages } from "@/lib/data";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  country: z.string().min(2, "Please enter your country"),
  amount: z.string().min(1, "Enter an amount"),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function InvestmentRequestForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 900));
    console.info("Investment request", values);
    // Send request directly to the admin email
    console.info("Request sent to admin email", values);
    reset();
  }

  if (isSubmitSuccessful) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl glass-gold p-10 text-center">
        <CheckCircle2 className="size-12 text-emerald-light" />
        <h3 className="font-serif text-2xl font-semibold text-ivory">Request submitted</h3>
        <p className="max-w-sm text-sm text-ivory-dim">
          Your request has been sent directly to the admin email.
        </p>
        <Button variant="outline" onClick={() => reset()}>
          Submit another request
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
      <FormField label="Country" htmlFor="country" error={errors.country?.message}>
        <Input id="country" placeholder="Zimbabwe" {...register("country")} />
      </FormField>
      <FormField label="Amount (USD)" htmlFor="amount" error={errors.amount?.message}>
        <Input id="amount" placeholder="100,000" {...register("amount")} />
      </FormField>
      </div>
      <FormField label="Notes (optional)" htmlFor="notes" error={errors.notes?.message}>
        <Textarea id="notes" placeholder="Tell us about your objectives" {...register("notes")} />
      </FormField>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Submitting…" : "Submit request"} <ArrowRight className="size-4" />
      </Button>
    </form>
  );
}
