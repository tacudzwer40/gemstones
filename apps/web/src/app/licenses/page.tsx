import type { Metadata } from "next";
import { ScrollText, BadgeCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Licenses",
  description: "Regulatory licenses and permits held by Bold Minerals Gold & Gemstones.",
};

const licenses = [
  { name: "Precious Metals Trading License", authority: "Ministry of Mines and Mining Development (Zimbabwe)", ref: "ZW-PMT-2009-114", status: "Active" },
  { name: "Mining Concession Permit", authority: "Ministry of Mines and Mining Development (Zimbabwe)", ref: "ZMMD-2011-0287", status: "Active" },
  { name: "Export & Customs License", authority: "Zimbabwe Revenue Authority (ZIMRA)", ref: "ZIMRA-EXP-2012-559", status: "Active" },
  { name: "Anti-Money Laundering Registration", authority: "Reserve Bank of Zimbabwe (RBZ)", ref: "RBZ-AML-2014-903", status: "Active" },
  { name: "Responsible Sourcing Membership", authority: "OECD Due Diligence", ref: "OECD-2016-4421", status: "Active" },
];

export default function LicensesPage() {
  return (
    <>
      <PageHero
        eyebrow="Licenses"
        breadcrumbs={[{ label: "Licenses" }]}
        title={
          <>
            Fully licensed &amp; <span className="text-gold-gradient">regulated</span>
          </>
        }
        description="We operate under the full suite of trading, mining and compliance licenses required to serve investors internationally."
      />

      <section className="container-luxe py-8">
        <div className="flex flex-col gap-3">
          {licenses.map((l, i) => (
            <Reveal key={l.ref} index={i}>
              <div className="flex flex-col gap-3 rounded-3xl glass p-6 shadow-luxe sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                    <ScrollText className="size-6 text-gold" />
                  </span>
                  <div>
                    <div className="font-medium text-ivory">{l.name}</div>
                    <div className="text-xs text-ivory-dim">
                      {l.authority} · Ref {l.ref}
                    </div>
                  </div>
                </div>
                <span className="flex w-fit items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-xs text-emerald-light">
                  <BadgeCheck className="size-4" /> {l.status}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
