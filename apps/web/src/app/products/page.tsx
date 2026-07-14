import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ProductsExplorer } from "@/components/products/products-explorer";
import { CTA } from "@/components/sections/cta";
import type { ProductCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse investment-grade gold and certified diamonds — raw gold bars, melted gold, and raw diamonds, all ethically sourced from Zimbabwe.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initial: "all" | ProductCategory =
    category === "gold" || category === "gemstones" ? category : "all";

  return (
    <>
      <PageHero
        eyebrow="Products"
        breadcrumbs={[{ label: "Products" }]}
        title={
          <>
            The <span className="text-gold-gradient">collection</span>
          </>
        }
        description="Every asset is ethically sourced from Zimbabwe, independently certified, and available for allocation or purchase."
      />

      <section className="container-luxe py-8">
        <ProductsExplorer initial={initial} />
      </section>

      <CTA />
    </>
  );
}
