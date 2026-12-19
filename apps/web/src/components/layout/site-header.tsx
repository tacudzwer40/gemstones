"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { PublicUser } from "@/lib/types";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [user, setUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/session")
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          user?: PublicUser | null;
          banned?: boolean;
        };
        if (!active) return;
        if (res.status === 403 && data.banned && pathname !== "/banned") {
          window.location.href = "/banned";
          return;
        }
        setUser(data.user ?? null);
      })
      .catch(() => {
        if (active) setUser(null);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  const handleSignOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
    window.location.href = "/";
  };

  const isAdmin = user?.role === "admin";
  const dashboardLink = isAdmin ? "/admin" : "/dashboard";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-white/5 bg-obsidian/85 backdrop-blur-xl"
          : "bg-obsidian/40 backdrop-blur-md",
      )}
    >
      <div className="w-full flex flex-col sm:flex-row min-h-18 sm:h-18 items-center justify-between py-3 px-4 lg:px-8">
        {/* Compact stacked header for very small screens */}
        <div className="w-full sm:hidden flex flex-col items-center gap-2 py-2">
          <Logo />
          <div className="flex gap-2">
            {user ? (
              <>
                <Button asChild size="sm">
                  <Link href={dashboardLink}>{isAdmin ? "Admin" : "Dashboard"}</Link>
                </Button>
                <Button onClick={handleSignOut} size="sm" variant="ghost">
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="sm">
                  <Link href="/community">Join Community</Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/login">Sign in</Link>
                </Button>
              </>
            )}
          </div>
        </div>
        <div className="hidden sm:block">
          <Logo />
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <div
              key={item.title}
              className="relative"
              onMouseEnter={() => setOpenGroup(item.title)}
              onMouseLeave={() => setOpenGroup(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-ivory/80 transition-all duration-200 hover:bg-white/12 hover:text-ivory hover:shadow-[0_0_0_1px_rgba(212,175,55,0.15)]",
                  pathname === item.href &&
                    "bg-white/10 text-gold shadow-[0_0_0_1px_rgba(212,175,55,0.25)]",
                )}
              >
                {item.title}
                {item.children && <ChevronDown className="size-3.5 opacity-70" />}
              </Link>

              <AnimatePresence>
                {item.children && openGroup === item.title && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full w-72 pt-3"
                  >
                    <div className="glass rounded-2xl p-2 shadow-luxe">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-4 py-3 transition-colors hover:bg-white/5"
                        >
                          <span className="block text-sm font-medium text-ivory">
                            {child.title}
                          </span>
                          {child.description && (
                            <span className="mt-0.5 block text-xs text-ivory-dim">
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href={dashboardLink}>{isAdmin ? "Admin Portal" : "Dashboard"}</Link>
              </Button>
              <Button onClick={handleSignOut} size="sm" variant="outline">
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">Open account</Link>
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="hidden sm:flex lg:hidden size-11 items-center justify-center rounded-full glass text-ivory"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/5 bg-obsidian/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-luxe flex flex-col gap-1 py-4">
              {mainNav.map((item) => (
                <div key={item.title} className="py-1">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-base font-medium text-ivory"
                  >
                    {item.title}
                  </Link>
                  {item.children && (
                    <div className="ml-3 flex flex-col border-l border-white/10 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="py-1.5 text-sm text-ivory-dim hover:text-gold"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-3 flex gap-3">
                {user ? (
                  <>
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <Link href={dashboardLink} onClick={() => setMobileOpen(false)}>
                        {isAdmin ? "Admin Portal" : "Dashboard"}
                      </Link>
                    </Button>
                    <Button
                      onClick={() => {
                        handleSignOut();
                        setMobileOpen(false);
                      }}
                      size="sm"
                      className="flex-1"
                    >
                      Sign out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <Link href="/login" onClick={() => setMobileOpen(false)}>
                        Sign in
                      </Link>
                    </Button>
                    <Button asChild size="sm" className="flex-1">
                      <Link href="/register" onClick={() => setMobileOpen(false)}>
                        Open account
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
