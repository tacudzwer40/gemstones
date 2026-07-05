import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { products } from "@/lib/data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.summary };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  const availabilityVariant =
    product.availability === "In Stock"
      ? "emerald"
      : product.availability === "Limited"
        ? "gold"
        : "silver";

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
        eyebrow={product.type}
        title={product.name}
      />

      <section className="container-luxe pb-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div
              className={cn(
                "relative aspect-square overflow-hidden rounded-4xl bg-gradient-to-br shadow-luxe",
                product.gradient,
              )}
            >
              <div className="absolute inset-0 bg-obsidian/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-7xl font-semibold text-white/15">
                  {product.type}
                </span>
              </div>
              <div className="absolute left-5 top-5">
                <Badge variant={availabilityVariant}>{product.availability}</Badge>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Badge variant="neutral">{product.origin}</Badge>
              <Badge variant="gold">Purity {product.purity}</Badge>
            </div>
            <p className="text-lg leading-relaxed text-ivory-dim">{product.summary}</p>

            <div className="grid grid-cols-2 gap-4">
              {product.specs.map((spec) => (
                <div key={spec.label} className="rounded-2xl glass p-5">
                  <dt className="text-xs uppercase tracking-[0.14em] text-ivory-dim">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ivory">{spec.value}</dd>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 rounded-2xl glass-gold p-4 text-sm text-ivory">
              <ShieldCheck className="size-5 text-emerald-light" />
              Allocated, insured and independently certified.
            </div>

            <ul className="flex flex-col gap-2 text-sm text-ivory/90">
              {["Free insured vault storage", "Independent assay certificate", "Buy-back guarantee"].map(
                (f) => (
                  <li key={f} className="flex items-center gap-3">
                    <Check className="size-4 text-gold" /> {f}
                  </li>
                ),
              )}
            </ul>

            <div className="mt-2 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  <MessageCircle className="size-4" /> Enquire now
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/investment/request">
                  Invest <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-luxe py-16">
          <h2 className="mb-10 font-serif text-3xl font-semibold text-ivory">
            You may also like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} index={i}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
