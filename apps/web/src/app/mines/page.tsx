import type { Metadata } from "next";
import { MapPin, Activity } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { CTA } from "@/components/sections/cta";
import { mines } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Mines",
  description: "Ethically operated gold and gemstone mines with OECD-aligned sourcing.",
};

export default function MinesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Mines"
        breadcrumbs={[{ label: "Our Mines" }]}
        title={
          <>
            Responsibly sourced at the <span className="text-gold-gradient">source</span>
          </>
        }
        description="Our operations combine modern extraction with genuine environmental stewardship and community benefit, focusing on raw gold and diamonds."
      />

      <section className="container-luxe py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {mines.map((mine, i) => (
            <Reveal key={mine.name} index={i}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl glass shadow-luxe transition-all duration-500 hover:-translate-y-1 hover:border-gold/40">
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-gold/20 via-emerald/10 to-transparent">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MapPin className="size-10 text-gold/40" />
                  </div>
                  <div className="absolute right-4 top-4">
                    <Badge variant={mine.status === "Producing" ? "emerald" : "gold"}>
                      <Activity className="size-3" /> {mine.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-gold/80">
                    {mine.resource}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-ivory">
                    {mine.name}
                  </h3>
                  <p className="flex items-center gap-2 text-xs text-silver">
                    <MapPin className="size-3.5 text-gold" /> {mine.location}
                  </p>
                  <p className="text-sm leading-relaxed text-ivory-dim">
                    {mine.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
