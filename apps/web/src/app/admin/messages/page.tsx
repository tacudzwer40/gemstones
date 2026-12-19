"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, MailOpen, Send, User } from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField, Input, Textarea } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import type { PrivateMessageRecord } from "@/lib/types";

function MessagesContent() {
  const searchParams = useSearchParams();
  const initialTo = searchParams.get("to") || "";

  const [messages, setMessages] = useState<PrivateMessageRecord[]>([]);
  const [toEmail, setToEmail] = useState(initialTo);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [selected, setSelected] = useState<PrivateMessageRecord | null>(null);

  const loadMessages = async () => {
    const res = await fetch("/api/admin/messages");
    if (res.ok) {
      const data = (await res.json()) as { messages: PrivateMessageRecord[] };
      setMessages(data.messages);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    if (initialTo) setToEmail(initialTo);
  }, [initialTo]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!toEmail.trim() || !subject.trim() || !body.trim()) return;
    setSending(true);
    const res = await fetch("/api/admin/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toEmail, subject, body }),
    });
    setSending(false);
    if (res.ok) {
      setToEmail("");
      setSubject("");
      setBody("");
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      await loadMessages();
    }
  };

  const deleteMsg = async (id: string) => {
    await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (selected?.id === id) setSelected(null);
    await loadMessages();
  };

  return (
    <main className="px-6 py-12 text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-10">
          <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-[0.3em]">
            <MailOpen className="size-4" /> Confidential Private Messaging
          </div>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
            Send Private Messages to Investors
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ivory-dim">
            Delivered directly to the recipient&apos;s dashboard inbox without exposing private admin email addresses.
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <GlassCard className="p-8">
            <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
              <Send className="size-5 text-gold" /> Compose
            </h2>
            <form onSubmit={handleSend} className="mt-6 flex flex-col gap-5">
              <FormField label="Recipient email" htmlFor="to">
                <Input
                  id="to"
                  type="email"
                  placeholder="investor@example.com"
                  value={toEmail}
                  onChange={(e) => setToEmail(e.target.value)}
                  required
                />
              </FormField>
              <FormField label="Subject" htmlFor="subject">
                <Input
                  id="subject"
                  placeholder="e.g. Emerald Parcel Dossier & Vault Allocation"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </FormField>
              <FormField label="Message" htmlFor="body">
                <Textarea
                  id="body"
                  placeholder="Write your confidential message..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  required
                />
              </FormField>
              <Button type="submit" size="lg" disabled={sending || !toEmail || !subject || !body}>
                {sent ? (
                  <>
                    <Check className="size-4" /> Message Delivered
                  </>
                ) : sending ? (
                  "Sending…"
                ) : (
                  <>
                    <Send className="size-4" /> Send Private Message
                  </>
                )}
              </Button>
            </form>
          </GlassCard>

          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-xl font-semibold text-ivory">
              Sent Log ({messages.length})
            </h2>
            {messages.length === 0 && (
              <p className="text-sm text-ivory-dim glass rounded-2xl p-6">No messages sent yet.</p>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => setSelected(msg)}
                className={`cursor-pointer rounded-2xl border p-5 transition-all flex flex-col gap-2 ${
                  selected?.id === msg.id
                    ? "border-gold/40 bg-gold/5"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <User className="size-4 text-gold" />
                    <span className="text-sm font-medium text-ivory">{msg.toEmail}</span>
                    {!msg.read && <Badge variant="gold">Unread</Badge>}
                  </div>
                  <span className="text-xs text-ivory-dim shrink-0">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-sm font-semibold text-ivory">{msg.subject}</div>
                <p className="text-xs text-ivory-dim line-clamp-2">{msg.body}</p>

                {selected?.id === msg.id && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <p className="text-sm text-ivory leading-relaxed whitespace-pre-wrap">{msg.body}</p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteMsg(msg.id);
                      }}
                      className="mt-4 text-xs text-rose-400 hover:text-rose-300"
                    >
                      Delete message
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function AdminMessagesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-ivory-dim">Loading messages...</div>}>
      <MessagesContent />
    </Suspense>
  );
}
