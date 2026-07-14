import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Access your Aurelia investor dashboard.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to access your account or the admin portal"
      footer={
        <>
          New to Aurelia?{" "}
          <Link href="/register" className="text-gold hover:underline">
            Open an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
