import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CTA } from "@/components/sections/cta";
import { investmentPackages } from "@/lib/data";
import { cn } from "@/lib/utils";

export function InvestmentPreview() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.08),_transparent_60%)]" />
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Investment Opportunities"
          title={
            <>
              Curated stone tiers for every <span className="text-gold-gradient">ambition</span>
            </>
          }
          description="Transparent, allocated, and independently certified. Choose the gemstone & precious-asset tier aligned to your capital horizon."
        />

        {investmentPackages.length > 0 && (
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {investmentPackages.map((pkg, i) => (
              <Reveal key={pkg.name} index={i}>
                <div
                  className={cn(
                    "flex h-full flex-col justify-between rounded-3xl p-8 shadow-luxe transition-all",
                    pkg.highlight
                      ? "glass-gold border border-gold/40"
                      : "glass border border-white/10",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={pkg.highlight ? "gold" : "neutral"}>{pkg.tier}</Badge>
                      <span className="text-xs text-emerald-light font-medium">{pkg.horizon}</span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-ivory">{pkg.name}</h3>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-serif text-3xl font-semibold text-gold-gradient">
                        {pkg.minimum}
                      </span>
                      <span className="text-xs text-ivory-dim">min. allocation</span>
                    </div>
                    <p className="mt-1 text-xs text-ivory-dim">
                      Historical target: <span className="text-ivory">{pkg.targetReturn}</span>
                    </p>
                    <ul className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-ivory/90">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    variant={pkg.highlight ? "primary" : "outline"}
                    className="mt-8 w-full"
                  >
                    <Link href={`/investment/request?tier=${encodeURIComponent(pkg.name)}`}>
                      Request allocation <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <CTA noSection />
      </div>
    </section>
  );
}
