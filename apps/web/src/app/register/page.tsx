import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Open an account",
  description: "Create your Bold Minerals investor account.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Open your account"
      subtitle="Join thousands of investors worldwide"
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="text-gold hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
