"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Eye, EyeOff, Gem, Plus, Star, Trash2 } from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FormField, Input, Textarea } from "@/components/ui/field";
import type { StoneAvailability, StoneCategory, StoneRecord } from "@/lib/types";

export default function AdminStonesPage() {
  const [stones, setStones] = useState<StoneRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<StoneCategory>("gemstones");
  const [type, setType] = useState("Emerald");
  const [purity, setPurity] = useState("AAA Vivid · Natural");
  const [origin, setOrigin] = useState("Certified · Vault Custody");
  const [availability, setAvailability] = useState<StoneAvailability>("In Stock");
  const [priceIndicator, setPriceIndicator] = useState("$35,000 – $50,000");
  const [imageUrl, setImageUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [investmentThesis, setInvestmentThesis] = useState("");
  const [featured, setFeatured] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const loadStones = async () => {
    const res = await fetch("/api/admin/stones");
    if (res.ok) {
      const data = (await res.json()) as { stones: StoneRecord[] };
      setStones(data.stones);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadStones();
  }, []);

  const handleAddStone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !summary.trim()) return;
    setSaving(true);

    const res = await fetch("/api/admin/stones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        category,
        type,
        purity,
        origin,
        availability,
        priceIndicator,
        imageUrl,
        summary,
        investmentThesis,
        featured,
        published: true,
      }),
    });

    setSaving(false);
    if (res.ok) {
      setName("");
      setImageUrl("");
      setSummary("");
      setInvestmentThesis("");
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
      await loadStones();
    }
  };

  const toggleFlag = async (stone: StoneRecord, field: "featured" | "published") => {
    await fetch(`/api/admin/stones/${stone.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !stone[field] }),
    });
    await loadStones();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/stones/${id}`, { method: "DELETE" });
    await loadStones();
  };

  return (
    <main className="px-6 py-12 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">
                Stone &amp; Showcase Control
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Gemstones &amp; Precious Assets Catalog
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-ivory-dim">
                Add new stones to attract investors, toggle featured placement on the home page, publish or hide listings, and monitor stone view counts.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/products" target="_blank">
                Preview Live Catalog
              </Link>
            </Button>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Add Stone Form */}
          <GlassCard className="p-6">
            <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
              <Plus className="size-5 text-gold" /> Add New Stone
            </h2>
            <form onSubmit={handleAddStone} className="mt-5 flex flex-col gap-4">
              <FormField label="Stone Name" htmlFor="stone-name">
                <Input
                  id="stone-name"
                  placeholder="e.g. Burmese Royal Ruby 3.2ct"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </FormField>

              <div className="grid gap-3 sm:grid-cols-2">
                <FormField label="Category" htmlFor="stone-cat">
                  <select
                    id="stone-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as StoneCategory)}
                    className="h-12 rounded-xl border border-white/10 bg-obsidian-700/60 px-3 text-sm text-ivory outline-none focus:border-gold"
                  >
                    <option value="gemstones">Gemstones</option>
                    <option value="gold">Gold</option>
                  </select>
                </FormField>
                <FormField label="Stone Variety / Type" htmlFor="stone-type">
                  <select
                    id="stone-type"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="h-12 rounded-xl border border-white/10 bg-obsidian-700/60 px-3 text-sm text-ivory outline-none focus:border-gold"
                  >
                    <option value="Emerald">Emerald</option>
                    <option value="Diamond">Diamond</option>
                    <option value="Ruby">Ruby</option>
                    <option value="Sapphire">Sapphire</option>
                    <option value="Tanzanite">Tanzanite</option>
                    <option value="Raw Diamond">Raw Diamond</option>
                    <option value="Gold Bar">Gold Bar</option>
                    <option value="Gold Nugget">Gold Nugget</option>
                  </select>
                </FormField>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <FormField label="Purity / Grade" htmlFor="stone-purity">
                  <Input
                    id="stone-purity"
                    value={purity}
                    onChange={(e) => setPurity(e.target.value)}
                  />
                </FormField>
                <FormField label="Valuation / Price Indicator" htmlFor="stone-price">
                  <Input
                    id="stone-price"
                    value={priceIndicator}
                    onChange={(e) => setPriceIndicator(e.target.value)}
                  />
                </FormField>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <FormField label="Origin / Certification" htmlFor="stone-origin">
                  <Input
                    id="stone-origin"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                  />
                </FormField>
                <FormField label="Availability" htmlFor="stone-avail">
                  <select
                    id="stone-avail"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value as StoneAvailability)}
                    className="h-12 rounded-xl border border-white/10 bg-obsidian-700/60 px-3 text-sm text-ivory outline-none focus:border-gold"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Limited">Limited</option>
                    <option value="By Allocation">By Allocation</option>
                  </select>
                </FormField>
              </div>

              <FormField label="Image URL (optional — custom gemstone visual used if blank)" htmlFor="stone-img">
                <Input
                  id="stone-img"
                  placeholder="/diamond.png or https://..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </FormField>

              <FormField label="Investor Summary" htmlFor="stone-summary">
                <Textarea
                  id="stone-summary"
                  placeholder="Describe clarity, cut, rarity, and investor appeal..."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  required
                />
              </FormField>

              <FormField label="Investment Thesis (optional)" htmlFor="stone-thesis">
                <Textarea
                  id="stone-thesis"
                  placeholder="Why this stone appreciates over a 2–5 year horizon..."
                  value={investmentThesis}
                  onChange={(e) => setInvestmentThesis(e.target.value)}
                />
              </FormField>

              <label className="flex items-center gap-2 text-sm text-ivory-dim">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="accent-gold"
                />
                Feature on Home Page
              </label>

              <Button type="submit" disabled={saving || !name.trim() || !summary.trim()}>
                {savedNotice ? (
                  <>
                    <Check className="size-4" /> Stone Added to Catalog
                  </>
                ) : saving ? (
                  "Publishing..."
                ) : (
                  "Publish Stone"
                )}
              </Button>
            </form>
          </GlassCard>

          {/* Existing Stones List */}
          <GlassCard className="p-6">
            <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2 mb-4">
              <Gem className="size-5 text-gold" /> Active Catalog ({stones.length})
            </h2>

            {loading ? (
              <p className="text-sm text-ivory-dim">Loading stones...</p>
            ) : (
              <div className="flex flex-col gap-3 max-h-[760px] overflow-y-auto pr-1">
                {stones.map((stone) => (
                  <div
                    key={stone.id}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 flex flex-col gap-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-ivory">{stone.name}</span>
                          <Badge variant={stone.category === "gemstones" ? "emerald" : "gold"}>
                            {stone.type}
                          </Badge>
                          {stone.featured && <Badge variant="gold">Featured</Badge>}
                          {!stone.published && <Badge variant="neutral">Hidden</Badge>}
                        </div>
                        <div className="mt-1 text-xs text-ivory-dim">
                          {stone.purity} · {stone.priceIndicator} · {stone.availability} ·{" "}
                          <span className="text-gold">{stone.viewsCount} investor views</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleFlag(stone, "featured")}
                          title={stone.featured ? "Remove from featured" : "Feature on home"}
                          className={`rounded-xl border p-2 transition-colors ${
                            stone.featured
                              ? "border-gold/40 bg-gold/15 text-gold"
                              : "border-white/10 text-ivory-dim hover:text-gold"
                          }`}
                        >
                          <Star className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFlag(stone, "published")}
                          title={stone.published ? "Hide from public site" : "Publish to public site"}
                          className="rounded-xl border border-white/10 p-2 text-ivory-dim hover:text-ivory"
                        >
                          {stone.published ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(stone.id)}
                          title="Delete stone"
                          className="rounded-xl border border-white/10 p-2 text-ivory-dim hover:text-rose-400"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-ivory-dim line-clamp-2">{stone.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
