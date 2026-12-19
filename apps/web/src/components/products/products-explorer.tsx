"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ProductCard } from "@/components/products/product-card";
import { Input } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import type { StoneCategory, StoneRecord } from "@/lib/types";

type Filter = "all" | StoneCategory;

const tabs: { value: Filter; label: string }[] = [
  { value: "all", label: "All Stones & Assets" },
  { value: "gemstones", label: "Gemstones" },
  { value: "gold", label: "Gold Bullion" },
];

export function ProductsExplorer({
  stones,
  initial = "all",
}: {
  stones: StoneRecord[];
  initial?: Filter;
}) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [stoneType, setStoneType] = useState<string>("all");
  const [query, setQuery] = useState("");

  const availableTypes = useMemo(() => {
    const scoped = stones.filter((s) => filter === "all" || s.category === filter);
    return Array.from(new Set(scoped.map((s) => s.type)));
  }, [stones, filter]);

  const filtered = useMemo(() => {
    return stones.filter((p) => {
      const matchesCategory = filter === "all" || p.category === filter;
      const matchesType = stoneType === "all" || p.type === stoneType;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.purity.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      return matchesCategory && matchesType && matchesQuery;
    });
  }, [stones, filter, stoneType, query]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex flex-wrap items-center gap-2 rounded-full glass p-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => {
                setFilter(tab.value);
                setStoneType("all");
              }}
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
            placeholder="Search emerald, ruby, diamond…"
            className="pl-11"
          />
        </div>
      </div>

      {availableTypes.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setStoneType("all")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs transition-colors",
              stoneType === "all"
                ? "border-gold/60 bg-gold/15 text-gold"
                : "border-white/10 text-ivory-dim hover:border-gold/30 hover:text-ivory",
            )}
          >
            All Varieties
          </button>
          {availableTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setStoneType(type)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs transition-colors",
                stoneType === type
                  ? "border-gold/60 bg-gold/15 text-gold"
                  : "border-white/10 text-ivory-dim hover:border-gold/30 hover:text-ivory",
              )}
            >
              {type}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-ivory-dim">
          No stones match your search criteria.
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
