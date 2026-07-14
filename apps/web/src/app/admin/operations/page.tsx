"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Ban,
  UserCheck,
  Trash2,
  Search,
  Check,
  ShieldCheck,
  Eye,
  TrendingUp,
  BarChart3,
  RefreshCw,
  Mail,
} from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FormField, Input } from "@/components/ui/field";

interface UserRecord {
  email: string;
  registeredAt: string;
  banned: boolean;
}

const SEED_USERS: UserRecord[] = [
  { email: "farai.moyo@example.com", registeredAt: "2026-05-12", banned: false },
  { email: "chipo.mutasa@example.com", registeredAt: "2026-06-03", banned: false },
  { email: "tawanda@example.zw", registeredAt: "2026-06-20", banned: false },
  { email: "ruvimbo.nyathi@example.com", registeredAt: "2026-07-01", banned: true },
];

// Simple sparkline helper
const SPARKLINE = [30, 40, 35, 55, 50, 70, 65, 80, 85, 99];
const getSvgPath = (pts: number[]) => {
  const maxV = Math.max(...pts), minV = Math.min(...pts), r = maxV - minV || 1;
  return pts.map((p, i) => {
    const x = (i / (pts.length - 1)) * 280;
    const y = 60 - ((p - minV) / r) * 50 - 5;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
};

export default function AdminOperationsPage() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [search, setSearch] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [addSuccess, setAddSuccess] = useState(false);

  const [views, setViews] = useState(12450);
  const [signUps, setSignUps] = useState(342);
  const [communityCount, setCommunityCount] = useState(1240);
  const [activeUsers, setActiveUsers] = useState(890);

  // Load/merge users & analytics from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("admin_users");
    if (stored) {
      setUsers(JSON.parse(stored));
    } else {
      setUsers(SEED_USERS);
      localStorage.setItem("admin_users", JSON.stringify(SEED_USERS));
    }

    const sv = localStorage.getItem("sim_website_views");
    const ss = localStorage.getItem("sim_update_signups");
    if (sv) setViews(parseInt(sv));
    if (ss) setSignUps(parseInt(ss));
  }, []);

  // Keep bannedUsers in sync for dashboard layout guard
  const persistBannedUsers = (updated: UserRecord[]) => {
    const banned = updated.filter((u) => u.banned).map((u) => u.email.toLowerCase());
    localStorage.setItem("bannedUsers", JSON.stringify(banned));
  };

  const saveUsers = (updated: UserRecord[]) => {
    setUsers(updated);
    localStorage.setItem("admin_users", JSON.stringify(updated));
    persistBannedUsers(updated);
  };

  const handleBanToggle = (email: string) => {
    const updated = users.map((u) => u.email === email ? { ...u, banned: !u.banned } : u);
    saveUsers(updated);
  };

  const handleRemove = (email: string) => {
    const updated = users.filter((u) => u.email !== email);
    saveUsers(updated);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserEmail.trim()) return;
    const already = users.find((u) => u.email.toLowerCase() === newUserEmail.toLowerCase());
    if (already) return;
    const newUser: UserRecord = {
      email: newUserEmail.trim().toLowerCase(),
      registeredAt: new Date().toISOString().slice(0, 10),
      banned: false,
    };
    saveUsers([...users, newUser]);
    setNewUserEmail("");
    setAddSuccess(true);
    setTimeout(() => setAddSuccess(false), 3000);
  };

  const simulateViews = () => {
    const next = views + Math.floor(Math.random() * 120) + 40;
    setViews(next);
    localStorage.setItem("sim_website_views", next.toString());
  };

  const filtered = users.filter(
    (u) => !search || u.email.toLowerCase().includes(search.toLowerCase())
  );

  const bannedCount = users.filter((u) => u.banned).length;
  const activeCount = users.filter((u) => !u.banned).length;

  const analyticsCards = [
    { label: "Website views", value: views.toLocaleString(), change: "+8.2%", icon: Eye },
    { label: "Update sign-ups", value: signUps, change: "+12.1%", icon: Users },
    { label: "Community members", value: communityCount, change: "+5.3%", icon: Users },
    { label: "Active users", value: activeUsers, change: "+3.7%", icon: TrendingUp },
  ];

  return (
    <main className="min-h-screen bg-obsidian px-6 py-24 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">

        {/* Hero header */}
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Operations Admin</p>
          <h1 className="mt-4 text-4xl font-semibold text-ivory sm:text-5xl">
            Platform analytics &amp; user management
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-ivory-dim">
            Live traffic trends, community activity, and full user lifecycle management — add, ban, unban, or remove users in seconds.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild>
              <Link href="/admin"><ArrowLeft className="size-4 mr-2" /> Back to admin</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin/messages"><Mail className="size-4 mr-1" /> Private messaging</Link>
            </Button>
          </div>
        </section>

        {/* Analytics Overview */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {analyticsCards.map((card) => (
            <GlassCard key={card.label} className="p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-2xl glass-gold">
                  <card.icon className="size-5 text-gold" />
                </span>
                <Badge variant="emerald">{card.change}</Badge>
              </div>
              <div className="mt-4 font-serif text-3xl font-semibold text-ivory">
                {card.value}
              </div>
              <div className="mt-1 text-sm text-ivory-dim">{card.label}</div>
            </GlassCard>
          ))}
        </div>

        {/* Professional Traffic Chart */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <BarChart3 className="size-5 text-gold" /> Live traffic analytics
              </h2>
              <p className="text-sm text-ivory-dim mt-1">Website visitors from Mutare and international traffic combined.</p>
            </div>
            <Button variant="outline" size="sm" onClick={simulateViews} className="flex items-center gap-1 text-xs">
              <RefreshCw className="size-3" /> Refresh
            </Button>
          </div>

          <div className="relative rounded-2xl border border-white/5 bg-white/5 p-6">
            {/* Chart grid lines */}
            <div className="absolute inset-x-6 top-6 bottom-10 flex flex-col justify-between pointer-events-none">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="border-t border-white/5 w-full" />
              ))}
            </div>

            <svg className="w-full h-40 overflow-visible" viewBox="0 0 280 70" preserveAspectRatio="none">
              <defs>
                <linearGradient id="opsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d4af37" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${getSvgPath(SPARKLINE)} L 280 70 L 0 70 Z`} fill="url(#opsGrad)" />
              <path d={getSvgPath(SPARKLINE)} fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" />
              {SPARKLINE.map((p, i) => {
                const maxV = Math.max(...SPARKLINE), minV = Math.min(...SPARKLINE), r = maxV - minV || 1;
                const x = (i / (SPARKLINE.length - 1)) * 280;
                const y = 60 - ((p - minV) / r) * 50 - 5;
                return <circle key={i} cx={x} cy={y} r="3" fill="#d4af37" />;
              })}
            </svg>
            <div className="mt-4 flex justify-between text-[10px] uppercase tracking-widest text-ivory-dim">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
              <span>May</span><span>Jun</span><span>Jul</span>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-4 flex gap-6 text-xs text-ivory-dim">
            <span className="flex items-center gap-1.5"><span className="inline-block size-3 rounded-full bg-gold" />Total views: {views.toLocaleString()}</span>
            <span className="flex items-center gap-1.5"><span className="inline-block size-3 rounded-full bg-emerald-600" />Unique visitors: {Math.floor(views * 0.62).toLocaleString()}</span>
          </div>
        </GlassCard>

        {/* User Management */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">

          {/* Add user + summary */}
          <div className="flex flex-col gap-6">
            <GlassCard className="p-6">
              <h2 className="font-serif text-lg font-semibold text-ivory flex items-center gap-2">
                <UserCheck className="size-5 text-gold" /> Add a user
              </h2>
              <form onSubmit={handleAddUser} className="mt-4 flex flex-col gap-4">
                <FormField label="User email address" htmlFor="new-user">
                  <Input
                    id="new-user"
                    type="email"
                    placeholder="investor@example.com"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                  />
                </FormField>
                <Button type="submit" disabled={!newUserEmail.trim()}>
                  {addSuccess ? <><Check className="size-4 mr-1" /> Added</> : "Add user"}
                </Button>
              </form>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="font-serif text-lg font-semibold text-ivory flex items-center gap-2">
                <ShieldCheck className="size-5 text-gold" /> User summary
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 p-4 text-center">
                  <div className="text-2xl font-serif font-semibold text-ivory">{users.length}</div>
                  <div className="text-xs text-ivory-dim mt-1">Total accounts</div>
                </div>
                <div className="rounded-xl bg-white/5 p-4 text-center">
                  <div className="text-2xl font-serif font-semibold text-emerald-light">{activeCount}</div>
                  <div className="text-xs text-ivory-dim mt-1">Active</div>
                </div>
                <div className="rounded-xl bg-white/5 p-4 text-center">
                  <div className="text-2xl font-serif font-semibold text-red-400">{bannedCount}</div>
                  <div className="text-xs text-ivory-dim mt-1">Banned</div>
                </div>
                <div className="rounded-xl bg-white/5 p-4 text-center">
                  <div className="text-2xl font-serif font-semibold text-gold">{Math.round((activeCount / Math.max(users.length, 1)) * 100)}%</div>
                  <div className="text-xs text-ivory-dim mt-1">Active rate</div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* User table */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <Users className="size-5 text-gold" /> Registered users
              </h2>
              <div className="relative w-full max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-ivory-dim pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by email…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1">
              {filtered.length === 0 && (
                <p className="text-center text-sm text-ivory-dim py-8">No users found.</p>
              )}
              {filtered.map((user) => (
                <div
                  key={user.email}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                >
                  <div className="flex items-center gap-3 truncate">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full glass-gold text-gold font-semibold text-sm">
                      {user.email.charAt(0).toUpperCase()}
                    </div>
                    <div className="truncate">
                      <div className="text-sm font-medium text-ivory truncate">{user.email}</div>
                      <div className="text-xs text-ivory-dim">Joined {user.registeredAt}</div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {user.banned ? (
                      <Badge variant="neutral">Banned</Badge>
                    ) : (
                      <Badge variant="emerald">Active</Badge>
                    )}
                    <button
                      onClick={() => handleBanToggle(user.email)}
                      title={user.banned ? "Unban user" : "Ban user"}
                      className={`flex size-8 items-center justify-center rounded-xl border transition-colors ${user.banned ? "border-emerald/30 bg-emerald/10 text-emerald-light hover:bg-emerald/20" : "border-red-400/20 bg-red-500/10 text-red-400 hover:bg-red-500/20"}`}
                    >
                      {user.banned ? <UserCheck className="size-4" /> : <Ban className="size-4" />}
                    </button>
                    <Link
                      href={`/admin/messages?to=${encodeURIComponent(user.email)}`}
                      className="flex size-8 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-gold hover:bg-gold/20 transition-colors"
                      title="Send private message"
                    >
                      <Mail className="size-4" />
                    </Link>
                    <button
                      onClick={() => handleRemove(user.email)}
                      title="Remove user"
                      className="flex size-8 items-center justify-center rounded-xl border border-white/10 text-ivory-dim hover:text-red-400 hover:bg-white/5 transition-colors"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

        </div>
      </div>
    </main>
  );
}
