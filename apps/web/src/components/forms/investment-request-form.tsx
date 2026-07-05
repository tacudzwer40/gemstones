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
  phone: z.string().min(6, "Enter a valid phone number"),
  country: z.string().min(2, "Please enter your country"),
  packageName: z.string().min(1, "Select a package"),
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
    reset();
  }

  if (isSubmitSuccessful) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl glass-gold p-10 text-center">
        <CheckCircle2 className="size-12 text-emerald-light" />
        <h3 className="font-serif text-2xl font-semibold text-ivory">Request submitted</h3>
        <p className="max-w-sm text-sm text-ivory-dim">
          A dedicated advisor will contact you to complete verification and discuss allocation.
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
        <FormField label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <Input id="phone" placeholder="+44 20 0000 0000" {...register("phone")} />
        </FormField>
        <FormField label="Country" htmlFor="country" error={errors.country?.message}>
          <Input id="country" placeholder="United Kingdom" {...register("country")} />
        </FormField>
        <FormField label="Package" htmlFor="packageName" error={errors.packageName?.message}>
          <Select id="packageName" defaultValue="" {...register("packageName")}>
            <option value="" disabled>
              Select a package
            </option>
            {investmentPackages.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name} · from {p.minimum}
              </option>
            ))}
          </Select>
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
