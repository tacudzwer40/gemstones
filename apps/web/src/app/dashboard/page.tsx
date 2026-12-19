"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Gem,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type {
  CommunityPost,
  InquiryRecord,
  PrivateMessageRecord,
  PublicUser,
} from "@/lib/types";

interface DashboardPayload {
  user: PublicUser;
  messages: PrivateMessageRecord[];
  inquiries: InquiryRecord[];
  officialUpdates: CommunityPost[];
  communityMembersCount: number;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [joining, setJoining] = useState(false);

  const loadDashboard = async () => {
    const res = await fetch("/api/dashboard");
    if (res.status === 403) {
      window.location.href = "/banned";
      return;
    }
    if (res.status === 401) {
      window.location.href = "/login";
      return;
    }
    if (res.ok) {
      setData((await res.json()) as DashboardPayload);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleJoinCommunity = async () => {
    setJoining(true);
    const res = await fetch("/api/community/join", { method: "POST" });
    setJoining(false);
    if (res.status === 403) {
      window.location.href = "/banned";
      return;
    }
    await loadDashboard();
  };

  const markMessageRead = async (id: string) => {
    await fetch(`/api/dashboard/messages/${id}/read`, { method: "POST" });
    setData((prev) =>
      prev
        ? {
            ...prev,
            messages: prev.messages.map((m) => (m.id === id ? { ...m, read: true } : m)),
          }
        : prev,
    );
  };

  if (!data) {
    return (
      <div className="py-20 text-center text-sm text-ivory-dim">
        Loading your investor dashboard...
      </div>
    );
  }

  const unreadCount = data.messages.filter((m) => !m.read).length;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ivory">
            Welcome back, {data.user.name}
          </h1>
          <p className="mt-1 text-sm text-ivory-dim">
            {data.user.email} · {data.user.country}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/products?category=gemstones">
              <Gem className="size-4" /> Browse Stones
            </Link>
          </Button>
          <Button asChild>
            <Link href="/investment/request">
              Request Allocation <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <Users className="size-5 text-gold" />
            <Badge variant={data.user.communityMember ? "emerald" : "neutral"}>
              {data.user.communityMember ? "Member" : "Not Joined"}
            </Badge>
          </div>
          <div className="mt-4 font-serif text-2xl font-semibold text-ivory">
            {data.communityMembersCount}
          </div>
          <div className="mt-1 text-xs text-ivory-dim">Active community members</div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <Mail className="size-5 text-gold" />
            <Badge variant={unreadCount > 0 ? "gold" : "neutral"}>
              {unreadCount} unread
            </Badge>
          </div>
          <div className="mt-4 font-serif text-2xl font-semibold text-ivory">
            {data.messages.length}
          </div>
          <div className="mt-1 text-xs text-ivory-dim">Private advisor messages</div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <Bell className="size-5 text-gold" />
            <Badge variant="emerald">Live</Badge>
          </div>
          <div className="mt-4 font-serif text-2xl font-semibold text-ivory">
            {data.officialUpdates.length}
          </div>
          <div className="mt-1 text-xs text-ivory-dim">Official community updates</div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <ShieldCheck className="size-5 text-emerald-light" />
            <Badge variant="emerald">Verified</Badge>
          </div>
          <div className="mt-4 font-serif text-2xl font-semibold text-ivory">
            {data.inquiries.length}
          </div>
          <div className="mt-1 text-xs text-ivory-dim">Submitted stone inquiries</div>
        </GlassCard>
      </div>

      {/* Community Membership Banner */}
      {!data.user.communityMember ? (
        <GlassCard className="border border-gold/30 bg-gold/5 p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-xl font-semibold text-ivory">
                Join the Bold Minerals Investor Community
              </h2>
              <p className="mt-1 text-sm text-ivory-dim">
                Receive official gemstone release updates, laboratory dossier drops, and participate in investor discussions.
              </p>
            </div>
            <Button onClick={handleJoinCommunity} disabled={joining}>
              {joining ? "Joining..." : "Join Community Now"}
            </Button>
          </div>
        </GlassCard>
      ) : (
        <GlassCard className="border border-emerald/25 bg-emerald/5 p-5 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="size-5 text-emerald-light shrink-0" />
            <span className="text-sm text-ivory">
              You are an active member of the Bold Minerals Community receiving live updates.
            </span>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link href="/community">Open Community Feed</Link>
          </Button>
        </GlassCard>
      )}

      {/* Official Updates */}
      <GlassCard id="updates" className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
            <Bell className="size-5 text-gold" /> Official Community Updates
          </h2>
          <Link href="/community" className="text-xs text-gold hover:underline">
            View all in community →
          </Link>
        </div>
        {data.officialUpdates.length === 0 ? (
          <p className="text-sm text-ivory-dim">No official updates posted yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {data.officialUpdates.map((u) => (
              <div key={u.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ivory">
                    {u.title || "Official Announcement"}
                  </span>
                  <span className="text-xs text-ivory-dim">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ivory-dim">{u.content}</p>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      {/* Private Messages Inbox */}
      <GlassCard id="messages" className="p-6">
        <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2 mb-4">
          <Mail className="size-5 text-gold" /> Private Messages from Advisory
        </h2>
        {data.messages.length === 0 ? (
          <p className="text-sm text-ivory-dim">No private messages in your inbox yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {data.messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => !msg.read && markMessageRead(msg.id)}
                className={`cursor-pointer rounded-2xl border p-4 transition-colors ${
                  msg.read
                    ? "border-white/10 bg-white/5"
                    : "border-gold/40 bg-gold/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ivory">{msg.subject}</span>
                    {!msg.read && <Badge variant="gold">Unread</Badge>}
                  </div>
                  <span className="text-xs text-ivory-dim">
                    {new Date(msg.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ivory/90 whitespace-pre-wrap">{msg.body}</p>
                <p className="mt-2 text-[11px] text-ivory-dim">From: {msg.fromLabel}</p>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
