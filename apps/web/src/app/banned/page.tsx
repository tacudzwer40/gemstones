import type { Metadata } from "next";
import Link from "next/link";
import { Ban, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Access Permanently Removed",
  description: "Your access to the Bold Minerals community and platform has been permanently removed.",
};

export default function BannedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-obsidian px-6 py-24 text-ivory">
      <div className="w-full max-w-2xl rounded-[2rem] border border-red-400/30 bg-red-500/10 p-8 text-center shadow-luxe md:p-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-500/20 text-red-300">
          <Ban className="size-8" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
          Community Access Permanently Removed
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ivory-dim">
          Your account has been permanently removed from the Bold Minerals Investor Community by an administrator. Re-registration and login access are permanently disabled for this email.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline">
            <Link href="/products">View Gemstone Showcase</Link>
          </Button>
          <Button asChild>
            <Link href="/">Return home</Link>
          </Button>
        </div>
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-ivory-dim">
          <ShieldAlert className="size-4 text-red-300" />
          Permanent community removal enforced across all sessions.
        </div>
      </div>
    </main>
  );
}
