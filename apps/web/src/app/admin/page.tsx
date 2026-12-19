"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Ban,
  BarChart3,
  Gem,
  Globe,
  Inbox,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { InteractionEvent, StoneRecord } from "@/lib/types";

interface OverviewResponse {
  metrics: {
    uniqueVisitorsInteracted: number;
    totalInteractions: number;
    totalPageViews: number;
    communityMembersCount: number;
    totalRegisteredUsers: number;
    permanentlyRemovedCount: number;
    totalStones: number;
    publishedStones: number;
    totalPosts: number;
    officialUpdatesCount: number;
    totalInquiries: number;
    newInquiriesCount: number;
    totalGeoBlocked: number;
  };
  topStones: StoneRecord[];
  recentEvents: InteractionEvent[];
}

export default function AdminPage() {
  const [data, setData] = useState<OverviewResponse | null>(null);

  useEffect(() => {
    fetch("/api/admin/overview")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json) setData(json as OverviewResponse);
      })
      .catch(() => {});
  }, []);

  const m = data?.metrics;

  const kpis = [
    {
      label: "People Interacted (Unique)",
      value: m ? m.uniqueVisitorsInteracted.toLocaleString() : "—",
      sub: m ? `${m.totalInteractions.toLocaleString()} total interactions` : "Loading...",
      icon: Activity,
      badge: "Live",
    },
    {
      label: "Community Members Joined",
      value: m ? m.communityMembersCount.toLocaleString() : "—",
      sub: m ? `${m.permanentlyRemovedCount} permanently removed` : "Loading...",
      icon: Users,
      badge: "Community",
    },
    {
      label: "Gemstones & Assets",
      value: m ? `${m.publishedStones} / ${m.totalStones}` : "—",
      sub: "Published vs. total catalog",
      icon: Gem,
      badge: "Catalog",
    },
    {
      label: "Investor Inquiries",
      value: m ? m.totalInquiries.toLocaleString() : "—",
      sub: m ? `${m.newInquiriesCount} awaiting review` : "Loading...",
      icon: Inbox,
      badge: "Leads",
    },
    {
      label: "Blocked Africa Requests",
      value: m ? m.totalGeoBlocked.toLocaleString() : "—",
      sub: "54 African countries enforced",
      icon: Globe,
      badge: "Geo-Block",
    },
  ];

  const modules = [
    {
      title: "Stones & Catalog Control",
      description: "Add new gemstones or gold lots, edit valuations, feature stones on the home page, or unpublish items.",
      href: "/admin/stones",
      icon: Gem,
      badge: "Showcase",
    },
    {
      title: "Analytics, Members & Web Control",
      description: "Track live web interactions, add or permanently remove community members forever, toggle maintenance & geo rules.",
      href: "/admin/operations",
      icon: BarChart3,
      badge: "Full Control",
    },
    {
      title: "Community Updates & Moderation",
      description: "Publish official investor updates, pin announcements, and delete community posts or replies.",
      href: "/admin/community",
      icon: Users,
      badge: "Community",
    },
    {
      title: "Investor Inquiries & Leads",
      description: "Review all stone allocation requests and contact messages, update pipeline status, and reply privately.",
      href: "/admin/inquiries",
      icon: Inbox,
      badge: "Pipeline",
    },
    {
      title: "Private Messaging",
      description: "Send confidential executive messages directly to any registered member's dashboard inbox.",
      href: "/admin/messages",
      icon: Mail,
      badge: "Confidential",
    },
    {
      title: "Permanent Removal Blocklist",
      description: "Inspect emails permanently removed from the community forever and block re-registration.",
      href: "/admin/operations#blocklist",
      icon: Ban,
      badge: "Security",
    },
  ];

  return (
    <main className="px-6 py-12 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        {/* Hero */}
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">
            Bold Minerals Executive Command Center
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            Full control over stones, community &amp; global access.
          </h1>
          <p className="mt-4 max-w-3xl text-base text-ivory-dim">
            Manage your gemstone showcase, publish official community updates, add or permanently remove members forever, and monitor real-time investor interactions worldwide (excluding African countries).
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/admin/stones">
                Manage Stones <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="emerald">
              <Link href="/admin/community">Post Community Update</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin/operations">View Analytics &amp; Members</Link>
            </Button>
          </div>
        </section>

        {/* Live KPIs */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {kpis.map((item) => (
            <GlassCard key={item.label} className="p-5">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-2xl glass-gold">
                  <item.icon className="size-5 text-gold" />
                </span>
                <Badge variant="emerald">{item.badge}</Badge>
              </div>
              <div className="mt-4 font-serif text-3xl font-semibold text-ivory">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-medium text-ivory">{item.label}</div>
              <div className="mt-1 text-[11px] text-ivory-dim">{item.sub}</div>
            </GlassCard>
          ))}
        </section>

        {/* Control Modules */}
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="glass rounded-3xl border border-white/10 p-6 transition-all hover:border-gold/35 hover:bg-white/5 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                    <Icon className="size-6" />
                  </div>
                  <Badge variant="gold">{card.badge}</Badge>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-ivory">{card.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ivory-dim">
                    {card.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </section>

        {/* Top Viewed Stones + Recent Interactions */}
        <section className="grid gap-6 lg:grid-cols-2">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <Gem className="size-5 text-gold" /> Most Viewed Stones
              </h2>
              <Link href="/admin/stones" className="text-xs text-gold hover:underline">
                Manage catalog →
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              {(data?.topStones || []).map((stone) => (
                <div
                  key={stone.id}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                >
                  <div>
                    <div className="text-sm font-medium text-ivory">{stone.name}</div>
                    <div className="text-xs text-ivory-dim">
                      {stone.type} · {stone.priceIndicator}
                    </div>
                  </div>
                  <Badge variant="gold">{stone.viewsCount} views</Badge>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <ShieldCheck className="size-5 text-gold" /> Live Interaction Feed
              </h2>
              <Link href="/admin/operations" className="text-xs text-gold hover:underline">
                Full analytics →
              </Link>
            </div>
            {!data || data.recentEvents.length === 0 ? (
              <p className="text-sm text-ivory-dim py-6">
                No visitor interactions recorded yet. Browse the storefront to see live events appear here.
              </p>
            ) : (
              <div className="flex flex-col gap-2 max-h-80 overflow-y-auto pr-1">
                {data.recentEvents.slice(0, 10).map((evt) => (
                  <div
                    key={evt.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-xs"
                  >
                    <div className="truncate">
                      <div className="font-medium text-ivory truncate">{evt.label}</div>
                      <div className="text-ivory-dim">
                        {evt.type} · {evt.country}
                      </div>
                    </div>
                    <span className="shrink-0 text-ivory-dim">
                      {new Date(evt.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </section>
      </div>
    </main>
  );
}
