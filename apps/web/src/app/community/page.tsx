"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Share2,
  Pin,
  Users,
  Bell,
  Search,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Post {
  author: string;
  initials: string;
  time: string;
  pinned: boolean;
  topic: string;
  content: string;
  likes: number;
  comments: number;
}

const DEFAULT_POSTS: Post[] = [
  {
    author: "Marcus T.",
    initials: "MT",
    time: "2h ago",
    pinned: true,
    topic: "Market",
    content:
      "Central-bank gold buying hit another record this quarter. How are you rebalancing your allocations heading into H2 along Zimbabwean assets?",
    likes: 42,
    comments: 12,
  },
  {
    author: "Amelia C.",
    initials: "AC",
    time: "5h ago",
    pinned: false,
    topic: "Diamonds",
    content:
      "Just added a certified 4.5 carat diamond from the Mutare fields to the family-office portfolio. The provenance documentation from Aurelia is absolutely flawless.",
    likes: 28,
    comments: 7,
  },
  {
    author: "Khalid A.",
    initials: "KA",
    time: "1d ago",
    pinned: false,
    topic: "Strategy",
    content:
      "For long-horizon investors, how are you allocating your portfolio between Mutare bullion gold and certified diamonds?",
    likes: 19,
    comments: 15,
  },
];

const features = [
  { icon: Users, label: "Open to everyone" },
  { icon: MessageCircle, label: "Posts & replies" },
  { icon: Heart, label: "Likes & reactions" },
  { icon: Share2, label: "Sharing" },
  { icon: Bell, label: "Notifications" },
  { icon: Search, label: "Search & topics" },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("community_posts");
    if (stored) {
      const parsed: Post[] = JSON.parse(stored);
      // Sort pinned first
      parsed.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
      setPosts(parsed);
    } else {
      setPosts(DEFAULT_POSTS);
      localStorage.setItem("community_posts", JSON.stringify(DEFAULT_POSTS));
    }
  }, []);

  const handleLike = (index: number) => {
    if (likedPosts.includes(index)) return;
    const updated = posts.map((p, i) => i === index ? { ...p, likes: p.likes + 1 } : p);
    setPosts(updated);
    setLikedPosts([...likedPosts, index]);
    localStorage.setItem("community_posts", JSON.stringify(updated));
  };

  return (
    <>
      <PageHero
        eyebrow="Community"
        breadcrumbs={[{ label: "Community" }]}
        title={
          <>
            A place for <span className="text-gold-gradient">everyone</span>
          </>
        }
        description="Whether you're an investor, collector, or simply curious about Zimbabwean precious assets — this is your community."
      />

      <section className="container-luxe py-8">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-ivory">
                Latest discussions
              </h2>
              <Button asChild size="sm">
                <Link href="/register">Join to post</Link>
              </Button>
            </div>
            {posts.map((post, i) => (
              <Reveal key={i} index={i}>
                <GlassCard>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-gold/30 to-emerald/10 font-semibold text-gold">
                        {post.initials}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-ivory">
                          {post.author}
                        </div>
                        <div className="text-xs text-ivory-dim">{post.time}</div>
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
                  <p className="mt-4 text-sm leading-relaxed text-ivory/90">
                    {post.content}
                  </p>
                  <div className="mt-5 flex items-center gap-6 border-t border-white/10 pt-4 text-xs text-ivory-dim">
                    <button
                      onClick={() => handleLike(i)}
                      className={`flex items-center gap-1.5 transition-colors hover:text-gold ${likedPosts.includes(i) ? "text-gold" : ""}`}
                    >
                      <Heart className="size-4" /> {post.likes}
                    </button>
                    <span className="flex items-center gap-1.5">
                      <MessageCircle className="size-4" /> {post.comments}
                    </span>
                    <span className="flex items-center gap-1.5 cursor-pointer hover:text-gold transition-colors">
                      <Share2 className="size-4" /> Share
                    </span>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <Reveal>
              <GlassCard>
                <div className="flex items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                    <Users className="size-6 text-gold" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ivory">Aurelia Community</h3>
                    <p className="text-xs text-emerald-light">Open to everyone</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ivory-dim">
                  A welcoming space for anyone interested in gold, diamonds, and Zimbabwe&apos;s precious asset market — from first-time investors to seasoned collectors.
                </p>
                <Button asChild className="mt-5 w-full" size="sm">
                  <Link href="/register">Join the community</Link>
                </Button>
              </GlassCard>
            </Reveal>
            <Reveal index={1}>
              <GlassCard>
                <h3 className="font-serif text-lg font-semibold text-ivory">
                  Community features
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {features.map((f) => (
                    <div
                      key={f.label}
                      className="flex items-center gap-2 rounded-xl bg-white/5 p-3 text-xs text-ivory-dim"
                    >
                      <f.icon className="size-4 text-gold" /> {f.label}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-luxe py-16">
        <SectionHeading
          eyebrow="Get involved"
          title="Join the conversation"
          description="Create an account to post, comment, follow topics and receive notifications."
        />
        <div className="mt-10 flex justify-center">
          <Button asChild size="lg" variant="emerald">
            <Link href="/register">Create your profile</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
