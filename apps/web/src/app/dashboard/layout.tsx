"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Wallet,
  LineChart,
  MessageSquare,
  Bell,
  Settings,
  FileText,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";

const nav = [
  { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { title: "Portfolio", href: "/dashboard", icon: Wallet },
  { title: "Performance", href: "/dashboard", icon: LineChart },
  { title: "Documents", href: "/dashboard", icon: FileText },
  { title: "Messages", href: "/dashboard", icon: MessageSquare },
  { title: "Notifications", href: "/dashboard", icon: Bell },
  { title: "Settings", href: "/dashboard", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    const banned = JSON.parse(localStorage.getItem("bannedUsers") || "[]");

    if (!email) {
      window.location.href = "/login";
    } else if (banned.includes(email.toLowerCase().trim())) {
      window.location.href = "/banned";
    } else {
      setAuthorized(true);
    }
  }, []);

  if (authorized === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian text-gold text-lg">
        Validating session...
      </div>
    );
  }

  return (
    <div className="container-luxe grid gap-8 pt-32 pb-24 lg:grid-cols-[260px_1fr]">
      <aside className="hidden h-fit flex-col gap-2 rounded-3xl glass p-4 lg:flex lg:sticky lg:top-28">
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
