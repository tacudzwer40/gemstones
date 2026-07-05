import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { InvestmentPreview } from "@/components/sections/investment-preview";
import { Process } from "@/components/sections/process";
import { Certifications } from "@/components/sections/certifications";
import { Testimonials } from "@/components/sections/testimonials";
import { NewsPreview } from "@/components/sections/news-preview";
import { CommunityPreview } from "@/components/sections/community-preview";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Partners />
      <FeaturedProducts
        category="gold"
        eyebrow="Featured Gold"
        title={
          <>
            Investment-grade <span className="text-gold-gradient">gold</span>
          </>
        }
        description="From LBMA good-delivery bars to natural nuggets, sourced ethically and certified for purity."
        href="/products?category=gold"
      />
      <FeaturedProducts
        category="gemstones"
        eyebrow="Featured Gemstones"
        title={
          <>
            Rare, certified <span className="text-gold-gradient">gemstones</span>
          </>
        }
        description="The world's most coveted coloured stones and diamonds, each with independent gemological reports."
        href="/products?category=gemstones"
      />
      <InvestmentPreview />
      <Process />
      <Certifications />
      <Testimonials />
      <NewsPreview />
      <CommunityPreview />
      <CTA />
    </>
  );
}
