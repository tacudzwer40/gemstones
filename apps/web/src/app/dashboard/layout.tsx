"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Gem,
  MessageSquare,
  Bell,
  Users,
  FileText,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import type { PublicUser } from "@/lib/types";

const nav = [
  { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { title: "Gemstone Catalog", href: "/products?category=gemstones", icon: Gem },
  { title: "Community & Updates", href: "/community", icon: Users },
  { title: "Private Messages", href: "/dashboard#messages", icon: MessageSquare },
  { title: "Official Updates", href: "/dashboard#updates", icon: Bell },
  { title: "Request Allocation", href: "/investment/request", icon: FileText },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authorized, setAuthorized] = useState<boolean | null>(null);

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
        setAuthorized(true);
      })
      .catch(() => {
        window.location.href = "/login";
      });
  }, []);

  if (authorized === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian text-gold text-lg">
        Validating secure session...
      </div>
    );
  }

  return (
    <div className="container-luxe grid gap-8 pt-24 pb-24 lg:grid-cols-[260px_1fr]">
      <aside className="hidden h-fit flex-col gap-2 rounded-3xl glass p-4 lg:flex lg:sticky lg:top-24">
        <div className="px-3 py-2">
          <Logo />
        </div>
        <nav className="mt-4 flex flex-col gap-1">
          {nav.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ivory-dim transition-colors hover:bg-white/5 hover:text-gold"
            >
              <item.icon className="size-4" />
              {item.title}
            </Link>
          ))}
        </nav>
      </aside>
      <div>{children}</div>
    </div>
  );
}
