import type { Metadata } from "next";
import Link from "next/link";
import { Ban, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Access denied",
  description: "Your account has been suspended from accessing Aurelia.",
};

export default function BannedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-obsidian px-6 py-24 text-ivory">
      <div className="w-full max-w-2xl rounded-[2rem] border border-red-400/30 bg-red-500/10 p-8 text-center shadow-luxe md:p-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-500/20 text-red-300">
          <Ban className="size-8" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
          Access denied
        </h1>
        <p className="mt-4 text-lg text-ivory-dim">
          Your account has been permanently suspended and access to Aurelia has been denied across the platform.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline">
            <Link href="/contact">Contact support</Link>
          </Button>
          <Button asChild>
            <Link href="/">Return home</Link>
          </Button>
        </div>
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-ivory-dim">
          <ShieldAlert className="size-4 text-red-300" />
          This action is intended for security and compliance enforcement.
        </div>
      </div>
    </main>
  );
}
