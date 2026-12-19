import type { Metadata } from "next";
import { Target, Compass, Layers } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/card";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Our Mission",
  description: "Making the world's rarest assets accessible, transparent and secure.",
};

const pillars = [
  { icon: Target, title: "Accessible", body: "Open institutional-grade precious-asset investing to individuals worldwide." },
  { icon: Compass, title: "Transparent", body: "Provide full provenance, certification and reporting on every asset." },
  { icon: Layers, title: "Enduring", body: "Build portfolios designed to preserve and grow wealth across generations." },
];

export default function MissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Mission"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Mission" }]}
        title={
          <>
            Making rare assets{" "}
            <span className="text-gold-gradient">accessible &amp; secure</span>
          </>
        }
        description="Our mission is to make the world's rarest and most enduring assets accessible to every serious investor — with uncompromising transparency and security."
      />

      <section className="container-luxe py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} index={i}>
              <GlassCard className="h-full">
                <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                  <p.icon className="size-6 text-gold" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ivory">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory-dim">{p.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <blockquote className="mx-auto mt-16 max-w-3xl rounded-4xl glass-gold p-12 text-center">
            <p className="font-serif text-2xl leading-relaxed text-ivory md:text-3xl">
              &ldquo;We exist to protect and grow wealth through the most enduring
              assets on earth — with integrity at every step.&rdquo;
            </p>
            <footer className="mt-6 text-sm text-gold">
              Romio Charles Tembo &amp; Luckmore Chikove · Co-Founders
            </footer>
          </blockquote>
        </Reveal>
      </section>

      <CTA />
    </>
  );
}
