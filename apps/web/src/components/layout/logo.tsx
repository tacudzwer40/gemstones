import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full glass-gold">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <defs>
            <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5d67b" />
              <stop offset="100%" stopColor="#a67c15" />
            </linearGradient>
          </defs>
          <path
            d="M12 2l3.5 6L22 9l-5 4.5L18.5 22 12 18l-6.5 4L7 13.5 2 9l6.5-1z"
            fill="url(#logo-gold)"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-lg font-semibold tracking-wide text-ivory">
          {site.name}
        </span>
        <span className="text-[0.6rem] uppercase tracking-[0.32em] text-gold/80">
          Gold &amp; Gemstones
        </span>
      </span>
    </Link>
  );
}
