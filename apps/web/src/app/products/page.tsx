import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ProductsExplorer } from "@/components/products/products-explorer";
import { CTA } from "@/components/sections/cta";
import { readDb } from "@/lib/server/store";
import type { StoneCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gemstones & Precious Assets",
  description:
    "Explore certified investment gemstones — emeralds, diamonds, rubies, sapphires, tanzanite — and physical gold bullion.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initial: "all" | StoneCategory =
    category === "gold" || category === "gemstones" ? category : "all";

  const db = readDb();
  const stones = db.stones.filter((s) => s.published);

  return (
    <>
      <PageHero
        eyebrow="Certified Collection"
        breadcrumbs={[{ label: "Stones" }]}
        title={
          <>
            Rare <span className="text-gold-gradient">gemstones &amp; assets</span>
          </>
        }
        description="Every stone is independently graded, ethically sourced, and curated for international collectors and institutional investors."
      />

      <section className="container-luxe py-8">
        <ProductsExplorer stones={stones} initial={initial} />
      </section>

      <CTA />
    </>
  );
}
