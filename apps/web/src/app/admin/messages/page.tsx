"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Check, MailOpen, Send, User } from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField, Input, Textarea } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";

interface Message {
    id: string;
    toEmail: string;
    subject: string;
    body: string;
    sentAt: string;
    read: boolean;
}

export default function AdminMessagesPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [toEmail, setToEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);
    const [selected, setSelected] = useState<Message | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem("admin_messages");
        if (stored) setMessages(JSON.parse(stored));
    }, []);

    const saveMessages = (updated: Message[]) => {
        setMessages(updated);
        localStorage.setItem("admin_messages", JSON.stringify(updated));
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!toEmail.trim() || !subject.trim() || !body.trim()) return;
        setSending(true);
        await new Promise((r) => setTimeout(r, 800));

        const newMsg: Message = {
            id: Date.now().toString(),
            toEmail: toEmail.trim().toLowerCase(),
            subject,
            body,
            sentAt: new Date().toLocaleString("en-ZW", {
                day: "2-digit", month: "short", year: "numeric",
                hour: "2-digit", minute: "2-digit",
            }),
            read: false,
        };

        const updated = [newMsg, ...messages];
        saveMessages(updated);
        setToEmail("");
        setSubject("");
        setBody("");
        setSending(false);
        setSent(true);
        setTimeout(() => setSent(false), 3500);
    };

    const markRead = (id: string) => {
        const updated = messages.map((m) => m.id === id ? { ...m, read: true } : m);
        saveMessages(updated);
    };

    const deleteMsg = (id: string) => {
        const updated = messages.filter((m) => m.id !== id);
        saveMessages(updated);
        if (selected?.id === id) setSelected(null);
    };

    return (
        <main className="min-h-screen bg-obsidian px-6 py-24 text-ivory">
            <div className="mx-auto flex max-w-6xl flex-col gap-8">

                {/* Hero */}
                <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-12">
                    <div className="flex items-center gap-2 text-gold text-sm uppercase tracking-[0.3em]">
                        <MailOpen className="size-5" /> Private Messaging
                    </div>
                    <h1 className="mt-4 text-4xl font-semibold text-ivory sm:text-5xl">
                        Send private messages to users
                    </h1>
                    <p className="mt-4 max-w-3xl text-lg text-ivory-dim">
                        Compose a confidential message to any registered user's email. The recipient address is never displayed to other users. Messages are securely logged below.
                    </p>
                    <Button asChild variant="outline" className="mt-8">
                        <Link href="/admin"><ArrowLeft className="size-4 mr-2" /> Back to admin</Link>
                    </Button>
                </section>

                <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">

                    {/* Compose */}
                    <GlassCard className="p-8">
                        <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                            <Send className="size-5 text-gold" /> Compose
                        </h2>
                        <form onSubmit={handleSend} className="mt-6 flex flex-col gap-5">
                            <FormField label="Recipient email (user's registered address)" htmlFor="to">
                                <Input
                                    id="to"
                                    type="email"
                                    placeholder="user@example.com"
                                    value={toEmail}
                                    onChange={(e) => setToEmail(e.target.value)}
                                    required
                                />
                            </FormField>
                            <FormField label="Subject" htmlFor="subject">
                                <Input
                                    id="subject"
                                    placeholder="e.g. Your investment request update"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    required
                                />
                            </FormField>
                            <FormField label="Message" htmlFor="body">
                                <Textarea
                                    id="body"
                                    placeholder="Write your private message here…"
                                    value={body}
                                    onChange={(e) => setBody(e.target.value)}
                                />
                            </FormField>
                            <div className="rounded-xl border border-gold/10 bg-gold/5 p-3 text-xs text-ivory-dim">
                                ⚠ The admin email address is never disclosed. Messages appear to originate from the Aurelia system. Recipient email is private and confidential.
                            </div>
                            <Button type="submit" size="lg" disabled={sending || !toEmail || !subject || !body}>
                                {sent ? (
                                    <><Check className="size-4 mr-1" /> Message sent</>
                                ) : sending ? "Sending…" : (
                                    <><Send className="size-4 mr-1" /> Send private message</>
                                )}
                            </Button>
                        </form>
                    </GlassCard>

                    {/* Sent Log */}
                    <div className="flex flex-col gap-4">
                        <h2 className="font-serif text-xl font-semibold text-ivory">
                            Sent log ({messages.length})
                        </h2>

                        {messages.length === 0 && (
                            <p className="text-sm text-ivory-dim glass rounded-2xl p-6">No messages sent yet.</p>
                        )}

                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`cursor-pointer rounded-2xl border p-5 transition-all duration-300 hover:border-gold/30 flex flex-col gap-2 ${selected?.id === msg.id ? "border-gold/40 bg-gold/5" : "border-white/10 bg-white/5"}`}
                                onClick={() => { setSelected(msg); markRead(msg.id); }}
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <User className="size-4 text-gold" />
                                        <span className="text-sm font-medium text-ivory">{msg.toEmail}</span>
                                        {!msg.read && <Badge variant="gold">New</Badge>}
                                    </div>
                                    <span className="text-xs text-ivory-dim shrink-0">{msg.sentAt}</span>
                                </div>
                                <div className="text-sm font-semibold text-ivory">{msg.subject}</div>
                                <p className="text-xs text-ivory-dim line-clamp-2">{msg.body}</p>

                                {selected?.id === msg.id && (
                                    <div className="mt-3 pt-3 border-t border-white/10">
                                        <p className="text-sm text-ivory leading-relaxed whitespace-pre-wrap">{msg.body}</p>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); deleteMsg(msg.id); }}
                                            className="mt-4 text-xs text-red-400 hover:text-red-300 transition-colors"
                                        >
                                            Delete this message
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
