"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, Input } from "@/components/ui/field";
import { isAfricanCountryInput } from "@/lib/geo";
import type { PublicUser } from "@/lib/types";

const schema = z
  .object({
    firstName: z.string().min(2, "Enter your first name"),
    lastName: z.string().min(2, "Enter your last name"),
    email: z.string().email("Enter a valid email"),
    country: z
      .string()
      .min(2, "Enter your country")
      .refine((val) => !isAfricanCountryInput(val), {
        message: "Service is unavailable in African countries.",
      }),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirm: z.string(),
    joinCommunity: z.boolean().optional(),
    terms: z.literal(true, { message: "You must accept the terms" }),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { joinCommunity: true },
  });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        country: values.country,
        password: values.password,
        joinCommunity: values.joinCommunity !== false,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as {
      user?: PublicUser;
      error?: string;
      banned?: boolean;
      code?: string;
    };

    if (res.status === 403 && data.banned) {
      window.location.href = "/banned";
      return;
    }

    if (res.status === 451 || data.code === "GEO_RESTRICTED") {
      window.location.href = "/restricted";
      return;
    }

    if (!res.ok || !data.user) {
      setServerError(data.error || "Unable to create account.");
      return;
    }

    window.location.href = values.joinCommunity !== false ? "/community" : "/dashboard";
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 text-left">
      {serverError && (
        <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
          {serverError}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="First name" htmlFor="firstName" error={errors.firstName?.message}>
          <Input id="firstName" placeholder="Jane" {...register("firstName")} />
        </FormField>
        <FormField label="Last name" htmlFor="lastName" error={errors.lastName?.message}>
          <Input id="lastName" placeholder="Investor" {...register("lastName")} />
        </FormField>
      </div>
      <FormField label="Email" htmlFor="email" error={errors.email?.message}>
        <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
      </FormField>
      <FormField label="Country (Worldwide, excl. Africa)" htmlFor="country" error={errors.country?.message}>
        <Input id="country" placeholder="United Kingdom" {...register("country")} />
      </FormField>
      <FormField label="Password" htmlFor="password" error={errors.password?.message}>
        <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
      </FormField>
      <FormField label="Confirm password" htmlFor="confirm" error={errors.confirm?.message}>
        <Input id="confirm" type="password" placeholder="••••••••" {...register("confirm")} />
      </FormField>
      <label className="flex items-start gap-3 text-sm text-ivory-dim">
        <input type="checkbox" className="mt-1 accent-gold" {...register("joinCommunity")} />
        <span>
          Join the Bold Minerals Investor Community to receive official stone drops and market updates.
        </span>
      </label>
      <label className="flex items-start gap-3 text-sm text-ivory-dim">
        <input type="checkbox" className="mt-1 accent-gold" {...register("terms")} />
        <span>
          I agree to the Terms of Service and Privacy Policy, and confirm I reside outside African jurisdictions.
        </span>
      </label>
      {errors.terms && <p className="-mt-3 text-xs text-rose-400">{errors.terms.message}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"} <ArrowRight className="size-4" />
      </Button>
    </form>
  );
}
