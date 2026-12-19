import type { Metadata } from "next";
import { Award, Gem, Globe2, HeartHandshake, ShieldCheck, Leaf } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/card";
import { CTA } from "@/components/sections/cta";
import { stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Bold Minerals is an international gold and gemstone investment house built on trust, transparency and ethical sourcing.",
};

const values = [
  { icon: ShieldCheck, title: "Trust", body: "Allocated, insured and independently audited assets — always in your name." },
  { icon: Globe2, title: "Transparency", body: "Full provenance and certification for every gram of gold and every gemstone." },
  { icon: Leaf, title: "Responsibility", body: "OECD-aligned, conflict-free sourcing with genuine environmental stewardship." },
  { icon: Gem, title: "Excellence", body: "Only investment-grade assets curated by our expert gemologists and traders." },
  { icon: HeartHandshake, title: "Partnership", body: "Long-term relationships with investors, miners and communities across Zimbabwe." },
  { icon: Award, title: "Heritage", body: "A growing legacy rooted in Mutare, with a strong focus on responsible sourcing and long-term value." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        breadcrumbs={[{ label: "About" }]}
        title={
          <>
            A house built on <span className="text-gold-gradient">trust &amp; rarity</span>
          </>
        }
        description="Bold Minerals connects clients with carefully sourced gold and diamonds from Zimbabwe, with a focus on integrity, stewardship and long-term value."
      />

      <section className="container-luxe py-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-4xl bg-gradient-to-br from-gold/20 via-emerald/10 to-transparent shadow-luxe">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-8xl font-semibold text-gold-gradient">
                  Au
                </span>
              </div>
            </div>
          </Reveal>
          <div className="flex flex-col gap-6">
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="Precious assets, professionally managed"
            />
            <div className="flex flex-col gap-4 text-base leading-relaxed text-ivory-dim">
              <p>
                Founded in Zimbabwe and rooted in Mutare, Bold Minerals serves clients across
                Africa and international markets with a focus on raw gold and diamonds.
                We specialise in verified precious assets that preserve wealth and offer
                long-term resilience.
              </p>
              <p>
                Every asset we offer is ethically sourced, independently assessed and
                handled with strict confidentiality. Our clients enjoy transparent
                guidance backed by a dedicated advisory team.
              </p>
              <p>
                Bold Minerals was co-founded by two Zimbabweans with a shared vision for ethical
                and transparent investment opportunities in raw gold and diamonds.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl glass p-5">
                  <div className="font-serif text-2xl font-semibold text-gold-gradient">
                    {s.value}
                  </div>
                  <div className="text-xs text-ivory-dim">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe py-16">
        <SectionHeading
          eyebrow="Our Values"
          title="The principles that guide us"
          description="Six commitments that define how we source, safeguard and serve."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} index={i}>
              <GlassCard className="h-full">
                <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                  <v.icon className="size-6 text-gold" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ivory">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory-dim">{v.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
