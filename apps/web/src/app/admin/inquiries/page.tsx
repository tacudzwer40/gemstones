"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Inbox, Mail } from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { InquiryRecord, InquiryStatus } from "@/lib/types";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [filter, setFilter] = useState<"all" | InquiryStatus>("all");

  const load = async () => {
    const res = await fetch("/api/admin/inquiries");
    if (res.ok) {
      const data = (await res.json()) as { inquiries: InquiryRecord[] };
      setInquiries(data.inquiries);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: InquiryStatus) => {
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await load();
  };

  const filtered = inquiries.filter((i) => filter === "all" || i.status === filter);

  return (
    <main className="px-6 py-12 text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold">
            <Inbox className="size-4" /> Investor Leads &amp; Inquiries
          </div>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
            Investment Requests &amp; Contact Messages
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ivory-dim">
            Track every investor stone inquiry and contact submission in real time.
          </p>
        </section>

        <div className="flex flex-wrap gap-2">
          {(["all", "new", "in_review", "contacted", "archived"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize ${
                filter === s
                  ? "bg-gold text-obsidian"
                  : "border border-white/10 bg-white/5 text-ivory-dim hover:text-ivory"
              }`}
            >
              {s.replace("_", " ")}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <GlassCard className="p-8 text-center text-sm text-ivory-dim">
            No inquiries in this view yet.
          </GlassCard>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((inq) => (
              <GlassCard key={inq.id} className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-ivory">{inq.name}</span>
                      <span className="text-xs text-ivory-dim">({inq.email})</span>
                      <Badge variant={inq.kind === "investment" ? "gold" : "neutral"}>
                        {inq.kind === "investment" ? "Investment Request" : "Contact"}
                      </Badge>
                      {inq.country && <Badge variant="emerald">{inq.country}</Badge>}
                    </div>
                    <div className="mt-1 text-xs text-ivory-dim">
                      {new Date(inq.createdAt).toLocaleString()}
                      {inq.stoneName ? ` · Stone: ${inq.stoneName}` : ""}
                      {inq.amount ? ` · Amount: ${inq.amount}` : ""}
                      {inq.subject ? ` · Subject: ${inq.subject}` : ""}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={inq.status}
                      onChange={(e) => updateStatus(inq.id, e.target.value as InquiryStatus)}
                      className="rounded-xl border border-white/10 bg-obsidian-700 px-3 py-1.5 text-xs text-ivory outline-none focus:border-gold"
                    >
                      <option value="new">New</option>
                      <option value="in_review">In Review</option>
                      <option value="contacted">Contacted</option>
                      <option value="archived">Archived</option>
                    </select>
                    <Link
                      href={`/admin/messages?to=${encodeURIComponent(inq.email)}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-gold/30 bg-gold/10 px-3 py-1.5 text-xs text-gold hover:bg-gold/20"
                    >
                      <Mail className="size-3.5" /> Reply
                    </Link>
                  </div>
                </div>
                <p className="mt-4 text-sm text-ivory/90 whitespace-pre-wrap">{inq.message}</p>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
