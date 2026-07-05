"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ProductCard } from "@/components/products/product-card";
import { Input } from "@/components/ui/field";
import { products, type ProductCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

type Filter = "all" | ProductCategory;

const tabs: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "gold", label: "Gold" },
  { value: "gemstones", label: "Gemstones" },
];

export function ProductsExplorer({ initial = "all" }: { initial?: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = filter === "all" || p.category === filter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2 rounded-full glass p-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all",
                filter === tab.value
                  ? "bg-gradient-to-r from-gold-dark via-gold to-gold-light text-obsidian"
                  : "text-ivory-dim hover:text-gold",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ivory-dim" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="pl-11"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-ivory-dim">
          No products match your search.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <Reveal key={product.slug} index={i % 3}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
