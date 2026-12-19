import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Our Story",
  description: "From a single mine in Mutare to a global investment house.",
};

const timeline = [
  { year: "2009", title: "The beginning", body: "Bold Minerals is founded in Mutare, Zimbabwe by two Zimbabwean entrepreneurs, trading ethically sourced gold from local Mutare fields." },
  { year: "2013", title: "First vault partnership", body: "We establish allocated, insured storage with an accredited regional and London vault." },
  { year: "2016", title: "Gemstone division", body: "Our gemology desk launches, specializing in certified diamonds sourced cleanly from Zimbabwe." },
  { year: "2019", title: "International expansion", body: "Offices open to serve investors across Africa, Europe, and the Gulf." },
  { year: "2022", title: "Mining partnerships", body: "Direct offtake partnerships in Zimbabwe give investors access to institutional opportunities." },
  { year: "2026", title: "A global house", body: "Bold Minerals manages $2.4B in assets for 12,400+ investors globally." },
];

export default function StoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Our Story" }]}
        title={
          <>
            From a single mine to a <span className="text-gold-gradient">global house</span>
          </>
        }
        description="Seventeen years of disciplined growth, unwavering integrity and a passion for the earth's rarest assets."
      />

      <section className="container-luxe py-16">
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-gold/60 via-gold/20 to-transparent sm:left-1/2" />
          <div className="flex flex-col gap-12">
            {timeline.map((item, i) => (
              <Reveal key={item.year} index={i % 3}>
                <div
                  className={`relative flex flex-col gap-3 pl-12 sm:w-1/2 sm:pl-0 ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:ml-auto sm:pl-12"
                    }`}
                >
                  <span
                    className={`absolute top-1 flex size-8 items-center justify-center rounded-full glass-gold text-xs font-semibold text-gold left-0 sm:left-auto ${i % 2 === 0 ? "sm:-right-4" : "sm:-left-4"
                      }`}
                  >
                    ●
                  </span>
                  <span className="font-serif text-3xl font-semibold text-gold-gradient">
                    {item.year}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ivory-dim">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
