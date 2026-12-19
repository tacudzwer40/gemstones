import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { Process } from "@/components/sections/process";
import { Certifications } from "@/components/sections/certifications";
import { Testimonials } from "@/components/sections/testimonials";
import { CommunityPreview } from "@/components/sections/community-preview";
import { readDb } from "@/lib/server/store";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const db = readDb();

  return (
    <>
      <Hero
        badge={db.settings.heroBadge}
        title={db.settings.heroTitle}
        subtitle={db.settings.heroSubtitle}
      />
      <FeaturedProducts
        stones={db.stones}
        category="gemstones"
        eyebrow="Featured Gemstones"
        title={
          <>
            Rare, investment-grade <span className="text-gold-gradient">gemstones</span>
          </>
        }
        description="Hand-selected emeralds, unheated rubies, royal sapphires, tanzanite, and VVS1 diamonds — each independently certified for international investors."
        href="/products?category=gemstones"
      />
      <FeaturedProducts
        stones={db.stones}
        category="gold"
        eyebrow="Featured Bullion"
        title={
          <>
            Assayed <span className="text-gold-gradient">gold reserves</span>
          </>
        }
        description="Physical bullion bars, alluvial nuggets, and refined gold lots backed by independent assay certification."
        href="/products?category=gold"
      />
      <Partners />
      <Process />
      <Certifications />
      <Testimonials />
      <CommunityPreview />
    </>
  );
}
