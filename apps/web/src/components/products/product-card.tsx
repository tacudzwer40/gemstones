import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StoneVisual } from "@/components/products/stone-visual";
import { cn } from "@/lib/utils";
import type { StoneRecord } from "@/lib/types";

export function ProductCard({ product }: { product: StoneRecord }) {
  const availabilityVariant =
    product.availability === "In Stock"
      ? "emerald"
      : product.availability === "Limited"
        ? "gold"
        : "silver";

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl glass shadow-luxe transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
    >
      <div
        className={cn(
          "relative aspect-4/3 w-full overflow-hidden bg-gradient-to-br",
          product.gradient,
        )}
      >
        <div className="absolute inset-0 bg-obsidian/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <StoneVisual
            type={product.type}
            name={product.name}
            imageUrl={product.imageUrl}
          />
        </div>
        <div className="absolute left-4 top-4 z-10">
          <Badge variant={availabilityVariant}>{product.availability}</Badge>
        </div>
        <div className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full glass opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <ArrowUpRight className="size-4 text-gold" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs uppercase tracking-[0.2em] text-gold/80">
            {product.type}
          </span>
          <span className="text-xs font-medium text-ivory-dim">{product.priceIndicator}</span>
        </div>
        <h3 className="font-serif text-xl font-semibold text-ivory">
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed text-ivory-dim line-clamp-3">
          {product.summary}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-xs text-silver">
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-gold" />
            {product.origin}
          </span>
          <span className="text-ivory-dim/80">{product.purity}</span>
        </div>
      </div>
    </Link>
  );
}
