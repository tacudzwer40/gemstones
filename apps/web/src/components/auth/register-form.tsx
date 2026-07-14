"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, Input } from "@/components/ui/field";

const schema = z
  .object({
    firstName: z.string().min(2, "Enter your first name"),
    lastName: z.string().min(2, "Enter your last name"),
    email: z.string().email("Enter a valid email"),
    country: z.string().min(2, "Enter your country"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirm: z.string(),
    terms: z.literal(true, { message: "You must accept the terms" }),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 900));
    localStorage.setItem("userEmail", values.email);
    console.info("Register", values.email);
    const adminEmails = [
      "admin1@aurelia.com",
      "admin2@aurelia.com",
      "admin1@aurelia.example",
      "admin2@aurelia.example"
    ];
    if (adminEmails.includes(values.email.toLowerCase().trim())) {
      console.info("Admin registration", values.email);
      window.location.href = "/admin";
    } else {
      console.info("User registration", values.email);
      window.location.href = "/dashboard";
    }
  }

  if (isSubmitSuccessful) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <CheckCircle2 className="size-12 text-emerald-light" />
        <h3 className="font-serif text-xl font-semibold text-ivory">Check your inbox</h3>
        <p className="text-sm text-ivory-dim">
          We&apos;ve sent a verification link to confirm your email and activate your account.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 text-left">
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
      <FormField label="Country" htmlFor="country" error={errors.country?.message}>
        <Input id="country" placeholder="United Kingdom" {...register("country")} />
      </FormField>
      <FormField label="Password" htmlFor="password" error={errors.password?.message}>
        <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
      </FormField>
      <FormField label="Confirm password" htmlFor="confirm" error={errors.confirm?.message}>
        <Input id="confirm" type="password" placeholder="••••••••" {...register("confirm")} />
      </FormField>
      <label className="flex items-start gap-3 text-sm text-ivory-dim">
        <input type="checkbox" className="mt-1 accent-gold" {...register("terms")} />
        <span>
          I agree to the Terms of Service and Privacy Policy, and confirm I am an
          eligible investor.
        </span>
      </label>
      {errors.terms && <p className="-mt-3 text-xs text-rose-400">{errors.terms.message}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"} <ArrowRight className="size-4" />
      </Button>
    </form>
  );
}
