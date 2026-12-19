"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Ban,
  BarChart3,
  Check,
  Eye,
  ExternalLink,
  Globe,
  Link2,
  Mail,
  Power,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FormField, Input, Textarea } from "@/components/ui/field";
import type {
  DailyMetric,
  InteractionEventType,
  PermanentBanRecord,
  PublicUser,
  SiteSettings,
} from "@/lib/types";

interface OverviewData {
  metrics: {
    uniqueVisitorsInteracted: number;
    totalInteractions: number;
    totalPageViews: number;
    communityMembersCount: number;
    totalRegisteredUsers: number;
    permanentlyRemovedCount: number;
    suspendedCount: number;
    totalInquiries: number;
    totalGeoBlocked: number;
  };
  interactionsByType: Record<InteractionEventType, number>;
  blockedByCountry: Record<string, number>;
  daily: DailyMetric[];
  settings: SiteSettings;
}

const getSvgPath = (pts: number[]) => {
  const safe = pts.length > 1 ? pts : [0, 0];
  const maxV = Math.max(...safe, 1);
  const minV = Math.min(...safe, 0);
  const r = maxV - minV || 1;
  return safe
    .map((p, i) => {
      const x = (i / (safe.length - 1)) * 280;
      const y = 60 - ((p - minV) / r) * 50 - 5;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
};

export default function AdminOperationsPage() {
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [members, setMembers] = useState<PublicUser[]>([]);
  const [permanentBans, setPermanentBans] = useState<PermanentBanRecord[]>([]);
  const [search, setSearch] = useState("");

  // Add member form
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newCountry, setNewCountry] = useState("United Kingdom");
  const [addError, setAddError] = useState<string | null>(null);
  const [addSuccess, setAddSuccess] = useState(false);

  // Site controls
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Website URL & emergency move controls
  const [moveUrl, setMoveUrl] = useState("");
  const [moving, setMoving] = useState(false);
  const [moveError, setMoveError] = useState<string | null>(null);

  // Geo tester
  const [testCountry, setTestCountry] = useState("NG");
  const [geoResult, setGeoResult] = useState<{
    country: string;
    countryName: string | null;
    blocked: boolean;
    status: string;
    blockedCountriesCount: number;
  } | null>(null);

  const loadAll = async () => {
    const [ovRes, memRes] = await Promise.all([
      fetch("/api/admin/overview"),
      fetch("/api/admin/members"),
    ]);
    if (ovRes.ok) {
      const ov = (await ovRes.json()) as OverviewData;
      setOverview(ov);
      setSettings(ov.settings);
      setMoveUrl((prev) => prev || ov.settings.publicWebsiteUrl || "");
    }
    if (memRes.ok) {
      const mem = (await memRes.json()) as {
        members: PublicUser[];
        permanentBans: PermanentBanRecord[];
      };
      setMembers(mem.members);
      setPermanentBans(mem.permanentBans);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);
    const res = await fetch("/api/admin/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName,
        email: newEmail,
        country: newCountry,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      setAddError(data.error || "Unable to add member.");
      return;
    }

    setNewName("");
    setNewEmail("");
    setAddSuccess(true);
    setTimeout(() => setAddSuccess(false), 3000);
    await loadAll();
  };

  const handleMemberAction = async (
    email: string,
    action: "remove_forever" | "suspend" | "restore",
  ) => {
    if (action === "remove_forever") {
      const confirmed = window.confirm(
        `Permanently remove ${email} from the community FOREVER? They will never be able to rejoin or log back in with this email.`,
      );
      if (!confirmed) return;
    }

    await fetch("/api/admin/members", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        action,
        reason:
          action === "remove_forever"
            ? "Permanently removed from community by administrator"
            : undefined,
      }),
    });
    await loadAll();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSavingSettings(false);
    if (res.ok) {
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 2500);
      await loadAll();
    }
  };

  const handleStartMove = async (e: React.FormEvent) => {
    e.preventDefault();
    setMoveError(null);
    const target = moveUrl.trim();
    if (!target) {
      setMoveError("Enter the new website URL first.");
      return;
    }
    const confirmed = window.confirm(
      `Take down the current website and send all visitors to ${target}?`,
    );
    if (!confirmed) return;
    setMoving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movedToUrl: target, publicWebsiteUrl: target }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setMoving(false);
    if (!res.ok) {
      setMoveError(data.error || "Unable to move the website.");
      return;
    }
    await loadAll();
  };

  const handleReopenWebsite = async () => {
    setMoveError(null);
    setMoving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movedToUrl: "" }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setMoving(false);
    if (!res.ok) {
      setMoveError(data.error || "Unable to reopen the website.");
      return;
    }
    await loadAll();
  };

  const handleGeoTest = async () => {
    const res = await fetch(
      `/api/admin/geo-check?country=${encodeURIComponent(testCountry)}`,
    );
    if (res.ok) {
      setGeoResult(await res.json());
    }
  };

  const filteredMembers = members.filter(
    (u) =>
      !search ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.country.toLowerCase().includes(search.toLowerCase()),
  );

  const m = overview?.metrics;
  const chartPoints = (overview?.daily || []).map((d) => d.interactions);

  return (
    <main className="px-6 py-12 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">
                Analytics, Members &amp; Site Controls
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Web Interactions &amp; Full Platform Control
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-ivory-dim">
                Monitor real visitors and community sign-ups, add or permanently remove members forever, and control site availability and African geo-blocking.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={loadAll}>
              <RefreshCw className="size-4" /> Refresh Live Stats
            </Button>
          </div>
        </section>

        {/* Live Analytics KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <Activity className="size-5 text-gold" />
              <Badge variant="emerald">Unique People</Badge>
            </div>
            <div className="mt-4 font-serif text-3xl font-semibold text-ivory">
              {m ? m.uniqueVisitorsInteracted.toLocaleString() : "—"}
            </div>
            <div className="mt-1 text-xs text-ivory-dim">
              People who interacted with the web
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <Eye className="size-5 text-gold" />
              <Badge variant="gold">Total Events</Badge>
            </div>
            <div className="mt-4 font-serif text-3xl font-semibold text-ivory">
              {m ? m.totalInteractions.toLocaleString() : "—"}
            </div>
            <div className="mt-1 text-xs text-ivory-dim">
              {m ? `${m.totalPageViews.toLocaleString()} page views recorded` : "Loading..."}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <Users className="size-5 text-gold" />
              <Badge variant="emerald">Community</Badge>
            </div>
            <div className="mt-4 font-serif text-3xl font-semibold text-ivory">
              {m ? m.communityMembersCount.toLocaleString() : "—"}
            </div>
            <div className="mt-1 text-xs text-ivory-dim">
              Active members · {m ? m.permanentlyRemovedCount : 0} removed forever
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <Globe className="size-5 text-gold" />
              <Badge variant="neutral">Africa Blocked</Badge>
            </div>
            <div className="mt-4 font-serif text-3xl font-semibold text-ivory">
              {m ? m.totalGeoBlocked.toLocaleString() : "—"}
            </div>
            <div className="mt-1 text-xs text-ivory-dim">
              Blocked African access attempts
            </div>
          </GlassCard>
        </div>

        {/* Chart + Breakdown */}
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <GlassCard className="p-6">
            <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
              <BarChart3 className="size-5 text-gold" /> 7-Day Interaction Trend
            </h2>
            <div className="mt-5 rounded-2xl border border-white/5 bg-white/5 p-6">
              <svg
                className="w-full h-40 overflow-visible"
                viewBox="0 0 280 70"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="opsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d={`${getSvgPath(chartPoints)} L 280 70 L 0 70 Z`}
                  fill="url(#opsGrad)"
                />
                <path
                  d={getSvgPath(chartPoints)}
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <div className="mt-4 flex justify-between text-[10px] uppercase tracking-widest text-ivory-dim">
                {(overview?.daily || []).map((d) => (
                  <span key={d.date}>{d.date.slice(5)}</span>
                ))}
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-serif text-xl font-semibold text-ivory mb-4">
              Interaction Breakdown
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {overview &&
                Object.entries(overview.interactionsByType).map(([key, count]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-3 py-2.5"
                  >
                    <span className="text-ivory-dim capitalize">
                      {key.replaceAll("_", " ")}
                    </span>
                    <span className="font-semibold text-gold">{count}</span>
                  </div>
                ))}
            </div>
          </GlassCard>
        </div>

        {/* Community Member Management (Add + Remove Forever) */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <GlassCard className="p-6">
            <h2 className="font-serif text-lg font-semibold text-ivory flex items-center gap-2">
              <UserPlus className="size-5 text-gold" /> Add Person to Community
            </h2>
            <p className="mt-1 text-xs text-ivory-dim">
              Directly enroll an investor into the community. Permanently removed emails remain blocked forever.
            </p>
            <form onSubmit={handleAddMember} className="mt-4 flex flex-col gap-3">
              {addError && (
                <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                  {addError}
                </div>
              )}
              <FormField label="Full Name" htmlFor="add-name">
                <Input
                  id="add-name"
                  placeholder="Elena Rostova"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </FormField>
              <FormField label="Email Address" htmlFor="add-email">
                <Input
                  id="add-email"
                  type="email"
                  placeholder="investor@fund.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  required
                />
              </FormField>
              <FormField label="Country" htmlFor="add-country">
                <Input
                  id="add-country"
                  placeholder="Switzerland"
                  value={newCountry}
                  onChange={(e) => setNewCountry(e.target.value)}
                  required
                />
              </FormField>
              <Button type="submit" disabled={!newEmail.trim()}>
                {addSuccess ? (
                  <>
                    <Check className="size-4" /> Added to Community
                  </>
                ) : (
                  "Add to Community"
                )}
              </Button>
            </form>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <Users className="size-5 text-gold" /> Community Members ({members.length})
              </h2>
              <div className="relative w-full max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ivory-dim" />
                <input
                  type="text"
                  placeholder="Search name, email, country…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 py-2 text-sm text-ivory outline-none focus:border-gold"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1">
              {filteredMembers.length === 0 ? (
                <p className="py-8 text-center text-sm text-ivory-dim">No members found.</p>
              ) : (
                filteredMembers.map((user) => (
                  <div
                    key={user.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-ivory truncate">
                        {user.name}{" "}
                        <span className="text-xs text-ivory-dim">({user.email})</span>
                      </div>
                      <div className="text-xs text-ivory-dim">
                        {user.country} · Joined{" "}
                        {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {user.status === "permanently_removed" ? (
                        <Badge variant="neutral">Removed Forever</Badge>
                      ) : user.status === "suspended" ? (
                        <Badge variant="gold">Suspended</Badge>
                      ) : (
                        <Badge variant="emerald">Active Member</Badge>
                      )}

                      {user.status !== "permanently_removed" && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              handleMemberAction(
                                user.email,
                                user.status === "suspended" ? "restore" : "suspend",
                              )
                            }
                            title={user.status === "suspended" ? "Restore" : "Suspend temporarily"}
                            className="rounded-xl border border-white/10 px-2.5 py-1.5 text-xs text-ivory-dim hover:border-gold/40 hover:text-gold"
                          >
                            {user.status === "suspended" ? (
                              <span className="inline-flex items-center gap-1">
                                <UserCheck className="size-3.5" /> Restore
                              </span>
                            ) : (
                              "Suspend"
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMemberAction(user.email, "remove_forever")}
                            title="Remove permanently from community forever"
                            className="inline-flex items-center gap-1 rounded-xl border border-rose-400/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                          >
                            <Ban className="size-3.5" /> Remove Forever
                          </button>
                          <Link
                            href={`/admin/messages?to=${encodeURIComponent(user.email)}`}
                            className="flex size-8 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-gold hover:bg-gold/20"
                            title="Send private message"
                          >
                            <Mail className="size-3.5" />
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </GlassCard>
        </div>

        {/* Permanent Blocklist */}
        <GlassCard id="blocklist" className="border-rose-400/20 p-6">
          <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
            <Ban className="size-5 text-rose-400" /> Permanently Removed Blocklist (Forever)
          </h2>
          <p className="mt-1 text-xs text-ivory-dim">
            Emails on this list are permanently barred from rejoining the community, registering, or signing in.
          </p>
          {permanentBans.length === 0 ? (
            <p className="mt-4 text-sm text-ivory-dim">No accounts have been permanently removed.</p>
          ) : (
            <div className="mt-4 grid gap-2 md:grid-cols-2">
              {permanentBans.map((ban) => (
                <div
                  key={ban.id}
                  className="rounded-xl border border-rose-400/20 bg-rose-500/5 px-4 py-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-rose-200">{ban.email}</span>
                    <span className="text-ivory-dim">
                      {new Date(ban.removedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="mt-1 text-ivory-dim">
                    {ban.reason} · Removed by {ban.removedBy}
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Website URL & Emergency Traffic Move */}
        {settings && (
          <GlassCard className="border-gold/25 p-6">
            <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
              <Link2 className="size-5 text-gold" /> Website URL &amp; Emergency Move
            </h2>
            <p className="mt-1 text-xs text-ivory-dim">
              Change the website URL that the Copy button shares. If traffic is too high, take down this website and send all visitors to a new URL.
            </p>

            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs">
              <span className="text-ivory-dim">Current website URL: </span>
              <span className="text-gold">
                {settings.publicWebsiteUrl || "Not set (uses the address in your browser)"}
              </span>
            </div>

            {settings.movedToUrl ? (
              <div className="mt-4 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-5">
                <div className="text-sm font-semibold text-rose-200 flex items-center gap-2">
                  <Power className="size-4" /> This website is taken down
                </div>
                <p className="mt-2 text-xs text-rose-100/80">
                  Visitors now see a move notice with a button to the new URL:
                </p>
                <a
                  href={settings.movedToUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 break-all text-xs font-medium text-gold hover:underline"
                >
                  {settings.movedToUrl} <ExternalLink className="size-3.5 shrink-0" />
                </a>
                <div className="mt-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={moving}
                    onClick={handleReopenWebsite}
                  >
                    {moving ? "Reopening..." : "Reopen Website on This URL"}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleStartMove} className="mt-4 flex flex-col gap-3">
                <FormField label="New Website URL" htmlFor="move-url">
                  <Input
                    id="move-url"
                    placeholder="https://your-new-website-url.com"
                    value={moveUrl}
                    onChange={(e) => setMoveUrl(e.target.value)}
                  />
                </FormField>
                {moveError && (
                  <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                    {moveError}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit" variant="outline" disabled={moving}>
                    <Power className="size-4" />
                    {moving ? "Moving website..." : "Take Down Website & Move to New URL"}
                  </Button>
                  <span className="text-[11px] text-ivory-dim">
                    Visitors on the old URL will see a notice and a link to the new URL.
                  </span>
                </div>
              </form>
            )}
            {settings.movedToUrl && moveError && (
              <div className="mt-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                {moveError}
              </div>
            )}
          </GlassCard>
        )}

        {/* Full Website Controls & Geo-Blocking Tester */}
        <div className="grid gap-8 lg:grid-cols-2">
          {settings && (
            <GlassCard className="p-6">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <Settings className="size-5 text-gold" /> Website Content &amp; Access Controls
              </h2>
              <form onSubmit={handleSaveSettings} className="mt-5 flex flex-col gap-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-ivory">
                    <input
                      type="checkbox"
                      checked={settings.announcementEnabled}
                      onChange={(e) =>
                        setSettings({ ...settings, announcementEnabled: e.target.checked })
                      }
                      className="accent-gold"
                    />
                    Announcement Bar
                  </label>
                  <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-ivory">
                    <input
                      type="checkbox"
                      checked={settings.communityOpen}
                      onChange={(e) =>
                        setSettings({ ...settings, communityOpen: e.target.checked })
                      }
                      className="accent-gold"
                    />
                    Public Community Open
                  </label>
                  <label className="flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-500/5 p-3 text-xs text-ivory">
                    <input
                      type="checkbox"
                      checked={settings.maintenanceMode}
                      onChange={(e) =>
                        setSettings({ ...settings, maintenanceMode: e.target.checked })
                      }
                      className="accent-gold"
                    />
                    Maintenance Lockdown
                  </label>
                </div>

                <FormField label="Top Announcement Banner" htmlFor="set-ann">
                  <Input
                    id="set-ann"
                    value={settings.announcementText}
                    onChange={(e) =>
                      setSettings({ ...settings, announcementText: e.target.value })
                    }
                  />
                </FormField>
                <FormField label="Homepage Hero Badge" htmlFor="set-badge">
                  <Input
                    id="set-badge"
                    value={settings.heroBadge}
                    onChange={(e) => setSettings({ ...settings, heroBadge: e.target.value })}
                  />
                </FormField>
                <FormField label="Homepage Hero Title" htmlFor="set-title">
                  <Input
                    id="set-title"
                    value={settings.heroTitle}
                    onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                  />
                </FormField>
                <FormField label="Homepage Hero Subtitle" htmlFor="set-sub">
                  <Textarea
                    id="set-sub"
                    value={settings.heroSubtitle}
                    onChange={(e) =>
                      setSettings({ ...settings, heroSubtitle: e.target.value })
                    }
                  />
                </FormField>
                <FormField label="Website URL (used by the Copy Website URL button)" htmlFor="set-url">
                  <Input
                    id="set-url"
                    placeholder="https://your-website-url.com"
                    value={settings.publicWebsiteUrl}
                    onChange={(e) =>
                      setSettings({ ...settings, publicWebsiteUrl: e.target.value })
                    }
                  />
                </FormField>
                <Button type="submit" disabled={savingSettings}>
                  {settingsSaved ? (
                    <>
                      <Check className="size-4" /> Website Settings Saved
                    </>
                  ) : savingSettings ? (
                    "Saving..."
                  ) : (
                    "Save Website Controls"
                  )}
                </Button>
              </form>
            </GlassCard>
          )}

          <GlassCard className="p-6">
            <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
              <ShieldCheck className="size-5 text-emerald-light" /> Worldwide Geo-Blocking (Excl. Africa)
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ivory-dim">
              Edge middleware and API guards actively block all 54 African countries (including Egypt, Nigeria, South Africa, Kenya, Zimbabwe, Ghana, Morocco, etc.) with HTTP 451 while keeping the platform open to the rest of the world.
            </p>

            <div className="mt-5 flex items-end gap-3">
              <FormField label="Test Country ISO Code (e.g. NG, KE, EG, US, GB, CH)" htmlFor="geo-test" className="flex-1">
                <Input
                  id="geo-test"
                  value={testCountry}
                  onChange={(e) => setTestCountry(e.target.value.toUpperCase())}
                  maxLength={2}
                />
              </FormField>
              <Button type="button" variant="outline" onClick={handleGeoTest}>
                Check Region
              </Button>
            </div>

            {geoResult && (
              <div
                className={`mt-4 rounded-xl border p-4 text-xs ${
                  geoResult.blocked
                    ? "border-rose-400/30 bg-rose-500/10 text-rose-200"
                    : "border-emerald/30 bg-emerald/10 text-emerald-light"
                }`}
              >
                <div className="font-semibold">
                  {geoResult.country} ({geoResult.countryName}) —{" "}
                  {geoResult.blocked ? "BLOCKED (African Country)" : "ALLOWED (International)"}
                </div>
                <div className="mt-1 opacity-80">
                  Enforced across {geoResult.blockedCountriesCount} African country/territory codes.
                </div>
              </div>
            )}

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-gold">
                Blocked African Attempts by Country
              </h3>
              {!overview || Object.keys(overview.blockedByCountry).length === 0 ? (
                <p className="mt-2 text-xs text-ivory-dim">
                  No African access attempts blocked yet.
                </p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {Object.entries(overview.blockedByCountry).map(([code, count]) => (
                    <Badge key={code} variant="neutral">
                      {code}: {count}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
