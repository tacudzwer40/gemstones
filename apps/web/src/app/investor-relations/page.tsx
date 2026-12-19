import type { Metadata } from "next";
import { Download, FileText, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/card";
import { CTA } from "@/components/sections/cta";
import { stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Investor Relations",
  description: "Reports, governance and performance for Bold Minerals investors.",
};

const reports = [
  { title: "Annual Report 2025", type: "PDF · 4.2 MB", date: "March 2026" },
  { title: "H2 2025 Performance Review", type: "PDF · 1.8 MB", date: "January 2026" },
  { title: "Responsible Sourcing Report", type: "PDF · 2.4 MB", date: "December 2025" },
  { title: "Governance & Compliance", type: "PDF · 1.1 MB", date: "November 2025" },
];

export default function InvestorRelationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Investor Relations"
        breadcrumbs={[{ label: "Investor Relations" }]}
        title={
          <>
            Transparency for our <span className="text-gold-gradient">investors</span>
          </>
        }
        description="Access performance data, governance documents and responsible-sourcing reports."
      />

      <section className="container-luxe py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} index={i}>
              <GlassCard className="p-6">
                <TrendingUp className="size-5 text-emerald-light" />
                <div className="mt-4 font-serif text-3xl font-semibold text-gold-gradient">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-ivory-dim">{s.label}</div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-luxe py-16">
        <SectionHeading
          align="left"
          eyebrow="Reports & Filings"
          title="Latest documents"
          description="Download our most recent investor reports and governance filings."
        />
        <div className="mt-10 flex flex-col gap-3">
          {reports.map((r, i) => (
            <Reveal key={r.title} index={i}>
              <div className="flex items-center justify-between gap-4 rounded-2xl glass p-5 transition-colors hover:border-gold/40">
                <div className="flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-xl glass-gold">
                    <FileText className="size-5 text-gold" />
                  </span>
                  <div>
                    <div className="font-medium text-ivory">{r.title}</div>
                    <div className="text-xs text-ivory-dim">
                      {r.type} · {r.date}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="flex size-10 items-center justify-center rounded-full glass text-gold transition-colors hover:bg-gold/10"
                  aria-label={`Download ${r.title}`}
                >
                  <Download className="size-4" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
