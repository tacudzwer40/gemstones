import { Reveal } from "@/components/ui/reveal";
import { partners } from "@/lib/data";

export function Partners() {
  return (
    <section className="border-y border-white/5 bg-obsidian-800/50 py-14">
      <div className="container-luxe">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-ivory-dim">
            Accredited &amp; certified by the world&apos;s leading authorities
          </p>
        </Reveal>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((partner, i) => (
            <Reveal key={partner} index={i}>
              <span className="font-serif text-xl font-semibold tracking-wide text-ivory/50 transition-colors duration-300 hover:text-gold">
                {partner}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
