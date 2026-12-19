"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Share2,
  Pin,
  Users,
  Bell,
  Search,
  CheckCircle2,
  Send,
  Sparkles,
  Plus,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormField, Input, Textarea } from "@/components/ui/field";
import { isAfricanCountryInput } from "@/lib/geo";
import type { CommunityPost, PostTopic, PublicUser } from "@/lib/types";

type FeedTab = "all" | "updates" | "discussions";

export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [activeMembersCount, setActiveMembersCount] = useState(0);
  const [communityOpen, setCommunityOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState<PublicUser | null>(null);
  const [loading, setLoading] = useState(true);

  const [tab, setTab] = useState<FeedTab>("all");
  const [search, setSearch] = useState("");
  const [openCommentsFor, setOpenCommentsFor] = useState<string | null>(null);
  const [commentText, setCommentText] = useState<Record<string, string>>({});
  const [shareCopiedId, setShareCopiedId] = useState<string | null>(null);

  // Quick join form state
  const [joinName, setJoinName] = useState("");
  const [joinEmail, setJoinEmail] = useState("");
  const [joinCountry, setJoinCountry] = useState("");
  const [joinPassword, setJoinPassword] = useState("");
  const [joinError, setJoinError] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);

  // Create post state
  const [postTitle, setPostTitle] = useState("");
  const [postTopic, setPostTopic] = useState<PostTopic>("Gemstones");
  const [postContent, setPostContent] = useState("");
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);

  const loadCommunity = async () => {
    const res = await fetch("/api/community");
    if (res.status === 403) {
      window.location.href = "/banned";
      return;
    }
    if (res.ok) {
      const data = (await res.json()) as {
        posts: CommunityPost[];
        activeMembersCount: number;
        communityOpen: boolean;
        currentUser: PublicUser | null;
      };
      setPosts(data.posts);
      setActiveMembersCount(data.activeMembersCount);
      setCommunityOpen(data.communityOpen);
      setCurrentUser(data.currentUser);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCommunity();
  }, []);

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      if (tab === "updates" && !p.isOfficialUpdate) return false;
      if (tab === "discussions" && p.isOfficialUpdate) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        p.content.toLowerCase().includes(q) ||
        (p.title || "").toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        p.topic.toLowerCase().includes(q)
      );
    });
  }, [posts, tab, search]);

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError(null);

    if (!currentUser && isAfricanCountryInput(joinCountry)) {
      setJoinError("Community membership is unavailable in African countries.");
      return;
    }

    setJoining(true);
    const res = await fetch("/api/community/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: currentUser
        ? JSON.stringify({})
        : JSON.stringify({
            name: joinName,
            email: joinEmail,
            country: joinCountry,
            password: joinPassword,
          }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      banned?: boolean;
      code?: string;
    };
    setJoining(false);

    if (res.status === 403 && data.banned) {
      window.location.href = "/banned";
      return;
    }
    if (res.status === 451 || data.code === "GEO_RESTRICTED") {
      window.location.href = "/restricted";
      return;
    }
    if (!res.ok) {
      setJoinError(data.error || "Unable to join community.");
      return;
    }

    setJoinName("");
    setJoinEmail("");
    setJoinCountry("");
    setJoinPassword("");
    await loadCommunity();
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setPostError(null);
    setPosting(true);

    const res = await fetch("/api/community/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: postTitle,
        topic: postTopic,
        content: postContent,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      banned?: boolean;
    };
    setPosting(false);

    if (res.status === 403 && data.banned) {
      window.location.href = "/banned";
      return;
    }
    if (!res.ok) {
      setPostError(data.error || "Unable to publish post.");
      return;
    }

    setPostTitle("");
    setPostContent("");
    await loadCommunity();
  };

  const handleLike = async (postId: string) => {
    const res = await fetch(`/api/community/posts/${postId}/like`, { method: "POST" });
    if (res.status === 403) {
      window.location.href = "/banned";
      return;
    }
    if (res.ok) {
      const data = (await res.json()) as { likesCount: number };
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, likesCount: data.likesCount } : p)),
      );
    }
  };

  const handleComment = async (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const content = (commentText[postId] || "").trim();
    if (!content) return;

    const res = await fetch(`/api/community/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    if (res.status === 403) {
      window.location.href = "/banned";
      return;
    }
    if (res.ok) {
      setCommentText((prev) => ({ ...prev, [postId]: "" }));
      await loadCommunity();
    }
  };

  const handleShare = (postId: string) => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/community#${postId}`).catch(() => {});
    }
    setShareCopiedId(postId);
    setTimeout(() => setShareCopiedId(null), 2000);
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "community_share",
        path: "/community",
        label: `Shared community post ${postId}`,
      }),
    }).catch(() => {});
  };

  const isActiveMember =
    Boolean(currentUser?.communityMember || currentUser?.role === "admin");

  return (
    <>
      <PageHero
        eyebrow="Investor Community & Updates"
        breadcrumbs={[{ label: "Community" }]}
        title={
          <>
            Stone releases &amp; <span className="text-gold-gradient">investor updates</span>
          </>
        }
        description="Join our international gemstone community to receive official stone drops, vault audit updates, and connect directly with fellow collectors and investors."
      />

      <section className="container-luxe py-8">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* Left column: Feed */}
          <div className="flex flex-col gap-5">
            {/* Filter & Search Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl glass p-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: "all", label: "All Feed" },
                    { key: "updates", label: "Official Updates" },
                    { key: "discussions", label: "Discussions" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTab(item.key)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      tab === item.key
                        ? "bg-gold text-obsidian"
                        : "bg-white/5 text-ivory-dim hover:text-ivory"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-56">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-ivory-dim" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search updates…"
                  className="w-full rounded-full border border-white/10 bg-white/5 py-1.5 pl-9 pr-3 text-xs text-ivory outline-none focus:border-gold"
                />
              </div>
            </div>

            {/* Member Create Post Box */}
            {isActiveMember && (
              <GlassCard className="p-6">
                <h2 className="font-serif text-lg font-semibold text-ivory flex items-center gap-2">
                  <Plus className="size-4 text-gold" /> Share an Investor Insight or Question
                </h2>
                <form onSubmit={handleCreatePost} className="mt-4 flex flex-col gap-3">
                  {postError && (
                    <p className="text-xs text-rose-400">{postError}</p>
                  )}
                  <div className="grid gap-3 sm:grid-cols-[1fr_160px]">
                    <Input
                      placeholder="Headline (optional)"
                      value={postTitle}
                      onChange={(e) => setPostTitle(e.target.value)}
                    />
                    <select
                      value={postTopic}
                      onChange={(e) => setPostTopic(e.target.value as PostTopic)}
                      className="h-12 rounded-xl border border-white/10 bg-obsidian-700/60 px-3 text-sm text-ivory outline-none focus:border-gold"
                    >
                      <option value="Gemstones">Gemstones</option>
                      <option value="Market">Market</option>
                      <option value="Strategy">Strategy</option>
                      <option value="Gold">Gold</option>
                    </select>
                  </div>
                  <Textarea
                    placeholder="Share thoughts on emerald allocations, ruby provenance, or investment strategy..."
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    required
                  />
                  <div className="flex justify-end">
                    <Button type="submit" size="sm" disabled={posting || !postContent.trim()}>
                      <Send className="size-3.5" />
                      {posting ? "Publishing..." : "Publish Post"}
                    </Button>
                  </div>
                </form>
              </GlassCard>
            )}

            {/* Posts */}
            {loading ? (
              <GlassCard className="p-10 text-center text-sm text-ivory-dim">
                Loading community feed...
              </GlassCard>
            ) : filteredPosts.length === 0 ? (
              <GlassCard className="p-10 text-center text-sm text-ivory-dim">
                No updates or discussions match your filter yet.
              </GlassCard>
            ) : (
              filteredPosts.map((post) => (
                <GlassCard key={post.id} id={post.id} className={post.isOfficialUpdate ? "border-gold/30" : ""}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-gold/30 to-emerald/10 font-semibold text-gold">
                        {post.authorInitials}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 text-sm font-medium text-ivory">
                          {post.authorName}
                          {post.isOfficialUpdate && (
                            <Badge variant="gold">
                              <Sparkles className="size-3" /> Official Update
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-ivory-dim">
                          {new Date(post.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {post.pinned && (
                        <Badge variant="gold">
                          <Pin className="size-3" /> Pinned
                        </Badge>
                      )}
                      <Badge variant="neutral">{post.topic}</Badge>
                    </div>
                  </div>

                  {post.title && (
                    <h3 className="mt-4 font-serif text-lg font-semibold text-ivory">
                      {post.title}
                    </h3>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-ivory/90 whitespace-pre-wrap">
                    {post.content}
                  </p>

                  <div className="mt-5 flex items-center gap-6 border-t border-white/10 pt-4 text-xs text-ivory-dim">
                    <button
                      type="button"
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      <Heart className="size-4" /> {post.likesCount}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenCommentsFor((cur) => (cur === post.id ? null : post.id))
                      }
                      className="flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      <MessageCircle className="size-4" /> {post.comments.length} Replies
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShare(post.id)}
                      className="flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      <Share2 className="size-4" />{" "}
                      {shareCopiedId === post.id ? "Link copied" : "Share"}
                    </button>
                  </div>

                  {/* Comments Drawer */}
                  {openCommentsFor === post.id && (
                    <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
                      {post.comments.length === 0 ? (
                        <p className="text-xs text-ivory-dim">No replies yet.</p>
                      ) : (
                        post.comments.map((cmt) => (
                          <div
                            key={cmt.id}
                            className="rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-ivory">{cmt.authorName}</span>
                              <span className="text-ivory-dim">
                                {new Date(cmt.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-ivory/85">{cmt.content}</p>
                          </div>
                        ))
                      )}

                      {isActiveMember ? (
                        <form
                          onSubmit={(e) => handleComment(post.id, e)}
                          className="flex gap-2"
                        >
                          <Input
                            placeholder="Write a reply..."
                            value={commentText[post.id] || ""}
                            onChange={(e) =>
                              setCommentText((prev) => ({
                                ...prev,
                                [post.id]: e.target.value,
                              }))
                            }
                            className="h-10 text-xs"
                          />
                          <Button type="submit" size="sm">
                            Reply
                          </Button>
                        </form>
                      ) : (
                        <p className="text-xs text-gold">
                          Join the community on the right to reply to updates.
                        </p>
                      )}
                    </div>
                  )}
                </GlassCard>
              ))
            )}
          </div>

          {/* Right column: Join Community & Stats */}
          <div className="flex flex-col gap-6">
            <GlassCard className="border-gold/25 p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                  <Users className="size-6 text-gold" />
                </span>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-ivory">
                    Bold Minerals Community
                  </h2>
                  <p className="text-xs text-emerald-light">
                    {activeMembersCount} active international members
                  </p>
                </div>
              </div>

              {isActiveMember ? (
                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-emerald/25 bg-emerald/10 p-4 text-xs text-ivory">
                  <div className="flex items-center gap-2 font-semibold text-emerald-light">
                    <CheckCircle2 className="size-4" /> Active Community Member
                  </div>
                  <p className="text-ivory-dim">
                    Signed in as <span className="text-ivory">{currentUser?.name}</span> ({currentUser?.country}). You receive all official updates and can post or comment.
                  </p>
                  <Button asChild size="sm" variant="outline">
                    <Link href={currentUser?.role === "admin" ? "/admin/community" : "/dashboard"}>
                      {currentUser?.role === "admin" ? "Moderate in Admin" : "Open Investor Dashboard"}
                    </Link>
                  </Button>
                </div>
              ) : currentUser ? (
                <div className="mt-5 flex flex-col gap-3">
                  <p className="text-sm text-ivory-dim">
                    Signed in as <span className="text-ivory">{currentUser.email}</span>. Activate your community membership to post and receive stone updates.
                  </p>
                  {joinError && <p className="text-xs text-rose-400">{joinError}</p>}
                  <Button onClick={handleJoinSubmit} disabled={joining}>
                    {joining ? "Joining..." : "Join Community for Updates"}
                  </Button>
                </div>
              ) : !communityOpen ? (
                <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-ivory-dim">
                  Public community registration is currently paused by the administrator. Existing members may still sign in.
                  <div className="mt-3">
                    <Button asChild size="sm" variant="outline" className="w-full">
                      <Link href="/login">Member Sign In</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleJoinSubmit} className="mt-5 flex flex-col gap-3">
                  <p className="text-xs leading-relaxed text-ivory-dim">
                    Join to receive official gemstone acquisition updates, grading reports, and investor discussions.
                  </p>
                  {joinError && (
                    <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                      {joinError}
                    </div>
                  )}
                  <FormField label="Full Name" htmlFor="join-name">
                    <Input
                      id="join-name"
                      placeholder="Alex Mercer"
                      value={joinName}
                      onChange={(e) => setJoinName(e.target.value)}
                      required
                    />
                  </FormField>
                  <FormField label="Email Address" htmlFor="join-email">
                    <Input
                      id="join-email"
                      type="email"
                      placeholder="alex@fund.com"
                      value={joinEmail}
                      onChange={(e) => setJoinEmail(e.target.value)}
                      required
                    />
                  </FormField>
                  <FormField label="Country (Excl. Africa)" htmlFor="join-country">
                    <Input
                      id="join-country"
                      placeholder="United Kingdom"
                      value={joinCountry}
                      onChange={(e) => setJoinCountry(e.target.value)}
                      required
                    />
                  </FormField>
                  <FormField label="Password (8+ chars)" htmlFor="join-password">
                    <Input
                      id="join-password"
                      type="password"
                      placeholder="••••••••"
                      value={joinPassword}
                      onChange={(e) => setJoinPassword(e.target.value)}
                      minLength={8}
                      required
                    />
                  </FormField>
                  <Button type="submit" variant="emerald" disabled={joining} className="mt-1 w-full">
                    {joining ? "Joining Community..." : "Join Community & Receive Updates"}
                  </Button>
                  <p className="text-center text-xs text-ivory-dim">
                    Already a member?{" "}
                    <Link href="/login" className="text-gold hover:underline">
                      Sign in
                    </Link>
                  </p>
                </form>
              )}
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="font-serif text-lg font-semibold text-ivory flex items-center gap-2">
                <Bell className="size-4 text-gold" /> What Members Receive
              </h3>
              <ul className="mt-4 flex flex-col gap-3 text-xs text-ivory-dim">
                <li className="rounded-xl bg-white/5 p-3">
                  Early alerts when new certified emeralds, rubies, sapphires, or diamonds are listed.
                </li>
                <li className="rounded-xl bg-white/5 p-3">
                  Direct investor Q&amp;A and quarterly gemstone valuation notes.
                </li>
                <li className="rounded-xl bg-white/5 p-3">
                  Private advisory messaging inside your member dashboard.
                </li>
              </ul>
            </GlassCard>
          </div>
        </div>
      </section>
    </>
  );
}
