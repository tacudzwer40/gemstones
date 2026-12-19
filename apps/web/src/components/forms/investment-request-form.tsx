"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, Input, Textarea } from "@/components/ui/field";
import { isAfricanCountryInput } from "@/lib/geo";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  country: z
    .string()
    .min(2, "Please enter your country")
    .refine((val) => !isAfricanCountryInput(val), {
      message: "Investment service is unavailable in African countries.",
    }),
  stoneInterest: z.string().optional(),
  amount: z.string().min(1, "Enter an allocation amount"),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function InvestmentRequestForm() {
  const searchParams = useSearchParams();
  const stoneParam = searchParams.get("stone") || "";
  const tierParam = searchParams.get("tier") || "";

  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      stoneInterest: stoneParam || tierParam || "",
    },
  });

  useEffect(() => {
    if (stoneParam || tierParam) {
      setValue("stoneInterest", stoneParam || tierParam);
    }
  }, [stoneParam, tierParam, setValue]);

  async function onSubmit(values: FormValues) {
    setServerError(null);
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "investment",
        name: values.name,
        email: values.email,
        country: values.country,
        stoneSlug: stoneParam || undefined,
        stoneName: values.stoneInterest || undefined,
        amount: values.amount,
        message: values.notes || `Requested allocation (${values.amount})`,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as { error?: string; banned?: boolean };
    if (res.status === 403 && data.banned) {
      window.location.href = "/banned";
      return;
    }
    if (!res.ok) {
      setServerError(data.error || "Unable to submit request.");
      return;
    }

    setSubmitted(true);
    reset();
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl glass-gold p-10 text-center">
        <CheckCircle2 className="size-12 text-emerald-light" />
        <h3 className="font-serif text-2xl font-semibold text-ivory">Request submitted</h3>
        <p className="max-w-sm text-sm text-ivory-dim">
          Your gemstone allocation request has been logged confidentially with our executive desk.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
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
        <FormField label="Country (Excl. Africa)" htmlFor="country" error={errors.country?.message}>
          <Input id="country" placeholder="Switzerland" {...register("country")} />
        </FormField>
        <FormField label="Allocation Amount (USD)" htmlFor="amount" error={errors.amount?.message}>
          <Input id="amount" placeholder="$100,000" {...register("amount")} />
        </FormField>
      </div>
      <FormField label="Target Stone or Tier (optional)" htmlFor="stoneInterest">
        <Input
          id="stoneInterest"
          placeholder="e.g. Sandawana Investment Emerald"
          {...register("stoneInterest")}
        />
      </FormField>
      <FormField label="Investment Notes (optional)" htmlFor="notes" error={errors.notes?.message}>
        <Textarea id="notes" placeholder="Tell us about your investment horizon and stone preferences" {...register("notes")} />
      </FormField>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Submitting…" : "Submit investment request"} <ArrowRight className="size-4" />
      </Button>
    </form>
  );
}
