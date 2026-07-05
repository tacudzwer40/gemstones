import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
              Curated packages for every <span className="text-gold-gradient">ambition</span>
            </>
          }
          description="Transparent, allocated and insured. Choose the tier that matches your objectives, from entry bullion to institutional mining partnerships."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {investmentPackages.map((pkg, i) => (
            <Reveal key={pkg.name} index={i}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-3xl p-8 shadow-luxe transition-transform duration-500 hover:-translate-y-1",
                  pkg.highlight
                    ? "glass-gold ring-1 ring-gold/40"
                    : "glass",
                )}
              >
                <div className="flex items-center justify-between">
                  <Badge variant={pkg.highlight ? "gold" : "neutral"}>{pkg.tier}</Badge>
                  {pkg.highlight && <Badge variant="emerald">Most popular</Badge>}
                </div>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-ivory">
                  {pkg.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-sm text-ivory-dim">from</span>
                  <span className="font-serif text-3xl font-semibold text-gold-gradient">
                    {pkg.minimum}
                  </span>
                </div>
                <dl className="mt-4 flex flex-col gap-1 text-sm text-ivory-dim">
                  <div className="flex justify-between">
                    <dt>Target return</dt>
                    <dd className="text-emerald-light">{pkg.targetReturn}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Horizon</dt>
                    <dd className="text-ivory">{pkg.horizon}</dd>
                  </div>
                </dl>
                <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-white/10 pt-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-ivory/90">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant={pkg.highlight ? "primary" : "outline"}
                  className="mt-8 w-full"
                >
                  <Link href="/investment/request">
                    Request access <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
