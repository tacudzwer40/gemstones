import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { InvestmentPreview } from "@/components/sections/investment-preview";
import { Process } from "@/components/sections/process";
import { Certifications } from "@/components/sections/certifications";
import { Testimonials } from "@/components/sections/testimonials";
import { CommunityPreview } from "@/components/sections/community-preview";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts
        category="gold"
        eyebrow="Featured Gold"
        title={
          <>
            Investment-grade <span className="text-gold-gradient">gold</span>
          </>
        }
        description="Raw gold bars and melted gold — ethically sourced from Mutare, Zimbabwe and certified for purity."
        href="/products?category=gold"
      />
      <FeaturedProducts
        category="gemstones"
        eyebrow="Featured Diamonds"
        title={
          <>
            Rare, certified <span className="text-gold-gradient">diamonds</span>
          </>
        }
        description="Zimbabwean diamonds, including raw and industrial diamonds, each with independent gemological reports, sourced from Mutare fields."
        href="/products?category=gemstones"
      />
      <Partners />
      <InvestmentPreview />
      <Process />
      <Certifications />
      <Testimonials />
      <CommunityPreview />
      
    </>
  );
}
