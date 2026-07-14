import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Our Vision",
  description: "To be the world's most trusted gateway to precious-asset investing.",
};

const goals = [
  "Become the most trusted name in precious-asset investing globally.",
  "Set the industry standard for transparency and ethical sourcing.",
  "Empower one million investors to own a share of the earth's rarest assets.",
  "Pioneer responsible mining partnerships that benefit local communities.",
];

export default function VisionPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Vision"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Vision" }]}
        title={
          <>
            The world&apos;s most trusted{" "}
            <span className="text-gold-gradient">gateway to rarity</span>
          </>
        }
        description="We envision a future where owning a share of the earth's rarest assets is transparent, secure and within reach of every serious investor."
      />

      <section className="container-luxe py-16">
        <div className="mx-auto max-w-3xl">
          <ol className="flex flex-col gap-6">
            {goals.map((goal, i) => (
              <Reveal key={goal} index={i}>
                <li className="flex items-start gap-5 rounded-3xl glass p-6 shadow-luxe">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl glass-gold font-serif text-lg font-semibold text-gold">
                    {i + 1}
                  </span>
                  <p className="pt-2 text-base leading-relaxed text-ivory">{goal}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTA />
    </>
  );
}
