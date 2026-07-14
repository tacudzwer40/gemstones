import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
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
          {product.type === "Diamond" && (
            <img
              src="/diamond.png"
              alt="Diamond"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
          {product.type === "Raw Diamond" && (
            <img
              src="/raw-diamond.jpg"
              alt="Raw Diamond"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
          {product.type === "Industrial Diamond" && (
            <img
              src="/industrial-diamond.jpg"
              alt="Industrial Diamond"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
          {product.type === "Gold Bar" && (
            <img
              src="/raw-gold.jpg"
              alt="Gold"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
          {product.type === "Gold Nugget" && (
            <img
              src="/meltedgold.jpg"
              alt="Melted Gold"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
          {product.type === "Gold Dust" && (
            <img
              src="/refined.jpg"
              alt="refined"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
        </div>
        <div className="absolute left-4 top-4">
          <Badge variant={availabilityVariant}>{product.availability}</Badge>
        </div>
        <div className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full glass opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <ArrowUpRight className="size-4 text-gold" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.2em] text-gold/80">
            {product.type}
          </span>
          <span className="text-xs text-ivory-dim">{product.priceIndicator}</span>
        </div>
        <h3 className="font-serif text-xl font-semibold text-ivory">
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed text-ivory-dim">{product.summary}</p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-xs text-silver">
          <span className="inline-block size-1.5 rounded-full bg-gold" />
          {product.origin}
        </div>
      </div>
    </Link>
  );
}
