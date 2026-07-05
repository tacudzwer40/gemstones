import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="container-luxe py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-4xl glass-gold p-12 text-center shadow-luxe md:p-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-emerald/15 blur-[100px]" />
          <h2 className="relative mx-auto max-w-3xl font-serif text-3xl font-semibold leading-tight text-ivory sm:text-5xl">
            Begin your journey into{" "}
            <span className="text-gold-gradient">precious-asset investing</span>
          </h2>
          <p className="relative mx-auto mt-6 max-w-xl text-base text-ivory-dim">
            Open an account in minutes and speak with a dedicated advisor about a
            strategy built around your goals.
          </p>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/register">
                Open your account <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Talk to an advisor</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
