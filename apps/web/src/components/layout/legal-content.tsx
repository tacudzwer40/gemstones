import { Reveal } from "@/components/ui/reveal";

export type LegalSection = { heading: string; body: string[] };

export function LegalContent({ sections }: { sections: LegalSection[] }) {
  return (
    <div className="container-luxe max-w-3xl pb-16">
      <div className="flex flex-col gap-10">
        {sections.map((section, i) => (
          <Reveal key={section.heading} index={i % 3}>
            <section className="flex flex-col gap-3">
              <h2 className="font-serif text-2xl font-semibold text-ivory">
                {section.heading}
              </h2>
              {section.body.map((para, j) => (
                <p key={j} className="text-sm leading-relaxed text-ivory-dim">
                  {para}
                </p>
              ))}
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
