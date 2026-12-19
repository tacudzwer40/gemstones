"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Check,
  Copy,
  Gem,
  Inbox,
  LayoutDashboard,
  Mail,
  ShieldAlert,
  Users,
} from "lucide-react";
import type { PublicUser } from "@/lib/types";
import { cn } from "@/lib/utils";

const adminNav = [
  { label: "Command Center", href: "/admin", icon: LayoutDashboard },
  { label: "Stones & Catalog", href: "/admin/stones", icon: Gem },
  { label: "Analytics & Web Control", href: "/admin/operations", icon: BarChart3 },
  { label: "Community & Updates", href: "/admin/community", icon: Users },
  { label: "Investor Inquiries", href: "/admin/inquiries", icon: Inbox },
  { label: "Private Messages", href: "/admin/messages", icon: Mail },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [adminUser, setAdminUser] = useState<PublicUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [linkCopied, setLinkCopied] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");

  useEffect(() => {
    if (!adminUser) return;
    fetch("/api/admin/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const saved = (json as { settings?: { publicWebsiteUrl?: string } } | null)
          ?.settings?.publicWebsiteUrl;
        setWebsiteUrl(saved || window.location.origin);
      })
      .catch(() => setWebsiteUrl(window.location.origin));
  }, [adminUser, pathname]);

  const copyWebsiteUrl = async () => {
    const url = websiteUrl || window.location.origin;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const area = document.createElement("textarea");
      area.value = url;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2000);
  };

  useEffect(() => {
    fetch("/api/auth/session")
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          user?: PublicUser | null;
          banned?: boolean;
        };
        if (res.status === 403 && data.banned) {
          window.location.href = "/banned";
          return;
        }
        if (!data.user) {
          window.location.href = "/login";
          return;
        }
        if (data.user.role !== "admin") {
          window.location.href = "/dashboard";
          return;
        }
        setAdminUser(data.user);
        setChecking(false);
      })
      .catch(() => {
        window.location.href = "/login";
      });
  }, []);

  if (checking || !adminUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian text-gold text-lg gap-3">
        <ShieldAlert className="animate-pulse text-gold size-6" />
        Verifying administrator authorization...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian">
      <div className="border-b border-gold/15 bg-obsidian-800/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-gold">
            <span className="inline-block size-2 rounded-full bg-emerald-light" />
            <span className="uppercase tracking-[0.2em] font-semibold">Admin Control</span>
            <span className="text-ivory-dim">· {adminUser.email}</span>
            <button
              type="button"
              onClick={copyWebsiteUrl}
              title="Copy website URL"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-xs font-medium text-gold transition-colors hover:bg-gold hover:text-obsidian"
            >
              {linkCopied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {linkCopied ? "Website link copied" : "Copy website URL"}
            </button>
          </div>
          <nav className="flex flex-wrap items-center gap-1.5">
            {adminNav.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-gold text-obsidian"
                      : "border border-white/10 bg-white/5 text-ivory-dim hover:border-gold/30 hover:text-ivory",
                  )}
                >
                  <item.icon className="size-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      {children}
    </div>
  );
}
