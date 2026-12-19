import Link from "next/link";
import { Sparkles } from "lucide-react";

export function AnnouncementBar({
  enabled,
  text,
}: {
  enabled: boolean;
  text: string;
}) {
  if (!enabled || !text.trim()) return null;

  return (
    <div className="relative z-50 border-b border-gold/25 bg-gradient-to-r from-obsidian-800 via-gold/15 to-obsidian-800 px-4 py-2 text-center text-xs text-ivory">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2">
        <Sparkles className="size-3.5 text-gold shrink-0" />
        <span>{text}</span>
        <Link
          href="/community"
          className="font-semibold text-gold underline-offset-4 hover:underline"
        >
          Join Community Updates →
        </Link>
      </div>
    </div>
  );
}
