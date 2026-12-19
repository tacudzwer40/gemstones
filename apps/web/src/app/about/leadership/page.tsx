import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/sections/cta";
import { leadership } from "@/lib/data";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet the leadership team behind Bold Minerals Gold & Gemstones.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
        title={
          <>
            The people behind <span className="text-gold-gradient">Bold Minerals</span>
          </>
        }
        description="Decades of combined expertise in raw gold and diamond trading, gemology, mining, and finance."
      />

      <section className="container-luxe py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((member, i) => (
            <Reveal key={member.name} index={i}>
              <div className="group flex h-full flex-col items-center gap-4 rounded-3xl glass p-8 text-center shadow-luxe transition-all duration-500 hover:-translate-y-1 hover:border-gold/40">
                <div className="flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-gold/30 via-emerald/10 to-transparent">
                  <span className="font-serif text-2xl font-semibold text-gold-gradient">
                    {member.initials}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ivory">
                    {member.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-gold/80">
                    {member.role}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-ivory-dim">{member.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Governance"
            title="Oversight you can rely on"
            description="Independent auditors, accredited vaults and internationally recognised compliance frameworks underpin everything we do."
          />
        </div>
      </section>

      <CTA />
    </>
  );
}
