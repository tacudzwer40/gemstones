import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { InvestmentPreview } from "@/components/sections/investment-preview";
import { Process } from "@/components/sections/process";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Investment Opportunities",
  description:
    "Curated gold and gemstone investment packages with transparent, allocated and insured assets.",
};

export default function InvestmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Investment Opportunities"
        breadcrumbs={[{ label: "Invest" }]}
        title={
          <>
            Build wealth with <span className="text-gold-gradient">precious assets</span>
          </>
        }
        description="Choose a package aligned to your objectives — from entry bullion to institutional mining partnerships — all fully allocated and insured."
      />
      <InvestmentPreview />
      <Process />
      <CTA />
    </>
  );
}
