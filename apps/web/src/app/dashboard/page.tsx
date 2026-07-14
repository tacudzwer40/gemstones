"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  TrendingUp,
  Wallet,
  Coins,
  Gem,
  Users,
  Eye,
  ArrowRight,
  RefreshCw,
  Bell
} from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const initialSummary = [
  { label: "Portfolio value", value: "$248,900", change: "+12.4%", icon: Wallet },
  { label: "Gold holdings", value: "142.6 oz", change: "+3.1%", icon: Coins },
  { label: "Diamond holdings", value: "8 assets", change: "+1 new", icon: Gem },
  { label: "YTD return", value: "16.8%", change: "+2.2%", icon: TrendingUp },
];

const holdings = [
  { name: "London Good Delivery Bar", type: "Gold", weight: "100 oz", value: "$210,000", perf: "+11.2%" },
  { name: "Certified Zimbabwean Diamond", type: "Gemstone", weight: "3.2 ct", value: "$24,500", perf: "+18.4%" },
];

export default function DashboardPage() {
  const [views, setViews] = useState(12450);
  const [signUps, setSignUps] = useState(342);
  const [communityCount, setCommunityCount] = useState(1240);
  const [activeUsers, setActiveUsers] = useState(890);

  const [userName, setUserName] = useState("Investor");

  useEffect(() => {
    // Load local storage simulation data
    const storedViews = localStorage.getItem("sim_website_views");
    const storedSignUps = localStorage.getItem("sim_update_signups");
    const storedEmail = localStorage.getItem("userEmail");

    if (storedViews) setViews(parseInt(storedViews));
    if (storedSignUps) setSignUps(parseInt(storedSignUps));
    if (storedEmail) {
      const namePart = storedEmail.split("@")[0];
      setUserName(namePart.charAt(0).toUpperCase() + namePart.slice(1));
    }
  }, []);

  const simulateTraffic = () => {
    const nextViews = views + Math.floor(Math.random() * 50) + 20;
    setViews(nextViews);
    localStorage.setItem("sim_website_views", nextViews.toString());
  };

  const simulateSignUp = () => {
    const nextSignUps = signUps + 1;
    setSignUps(nextSignUps);
    localStorage.setItem("sim_update_signups", nextSignUps.toString());
  };

  // Sparkline data points to render SVG charts
  const viewPoints = [40, 50, 45, 60, 55, 70, 65, 80, 85, 95];
  const signUpPoints = [20, 25, 30, 28, 35, 42, 40, 52, 60, 75];

  const getSvgPath = (points: number[], width: number, height: number) => {
    const maxVal = Math.max(...points);
    const minVal = Math.min(...points);
    const range = maxVal - minVal;

    return points.map((p, index) => {
      const x = (index / (points.length - 1)) * width;
      const y = height - ((p - minVal) / range) * (height - 15) - 5;
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    }).join(" ");
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ivory">
            Welcome back, {userName}
          </h1>
          <p className="mt-1 text-sm text-ivory-dim">
            Here&apos;s a live review of the platform metrics and your holdings.
          </p>
        </div>
        <Button asChild>
          <Link href="/investment/request">
            New investment <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {initialSummary.map((item) => (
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

      {/* Professional Interactive Analytics Dashboard */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Website Traffic Analytics Card */}
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl glass-gold">
                  <Eye className="size-5 text-gold" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ivory">Website traffic</h3>
                  <p className="text-xs text-ivory-dim">Mutare & international visitors</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-serif text-2xl font-semibold text-ivory">{views.toLocaleString()}</div>
                <Badge variant="emerald" className="mt-1">+8.2% views</Badge>
              </div>
            </div>

            {/* Premium Chart Grid */}
            <div className="relative mt-6 rounded-2xl border border-white/5 bg-obsidian-900/40 p-4">
              <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
                <div className="border-b border-white/10 w-full h-0" />
                <div className="border-b border-white/10 w-full h-0" />
                <div className="border-b border-white/10 w-full h-0" />
              </div>

              <svg className="w-full h-32 text-gold overflow-visible" viewBox="0 0 300 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-gold, #d4af37)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--color-gold, #d4af37)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d={`${getSvgPath(viewPoints, 300, 100)} L 300 100 L 0 100 Z`}
                  fill="url(#viewsGrad)"
                />
                <path
                  d={getSvgPath(viewPoints, 300, 100)}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="mt-3 flex justify-between text-[10px] text-ivory-dim uppercase tracking-wider">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul (Live)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={simulateTraffic} className="text-xs flex items-center gap-1">
              <RefreshCw className="size-3" /> Simulate Views
            </Button>
          </div>
        </GlassCard>

        {/* Update Subscriptions Analytics Card */}
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl glass-gold">
                  <Users className="size-5 text-gold" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ivory">Update sign-ups</h3>
                  <p className="text-xs text-ivory-dim">Newsletter & investment registration activity</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-serif text-2xl font-semibold text-ivory">{signUps}</div>
                <Badge variant="emerald" className="mt-1">+12.1% submissions</Badge>
              </div>
            </div>

            {/* Premium Chart Grid */}
            <div className="relative mt-6 rounded-2xl border border-white/5 bg-obsidian-900/40 p-4">
              <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
                <div className="border-b border-white/10 w-full h-0" />
                <div className="border-b border-white/10 w-full h-0" />
                <div className="border-b border-white/10 w-full h-0" />
              </div>

              <svg className="w-full h-32 text-emerald-light overflow-visible" viewBox="0 0 300 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="signUpsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-emerald-light, #10b981)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--color-emerald-light, #10b981)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d={`${getSvgPath(signUpPoints, 300, 100)} L 300 100 L 0 100 Z`}
                  fill="url(#signUpsGrad)"
                />
                <path
                  d={getSvgPath(signUpPoints, 300, 100)}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="mt-3 flex justify-between text-[10px] text-ivory-dim uppercase tracking-wider">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul (Live)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={simulateSignUp} className="text-xs flex items-center gap-1">
              <RefreshCw className="size-3" /> Simulate signup
            </Button>
          </div>
        </GlassCard>
      </div>

      {/* Additional Stats Overview */}
      <GlassCard className="p-6">
        <h3 className="font-serif text-lg font-semibold text-ivory">Aurelia Platform Live Indicators</h3>
        <div className="mt-4 grid gap-4 grid-cols-2 md:grid-cols-4">
          <div className="p-4 rounded-xl border border-white/5 bg-white/5 md:text-center">
            <div className="text-sm text-ivory-dim">Community count</div>
            <div className="mt-2 text-2xl font-semibold text-ivory font-serif">{communityCount}</div>
          </div>
          <div className="p-4 rounded-xl border border-white/5 bg-white/5 md:text-center">
            <div className="text-sm text-ivory-dim">Active investors</div>
            <div className="mt-2 text-2xl font-semibold text-ivory font-serif">{activeUsers}</div>
          </div>
          <div className="p-4 rounded-xl border border-white/5 bg-white/5 md:text-center">
            <div className="text-sm text-ivory-dim">Mutare mining source</div>
            <div className="mt-2 text-sm font-semibold text-gold tracking-widest uppercase">Verified active</div>
          </div>
          <div className="p-4 rounded-xl border border-white/5 bg-white/5 md:text-center">
            <div className="text-sm text-ivory-dim">Database status</div>
            <div className="mt-2 text-xs font-semibold text-emerald-light uppercase tracking-wider">Live &amp; Secure</div>
          </div>
        </div>
      </GlassCard>

      {/* Holdings list */}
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
