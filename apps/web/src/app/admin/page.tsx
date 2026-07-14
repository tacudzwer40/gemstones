"use client";

import Link from "next/link";
import {
  ArrowRight,
  Ban,
  BarChart3,
  Mail,
  MessageSquareText,
  ShieldCheck,
  Users,
} from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const cards = [
  {
    title: "Operations & Analytics",
    description: "Live traffic charts, community metrics, and full user lifecycle management — add, ban, remove users.",
    href: "/admin/operations",
    icon: BarChart3,
    badge: "Core",
  },
  {
    title: "Community moderation",
    description: "Publish announcements, create pinned posts, moderate and remove community discussions.",
    href: "/admin/community",
    icon: Users,
    badge: "Community",
  },
  {
    title: "Private messaging",
    description: "Send direct, confidential messages to any user's email — admin address never disclosed.",
    href: "/admin/messages",
    icon: MessageSquareText,
    badge: "Secure",
  },
  {
    title: "User bans & access",
    description: "Ban or unban users from the platform. Banned users are redirected and blocked immediately.",
    href: "/admin/operations",
    icon: Ban,
    badge: "Security",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-obsidian px-6 py-24 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">

        {/* Hero */}
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Aurelia — Admin Portal</p>
          <h1 className="mt-4 text-4xl font-semibold text-ivory sm:text-5xl">
            Secure control for designated administrators.
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-ivory-dim">
            This portal is reserved for the two authorised Aurelia administrators. From here you can monitor live analytics, manage the community, send private messages to users, and control access across the entire platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild>
              <Link href="/admin/operations">
                Open analytics &amp; users <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin/community">Community dashboard</Link>
            </Button>
          </div>
        </section>

        {/* Cards */}
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="glass rounded-3xl border border-white/10 p-6 transition-all hover:border-gold/30 hover:bg-white/5 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                    <Icon className="size-6" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-gold/60">{card.badge}</span>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-ivory">{card.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-ivory-dim">{card.description}</p>
                </div>
              </Link>
            );
          })}
        </section>

        {/* Info strip */}
        <section className="grid gap-6 lg:grid-cols-2">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-gold">
              <BarChart3 className="size-5" />
              <span className="text-sm uppercase tracking-[0.3em]">Analytics</span>
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-ivory">
              Website views &amp; sign-up tracking
            </h3>
            <p className="mt-3 text-sm leading-7 text-ivory-dim">
              Monitor visitor traffic, investment registration submissions, and community growth in real time from the Operations dashboard. Charts update live with simulated &amp; actual platform data.
            </p>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-gold">
              <ShieldCheck className="size-5" />
              <span className="text-sm uppercase tracking-[0.3em]">Security</span>
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-ivory">
              Zimbabwe-secured operations
            </h3>
            <p className="mt-3 text-sm leading-7 text-ivory-dim">
              Only the two authorised admin emails may access this portal. Any other sign-in is silently redirected to the standard user dashboard. Admin emails are fully confidential and never exposed on the public website.
            </p>
          </GlassCard>
        </section>

      </div>
    </main>
  );
}
