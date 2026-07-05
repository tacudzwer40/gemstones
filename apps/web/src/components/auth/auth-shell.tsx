import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { GoldParticles } from "@/components/effects/gold-particles";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.12),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(16,185,129,0.08),_transparent_55%)]" />
      </div>
      <GoldParticles density={40} />

      <div className="container-luxe max-w-md">
        <div className="rounded-4xl glass p-8 shadow-luxe sm:p-10">
          <div className="flex flex-col items-center gap-6 text-center">
            <Logo />
            <div>
              <h1 className="font-serif text-3xl font-semibold text-ivory">{title}</h1>
              <p className="mt-2 text-sm text-ivory-dim">{subtitle}</p>
            </div>
          </div>
          <div className="mt-8">{children}</div>
          <div className="mt-6 text-center text-sm text-ivory-dim">{footer}</div>
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-ivory-dim">
          <ShieldCheck className="size-4 text-emerald-light" />
          Protected by bank-grade encryption ·{" "}
          <Link href="/privacy" className="hover:text-gold">
            Privacy
          </Link>
        </p>
      </div>
    </section>
  );
}
