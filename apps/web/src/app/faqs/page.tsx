import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about investing with Bold Minerals.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        breadcrumbs={[{ label: "FAQs" }]}
        title={
          <>
            Frequently asked <span className="text-gold-gradient">questions</span>
          </>
        }
        description="Everything you need to know about security, eligibility, minimums and liquidity."
      />

      <section className="container-luxe max-w-3xl py-8">
        <Reveal>
          <Accordion items={faqs} />
        </Reveal>

        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl glass-gold p-8 text-center">
            <h2 className="font-serif text-2xl font-semibold text-ivory">
              Still have questions?
            </h2>
            <p className="max-w-md text-sm text-ivory-dim">
              Our advisory team is happy to help with anything not covered here.
            </p>
            <Button asChild>
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
