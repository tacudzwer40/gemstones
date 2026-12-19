import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/sections/cta";
import { StoneVisual } from "@/components/products/stone-visual";
import { Badge } from "@/components/ui/badge";
import { readDb } from "@/lib/server/store";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stone Gallery",
  description: "A visual showcase of Bold Minerals's certified gemstones and gold assets.",
};

export default function GalleryPage() {
  const db = readDb();
  const stones = db.stones.filter((s) => s.published);

  return (
    <>
      <PageHero
        eyebrow="Visual Vault"
        breadcrumbs={[{ label: "Gallery" }]}
        title={
          <>
            A visual tour of our <span className="text-gold-gradient">gemstones</span>
          </>
        }
        description="Inspect our certified emeralds, diamonds, rubies, sapphires, tanzanite, and precious bullion reserves."
      />

      <section className="container-luxe py-8">
        <div className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stones.map((stone, i) => (
            <Reveal key={stone.id} index={i % 3}>
              <Link
                href={`/products/${stone.slug}`}
                className={cn(
                  "group relative block h-full w-full overflow-hidden rounded-3xl bg-gradient-to-br shadow-luxe border border-white/10 transition-all hover:border-gold/40",
                  stone.gradient,
                )}
              >
                <StoneVisual
                  type={stone.type}
                  name={stone.name}
                  imageUrl={stone.imageUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent" />
                <div className="absolute left-4 top-4">
                  <Badge variant={stone.category === "gemstones" ? "emerald" : "gold"}>
                    {stone.type}
                  </Badge>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="font-serif text-lg font-semibold text-ivory group-hover:text-gold transition-colors">
                    {stone.name}
                  </div>
                  <div className="mt-1 text-xs text-ivory-dim">
                    {stone.purity} · {stone.priceIndicator}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
