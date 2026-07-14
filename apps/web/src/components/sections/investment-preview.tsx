import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";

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

        <CTA noSection />
      </div>
    </section>
  );
}
