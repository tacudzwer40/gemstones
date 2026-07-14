import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { news } from "@/lib/data";
import { formatDate } from "@/lib/format";

export function NewsPreview() {
  return (
    <section className="container-luxe py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="left"
          eyebrow="Insights & News"
          title={
            <>
              Precious-asset <span className="text-gold-gradient">intelligence</span>
            </>
          }
          description="Market analysis, company announcements and collector insights from our research desk."
        />
        <Reveal index={2}>
          <Button asChild variant="outline">
            <Link href="/news">
              All articles <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {news.map((item, i) => (
          <Reveal key={item.slug} index={i}>
            <Link
              href={`/news/${item.slug}`}
              className="group flex h-full flex-col rounded-3xl glass p-8 shadow-luxe transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
            >
              <div className="flex items-center gap-3">
                <Badge variant="gold">{item.category}</Badge>
                <span className="text-xs text-ivory-dim">{item.readTime} read</span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-ivory transition-colors group-hover:text-gold">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory-dim">
                {item.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-ivory-dim">
                <span>{formatDate(item.date)}</span>
                <ArrowRight className="size-4 text-gold transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
