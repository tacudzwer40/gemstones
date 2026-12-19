import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { CTA } from "@/components/sections/cta";
import { news } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "News & Insights",
  description: "Market analysis, company news and collector insights from Bold Minerals.",
};

export default function NewsPage() {
  const [featured, ...rest] = news;

  return (
    <>
      <PageHero
        eyebrow="News & Insights"
        breadcrumbs={[{ label: "News" }]}
        title={
          <>
            Precious-asset <span className="text-gold-gradient">intelligence</span>
          </>
        }
        description="Stay informed with market analysis, company announcements and collector insights."
      />

      <section className="container-luxe py-8">



































        {news.length === 0 ? (
          <div className="text-center text-ivory-dim">
            No news available at the moment.
          </div>
        ) : (
          <>
            <Reveal>
              <Link


                href={`/news/${featured.slug}`}
                className="group grid gap-8 overflow-hidden rounded-4xl glass p-8 shadow-luxe transition-colors hover:border-gold/40 lg:grid-cols-2 lg:p-10"
              >



                <div className="relative aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-gold/30 via-emerald/10 to-transparent">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif text-6xl font-semibold text-white/10">
                      {featured.category}
                    </span>
                  </div>
                </div>








                <div className="flex flex-col justify-center gap-4">
                  <div className="flex items-center gap-3">
                    <Badge variant="gold">Featured</Badge>
                    <span className="text-xs text-ivory-dim">
                      {formatDate(featured.date)} · {featured.readTime} read
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-semibold leading-tight text-ivory transition-colors group-hover:text-gold">
                    {featured.title}
                  </h2>
                  <p className="text-base leading-relaxed text-ivory-dim">
                    {featured.excerpt}
                  </p>
                  <span className="flex items-center gap-2 text-sm text-gold">
                    Read article <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>



            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {rest.map((item, i) => (
                <Reveal key={item.slug} index={i}>
                  <Link
                    href={`/news/${item.slug}`}
                    className="group flex h-full flex-col rounded-3xl glass p-8 shadow-luxe transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="gold">{item.category}</Badge>
                      <span className="text-xs text-ivory-dim">{item.readTime} read</span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-semibold leading-snug text-ivory transition-colors group-hover:text-gold">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory-dim">
                      {item.excerpt}
                    </p>
                    <div className="mt-6 border-t border-white/10 pt-4 text-xs text-ivory-dim">
                      {formatDate(item.date)}
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>

      <CTA />
    </>
  );
}
