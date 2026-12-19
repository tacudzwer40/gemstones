import { Suspense } from "react";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { InvestmentRequestForm } from "@/components/forms/investment-request-form";

export const metadata: Metadata = {
  title: "Request an Investment",
  description: "Start your precious-asset investment journey with a dedicated advisor.",
};

const assurances = [
  "No obligation — a dedicated advisor will guide you.",
  "Full KYC/AML verification for your security.",
  "Allocated assets held in fully insured vaults.",
  "Transparent reporting via your investor dashboard.",
  "Messages sent directly to the admin email.",
];

export default function InvestmentRequestPage() {
  return (
    <>
      <PageHero
        eyebrow="Investor Registration"
        breadcrumbs={[{ label: "Invest", href: "/investment" }, { label: "Request" }]}
        title={
          <>
            Start your <span className="text-gold-gradient">investment journey</span>
          </>
        }
        description="Share a few details and our team will be in touch to complete verification and discuss allocation."
      />

      <section className="container-luxe pb-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-3xl glass-gold p-8 shadow-luxe">
              <h2 className="font-serif text-2xl font-semibold text-ivory">
                What to expect
              </h2>
              <ul className="flex flex-col gap-4">
                {assurances.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-sm text-ivory/90">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/20">
                      <Check className="size-3.5 text-gold" />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal index={1}>
            <Suspense fallback={<div className="rounded-3xl glass p-8 text-sm text-ivory-dim">Loading form...</div>}>
              <InvestmentRequestForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </>
  );
}
