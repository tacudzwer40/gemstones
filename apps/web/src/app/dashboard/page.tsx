import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, TrendingUp, Wallet, Coins, Gem } from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your Aurelia investor dashboard.",
};

const summary = [
  { label: "Portfolio value", value: "$248,900", change: "+12.4%", icon: Wallet },
  { label: "Gold holdings", value: "142.6 oz", change: "+3.1%", icon: Coins },
  { label: "Gemstones", value: "8 assets", change: "+1 new", icon: Gem },
  { label: "YTD return", value: "16.8%", change: "+2.2%", icon: TrendingUp },
];

const holdings = [
  { name: "London Good Delivery Bar", type: "Gold", weight: "100 oz", value: "$210,000", perf: "+11.2%" },
  { name: "Colombian Emerald", type: "Gemstone", weight: "3.2 ct", value: "$24,500", perf: "+18.4%" },
  { name: "Ceylon Blue Sapphire", type: "Gemstone", weight: "4.1 ct", value: "$14,400", perf: "+9.6%" },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ivory">
            Welcome back, Jane
          </h1>
          <p className="mt-1 text-sm text-ivory-dim">
            Here&apos;s how your precious-asset portfolio is performing.
          </p>
        </div>
        <Button asChild>
          <Link href="/investment/request">
            New investment <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summary.map((item) => (
          <GlassCard key={item.label} className="p-6">
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-2xl glass-gold">
                <item.icon className="size-5 text-gold" />
              </span>
              <Badge variant="emerald">{item.change}</Badge>
            </div>
            <div className="mt-4 font-serif text-2xl font-semibold text-ivory">
              {item.value}
            </div>
            <div className="mt-1 text-sm text-ivory-dim">{item.label}</div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-0">
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <h2 className="font-serif text-xl font-semibold text-ivory">Your holdings</h2>
          <Link href="/products" className="text-sm text-gold hover:underline">
            Explore more
          </Link>
        </div>
        <div className="divide-y divide-white/5">
          {holdings.map((h) => (
            <div
              key={h.name}
              className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="font-medium text-ivory">{h.name}</div>
                <div className="text-xs text-ivory-dim">
                  {h.type} · {h.weight}
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-sm text-ivory">{h.value}</span>
                <Badge variant="emerald">{h.perf}</Badge>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
