"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, Input } from "@/components/ui/field";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 800));
    localStorage.setItem("userEmail", values.email);
    console.info("Login", values.email);
    const adminEmails = [
      "admin1@aurelia.com",
      "admin2@aurelia.com",
      "admin1@aurelia.example",
      "admin2@aurelia.example"
    ];
    if (adminEmails.includes(values.email.toLowerCase().trim())) {
      console.info("Admin login", values.email);
      window.location.href = "/admin";
    } else {
      console.info("User login", values.email);
      window.location.href = "/dashboard";
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 text-left">
      <FormField label="Email" htmlFor="email" error={errors.email?.message}>
        <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
      </FormField>
      <FormField label="Password" htmlFor="password" error={errors.password?.message}>
        <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
      </FormField>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-ivory-dim">
          <input type="checkbox" className="accent-gold" /> Remember me
        </label>
        <Link href="/forgot-password" className="text-gold hover:underline">
          Forgot password?
        </Link>
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Signing in…" : "Sign in"} <ArrowRight className="size-4" />
      </Button>
    </form>
  );
}
