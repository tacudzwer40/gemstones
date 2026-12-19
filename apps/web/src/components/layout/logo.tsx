import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full glass-gold">
        <span className="font-serif text-base font-bold leading-none tracking-tight text-gold-gradient">
          BM
        </span>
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
