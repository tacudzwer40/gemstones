"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bell, Users, Pin, Trash2, Send, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormField, Input, Textarea } from "@/components/ui/field";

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

const defaultPosts: Post[] = [
  {
    author: "Marcus T.",
    initials: "MT",
    time: "2h ago",
    pinned: true,
    topic: "Market",
    content: "Central-bank gold buying hit another record this quarter. How are you rebalancing your allocations heading into H2 along Zimbabwean assets?",
    likes: 42,
    comments: 12,
  },
  {
    author: "Amelia C.",
    initials: "AC",
    time: "5h ago",
    pinned: false,
    topic: "Diamonds",
    content: "Just added a certified 4.5 carat diamond from the Mutare fields to the family-office portfolio. The provenance documentation from Aurelia is absolutely flawless.",
    likes: 28,
    comments: 7,
  },
  {
    author: "Khalid A.",
    initials: "KA",
    time: "1d ago",
    pinned: false,
    topic: "Strategy",
    content: "For long-horizon investors, how are you allocating your portfolio between Mutare bullion gold and certified diamonds?",
    likes: 19,
    comments: 15,
  },
];

export default function AdminCommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [topic, setTopic] = useState("Market");
  const [newContent, setNewContent] = useState("");
  const [newAuthor, setNewAuthor] = useState("Aurelia Advisor");

  const [announcement, setAnnouncement] = useState("");
  const [annSuccess, setAnnSuccess] = useState(false);
  const [postSuccess, setPostSuccess] = useState(false);

  useEffect(() => {
    const localPosts = localStorage.getItem("community_posts");
    if (localPosts) {
      setPosts(JSON.parse(localPosts));
    } else {
      setPosts(defaultPosts);
      localStorage.setItem("community_posts", JSON.stringify(defaultPosts));
    }
  }, []);

  const savePosts = (updatedPosts: Post[]) => {
    setPosts(updatedPosts);
    localStorage.setItem("community_posts", JSON.stringify(updatedPosts));
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const newPost: Post = {
      author: newAuthor || "Aurelia Advisor",
      initials: (newAuthor || "AA").split(" ").map(w => w.charAt(0)).join("").toUpperCase().slice(0, 2),
      time: "Just now",
      pinned: false,
      topic: topic,
      content: newContent,
      likes: 0,
      comments: 0,
    };

    const updated = [newPost, ...posts];
    savePosts(updated);

    setNewContent("");
    setPostSuccess(true);
    setTimeout(() => setPostSuccess(false), 3000);
  };

  const handlePin = (index: number) => {
    const updated = posts.map((p, i) => i === index ? { ...p, pinned: !p.pinned } : p);
    savePosts(updated);
  };

  const handleDelete = (index: number) => {
    const updated = posts.filter((_, i) => i !== index);
    savePosts(updated);
  };

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcement.trim()) return;

    // Create central post announcement
    const newPost: Post = {
      author: "Tatenda Mpofu (Co-Founder)",
      initials: "TM",
      time: "Just now",
      pinned: true,
      topic: "Announcement",
      content: announcement,
      likes: 0,
      comments: 0,
    };

    const updated = [newPost, ...posts];
    savePosts(updated);

    setAnnouncement("");
    setAnnSuccess(true);
    setTimeout(() => setAnnSuccess(false), 3000);
  };

  return (
    <main className="min-h-screen bg-obsidian px-6 py-24 text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="glass-gold rounded-[2rem] border border-gold/20 p-8 md:p-12">
          <div className="flex items-center gap-2 text-gold">
            <Users className="size-5" />
            <span className="text-sm uppercase tracking-[0.3em]">Community management</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold text-ivory sm:text-5xl">Moderation and Updates</h1>
          <p className="mt-4 max-w-3xl text-lg text-ivory-dim">
            Publish site-wide announcements, add simulated community posts, toggle pinned flags, or remove posts instantly from the public dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/admin"><ArrowLeft className="size-4 mr-2" /> Back to admin</Link>
            </Button>
            <Button asChild>
              <Link href="/community" target="_blank">View Live Community</Link>
            </Button>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Create Announcement & Posts */}
          <div className="flex flex-col gap-6">
            {/* Announcement Section */}
            <GlassCard className="p-6">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <Bell className="size-5 text-gold" /> Push Official Announcement
              </h2>
              <form onSubmit={handleSendAnnouncement} className="mt-4 flex flex-col gap-4">
                <FormField label="Announcement Message" htmlFor="ann">
                  <Textarea
                    id="ann"
                    placeholder="Write a global announcement (will show up pinned on the community page)..."
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                  />
                </FormField>
                <Button type="submit" disabled={!announcement.trim()}>
                  {annSuccess ? (
                    <>
                      <Check className="size-4 mr-1" /> Sent successfully
                    </>
                  ) : (
                    <>
                      <Send className="size-4 mr-1" /> Send to community
                    </>
                  )}
                </Button>
              </form>
            </GlassCard>

            {/* Create Simulated Post */}
            <GlassCard className="p-6">
              <h2 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                <Plus className="size-5 text-gold" /> Add Community discussion post
              </h2>
              <form onSubmit={handleAddPost} className="mt-4 flex flex-col gap-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <FormField label="Author Name" htmlFor="author">
                    <Input
                      id="author"
                      placeholder="e.g. Farai Nyoni"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                    />
                  </FormField>
                  <FormField label="Topic" htmlFor="topic">
                    <select
                      id="topic"
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-ivory outline-none focus:border-gold"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                    >
                      <option className="bg-obsidian" value="Market">Market</option>
                      <option className="bg-obsidian" value="Diamonds">Diamonds</option>
                      <option className="bg-obsidian" value="Gold">Gold</option>
                      <option className="bg-obsidian" value="Strategy">Strategy</option>
                    </select>
                  </FormField>
                </div>
                <FormField label="Post Content" htmlFor="content">
                  <Textarea
                    id="content"
                    placeholder="What would you like to discuss?"
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                  />
                </FormField>
                <Button type="submit" disabled={!newContent.trim()}>
                  {postSuccess ? (
                    <>
                      <Check className="size-4 mr-1" /> Post published
                    </>
                  ) : (
                    <>
                      Publish post
                    </>
                  )}
                </Button>
              </form>
            </GlassCard>
          </div>

          {/* Manage Posts List */}
          <GlassCard className="p-6">
            <h2 className="font-serif text-xl font-semibold text-ivory">Active community posts ({posts.length})</h2>
            <div className="mt-4 flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-1">
              {posts.map((post, index) => (
                <div key={index} className="rounded-xl border border-white/5 bg-white/5 p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-ivory">{post.author}</span>
                        <span className="text-xs text-ivory-dim">· {post.time}</span>
                      </div>
                      <div className="mt-1 flex gap-2 items-center">
                        <Badge variant="neutral">{post.topic}</Badge>
                        {post.pinned && <Badge variant="gold">Pinned</Badge>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handlePin(index)}
                        className={`p-1.5 rounded-lg border border-white/10 text-ivory-dim hover:text-gold hover:bg-white/5 ${post.pinned ? "text-gold bg-gold/10" : ""}`}
                        title={post.pinned ? "Unpin post" : "Pin post"}
                      >
                        <Pin className="size-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="p-1.5 rounded-lg border border-white/10 text-ivory-dim hover:text-red-400 hover:bg-white/5"
                        title="Delete post"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-ivory-dim line-clamp-3">{post.content}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
