"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ShieldCheck, Wrench } from "lucide-react";

export function MaintenanceGate({
  enabled,
  movedToUrl,
  isAdmin,
  children,
}: {
  enabled: boolean;
  movedToUrl?: string;
  isAdmin: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const bypass =
    isAdmin ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/restricted") ||
    pathname.startsWith("/banned");

  if (bypass) {
    return <>{children}</>;
  }

  if (movedToUrl) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-obsidian px-6 py-24 text-ivory">
        <div className="w-full max-w-xl rounded-[2rem] border border-gold/25 bg-obsidian-800/80 p-10 text-center shadow-luxe">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gold/15 text-gold">
            <ArrowUpRight className="size-8" />
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.35em] text-gold">
            Bold Minerals · New Address
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-ivory">
            This website has moved
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ivory-dim">
            Bold Minerals is now available on a new website URL. Open the new website with the button below.
          </p>
          <p className="mt-3 break-all text-xs text-ivory-dim">{movedToUrl}</p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href={movedToUrl}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold text-obsidian hover:bg-gold-light"
            >
              Open New Website <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="mt-6">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-xs text-ivory-dim hover:text-gold"
            >
              <ShieldCheck className="size-4" /> Administrator Sign In
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!enabled) {
    return <>{children}</>;
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-obsidian px-6 py-24 text-ivory">
      <div className="w-full max-w-xl rounded-[2rem] border border-gold/25 bg-obsidian-800/80 p-10 text-center shadow-luxe">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gold/15 text-gold">
          <Wrench className="size-8" />
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.35em] text-gold">
          Private Vault Maintenance
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ivory">
          Platform Temporarily Paused
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ivory-dim">
          Our administrators are updating the gemstone catalog and vault audit disclosures. Please check back shortly.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-xs font-medium text-gold hover:bg-gold/10"
          >
            <ShieldCheck className="size-4" /> Administrator Sign In
          </Link>
        </div>
      </div>
    </main>
  );
}
