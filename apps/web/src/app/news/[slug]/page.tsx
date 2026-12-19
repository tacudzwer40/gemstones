import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { CTA } from "@/components/sections/cta";
import { news } from "@/lib/data";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) return { title: "Article not found" };
  return { title: item.title, description: item.excerpt };
}

const body = [
  "Global demand for tangible stores of value continues to accelerate as investors seek resilience against macroeconomic uncertainty. Precious metals and certified gemstones remain among the most enduring hedges available to international portfolios.",
  "At Bold Minerals, every asset we offer is ethically sourced and independently certified, held in allocated and fully insured vaults. This institutional-grade approach gives our investors confidence that their holdings are secure, transparent and liquid.",
  "Looking ahead, we expect continued strength across the precious-asset class, underpinned by central-bank accumulation, constrained supply and growing appetite among family offices and private investors alike.",
];

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "News", href: "/news" }, { label: item.category }]}
        eyebrow={item.category}
        title={item.title}
        description={`${formatDate(item.date)} · ${item.readTime} read`}
      />

      <article className="container-luxe max-w-3xl pb-16">
        <div className="mb-8 aspect-video overflow-hidden rounded-4xl bg-gradient-to-br from-gold/30 via-emerald/10 to-transparent" />
        <div className="flex flex-col gap-6 text-lg leading-relaxed text-ivory-dim">
          <p className="text-xl font-medium text-ivory">{item.excerpt}</p>
          {body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-8">
          <Badge variant="gold">{item.category}</Badge>
          <Link href="/news" className="flex items-center gap-2 text-sm text-gold hover:underline">
            <ArrowLeft className="size-4" /> All articles
          </Link>
        </div>
      </article>

      <CTA />
    </>
  );
}
