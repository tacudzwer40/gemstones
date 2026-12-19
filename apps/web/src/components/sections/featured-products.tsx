import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import type { StoneCategory, StoneRecord } from "@/lib/types";

export function FeaturedProducts({
  stones,
  category,
  eyebrow,
  title,
  description,
  href,
}: {
  stones: StoneRecord[];
  category: StoneCategory;
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  href: string;
}) {
  const items = stones
    .filter((p) => p.published && p.category === category)
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);

  return (
    <section className="container-luxe py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="left"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <Reveal index={2}>
          <Button asChild variant="outline">
            <Link href={href}>
              View all <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product, i) => (
          <Reveal key={product.slug} index={i}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
