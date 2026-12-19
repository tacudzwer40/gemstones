import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { StoneVisual } from "@/components/products/stone-visual";
import { readDb } from "@/lib/server/store";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = readDb();
  const stone = db.stones.find((p) => p.slug === slug && p.published);
  if (!stone) return { title: "Stone not found" };
  return { title: stone.name, description: stone.summary };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = readDb();
  const product = db.stones.find((p) => p.slug === slug && p.published);
  if (!product) notFound();

  const related = db.stones
    .filter((p) => p.published && p.category === product.category && p.slug !== product.slug)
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
          { label: "Stones", href: "/products" },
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
                "group relative aspect-square overflow-hidden rounded-4xl bg-gradient-to-br shadow-luxe border border-white/10",
                product.gradient,
              )}
            >
              <StoneVisual
                type={product.type}
                name={product.name}
                imageUrl={product.imageUrl}
              />
              <div className="absolute left-5 top-5 z-10">
                <Badge variant={availabilityVariant}>{product.availability}</Badge>
              </div>
              <div className="absolute right-5 bottom-5 z-10 rounded-full glass px-4 py-1.5 text-xs font-medium text-gold">
                {product.priceIndicator}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="neutral">{product.origin}</Badge>
              <Badge variant="gold">{product.purity}</Badge>
            </div>
            <p className="text-lg leading-relaxed text-ivory-dim">{product.summary}</p>

            {product.investmentThesis && (
              <div className="rounded-2xl border border-gold/20 bg-gold/5 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  <Sparkles className="size-3.5" /> Investor Thesis
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ivory/90">
                  {product.investmentThesis}
                </p>
              </div>
            )}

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
              <ShieldCheck className="size-5 text-emerald-light shrink-0" />
              Allocated, insured custody with independent gemological or assay certification.
            </div>

            <ul className="flex flex-col gap-2 text-sm text-ivory/90">
              {[
                "Insured international vault custody",
                "Independent GIA / IGI / SSEF or assay certification",
                "Structured liquidity & buy-back options",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <Check className="size-4 text-gold" /> {f}
                </li>
              ))}
            </ul>

            <div className="mt-2 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href={`/investment/request?stone=${encodeURIComponent(product.slug)}`}>
                  Invest in this stone <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={`/contact?stone=${encodeURIComponent(product.name)}`}>
                  <MessageCircle className="size-4" /> Enquire now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-luxe py-16">
          <h2 className="mb-10 font-serif text-3xl font-semibold text-ivory">
            Related stones &amp; assets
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
