"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Ban, Bell, Check, Pin, Plus, Send, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormField, Input, Textarea } from "@/components/ui/field";
import type { CommunityPost, PostTopic } from "@/lib/types";

export default function AdminCommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [annTitle, setAnnTitle] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const [annSuccess, setAnnSuccess] = useState(false);

  const [postTitle, setPostTitle] = useState("");
  const [topic, setTopic] = useState<PostTopic>("Gemstones");
  const [newContent, setNewContent] = useState("");
  const [postSuccess, setPostSuccess] = useState(false);

  const loadPosts = async () => {
    const res = await fetch("/api/admin/community");
    if (res.ok) {
      const data = (await res.json()) as { posts: CommunityPost[] };
      setPosts(data.posts);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleSendAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcement.trim()) return;

    const res = await fetch("/api/admin/community", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: annTitle.trim() || "Official Investor Update",
        topic: "Official Update",
        content: announcement,
        pinned: true,
        isOfficialUpdate: true,
      }),
    });

    if (res.ok) {
      setAnnTitle("");
      setAnnouncement("");
      setAnnSuccess(true);
      setTimeout(() => setAnnSuccess(false), 3000);
      await loadPosts();
    }
  };

  const handleAddPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const res = await fetch("/api/admin/community", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: postTitle.trim() || undefined,
        topic,
        content: newContent,
        pinned: false,
        isOfficialUpdate: false,
      }),
    });

    if (res.ok) {
      setPostTitle("");
      setNewContent("");
      setPostSuccess(true);
      setTimeout(() => setPostSuccess(false), 3000);
      await loadPosts();
    }
  };

  const handlePin = async (post: CommunityPost) => {
    await fetch("/api/admin/community", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: post.id, pinned: !post.pinned }),
    });
    await loadPosts();
  };

  const handleDeletePost = async (id: string) => {
    await fetch(`/api/admin/community?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    await loadPosts();
  };

  const handleRemoveAuthorForever = async (email: string) => {
    const confirmed = window.confirm(
      `Permanently remove ${email} from the community FOREVER and remove their posts?`,
    );
    if (!confirmed) return;

    await fetch("/api/admin/members", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        action: "remove_forever",
        removePosts: true,
      }),
    });
    await loadPosts();
  };

  return (
    <main className="px-6 py-12 text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-gold">
                <Users className="size-5" />
                <span className="text-xs uppercase tracking-[0.3em]">
                  Community Management
                </span>
              </div>
              <h1 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Official Updates &amp; Moderation
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-ivory-dim">
                Publish official stone updates for community members, moderate posts, or permanently remove members forever.
              </p>
            </div>
            <div className="flex gap-3">
              <Button asChild variant="outline">
                <Link href="/admin/operations">Manage Members</Link>
              </Button>
              <Button asChild>
                <Link href="/community" target="_blank">
                  View Live Community
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            {/* Official Update Publisher */}
            <GlassCard className="p-6">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <Bell className="size-5 text-gold" /> Publish Official Community Update
              </h2>
              <form onSubmit={handleSendAnnouncement} className="mt-4 flex flex-col gap-4">
                <FormField label="Update Headline" htmlFor="ann-title">
                  <Input
                    id="ann-title"
                    placeholder="e.g. New Certified Emerald Lot Released"
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                  />
                </FormField>
                <FormField label="Update Details" htmlFor="ann">
                  <Textarea
                    id="ann"
                    placeholder="Write an official stone or investor update (appears pinned in /community and member dashboards)..."
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    required
                  />
                </FormField>
                <Button type="submit" disabled={!announcement.trim()}>
                  {annSuccess ? (
                    <>
                      <Check className="size-4" /> Official Update Published
                    </>
                  ) : (
                    <>
                      <Send className="size-4" /> Publish Official Update
                    </>
                  )}
                </Button>
              </form>
            </GlassCard>

            {/* Standard Discussion Post */}
            <GlassCard className="p-6">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <Plus className="size-5 text-gold" /> Post Discussion Note
              </h2>
              <form onSubmit={handleAddPost} className="mt-4 flex flex-col gap-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <FormField label="Title (optional)" htmlFor="post-title">
                    <Input
                      id="post-title"
                      placeholder="Market note"
                      value={postTitle}
                      onChange={(e) => setPostTitle(e.target.value)}
                    />
                  </FormField>
                  <FormField label="Topic" htmlFor="topic">
                    <select
                      id="topic"
                      className="h-12 w-full rounded-xl border border-white/10 bg-obsidian-700/60 px-4 text-sm text-ivory outline-none focus:border-gold"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as PostTopic)}
                    >
                      <option value="Gemstones">Gemstones</option>
                      <option value="Market">Market</option>
                      <option value="Strategy">Strategy</option>
                      <option value="Gold">Gold</option>
                    </select>
                  </FormField>
                </div>
                <FormField label="Content" htmlFor="content">
                  <Textarea
                    id="content"
                    placeholder="Start a community discussion..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    required
                  />
                </FormField>
                <Button type="submit" variant="outline" disabled={!newContent.trim()}>
                  {postSuccess ? (
                    <>
                      <Check className="size-4" /> Published
                    </>
                  ) : (
                    "Publish Discussion"
                  )}
                </Button>
              </form>
            </GlassCard>
          </div>

          {/* Active Posts Moderation */}
          <GlassCard className="p-6">
            <h2 className="font-serif text-xl font-semibold text-ivory">
              Active Community Feed ({posts.length})
            </h2>
            <div className="mt-4 flex flex-col gap-4 max-h-[620px] overflow-y-auto pr-1">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-ivory text-sm">
                          {post.authorName}
                        </span>
                        <span className="text-xs text-ivory-dim">
                          · {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-2 items-center">
                        <Badge variant="neutral">{post.topic}</Badge>
                        {post.isOfficialUpdate && <Badge variant="gold">Official Update</Badge>}
                        {post.pinned && <Badge variant="emerald">Pinned</Badge>}
                      </div>
                    </div>

                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handlePin(post)}
                        className={`p-1.5 rounded-lg border border-white/10 text-ivory-dim hover:text-gold ${
                          post.pinned ? "text-gold bg-gold/10 border-gold/30" : ""
                        }`}
                        title={post.pinned ? "Unpin post" : "Pin post"}
                      >
                        <Pin className="size-4" />
                      </button>
                      {post.authorRole !== "admin" && (
                        <button
                          type="button"
                          onClick={() => handleRemoveAuthorForever(post.authorEmail)}
                          className="p-1.5 rounded-lg border border-rose-400/20 text-rose-300 hover:bg-rose-500/15"
                          title="Remove author from community forever"
                        >
                          <Ban className="size-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.id)}
                        className="p-1.5 rounded-lg border border-white/10 text-ivory-dim hover:text-rose-400"
                        title="Delete post"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>

                  {post.title && (
                    <div className="text-sm font-semibold text-ivory">{post.title}</div>
                  )}
                  <p className="text-xs leading-relaxed text-ivory-dim">{post.content}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
