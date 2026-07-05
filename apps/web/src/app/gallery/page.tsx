import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/sections/cta";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual tour of Aurelia's gold, gemstones and operations.",
};

const items = [
  { label: "Gold Bars", gradient: "from-gold/40 via-amber-600/20 to-transparent", span: "md:col-span-2 md:row-span-2" },
  { label: "Emerald", gradient: "from-emerald/40 via-emerald-dark/20 to-transparent", span: "" },
  { label: "Diamond", gradient: "from-sky-400/40 via-white/10 to-transparent", span: "" },
  { label: "Ruby", gradient: "from-rose-600/40 via-red-500/20 to-transparent", span: "md:col-span-2" },
  { label: "Sapphire", gradient: "from-blue-600/40 via-indigo-500/20 to-transparent", span: "" },
  { label: "Gold Nuggets", gradient: "from-yellow-600/40 via-gold/20 to-transparent", span: "" },
  { label: "Tanzanite", gradient: "from-violet-600/40 via-purple-500/20 to-transparent", span: "md:col-span-2" },
  { label: "The Vault", gradient: "from-silver/30 via-white/5 to-transparent", span: "" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        breadcrumbs={[{ label: "Gallery" }]}
        title={
          <>
            A visual tour of our <span className="text-gold-gradient">assets</span>
          </>
        }
        description="Explore the gold, gemstones and operations that define the Aurelia collection."
      />

      <section className="container-luxe py-8">
        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.label} index={i % 4} className={item.span}>
              <div
                className={cn(
                  "group relative h-full w-full overflow-hidden rounded-3xl bg-gradient-to-br shadow-luxe",
                  item.gradient,
                )}
              >
                <div className="absolute inset-0 bg-obsidian/20 transition-colors group-hover:bg-obsidian/10" />
                <div className="absolute inset-0 flex items-end p-5">
                  <span className="font-serif text-lg font-semibold text-ivory drop-shadow">
                    {item.label}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
