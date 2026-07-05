import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { investmentProcess } from "@/lib/data";

export function Process() {
  return (
    <section className="container-luxe py-24">
      <SectionHeading
        eyebrow="How It Works"
        title={
          <>
            A clear path to <span className="text-gold-gradient">ownership</span>
          </>
        }
        description="From first consultation to ongoing reporting, every step is transparent, compliant and designed around you."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {investmentProcess.map((item, i) => (
          <Reveal key={item.step} index={i}>
            <div className="group relative h-full rounded-3xl glass p-8 shadow-luxe transition-all duration-500 hover:border-gold/40">
              <span className="font-serif text-5xl font-semibold text-gold/20 transition-colors duration-500 group-hover:text-gold/40">
                {item.step}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ivory">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory-dim">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
