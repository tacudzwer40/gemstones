import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.12),_transparent_60%)]" />
      <div className="container-luxe flex flex-col items-center gap-6 text-center">
        <span className="font-serif text-8xl font-semibold text-gold-gradient">404</span>
        <h1 className="font-serif text-3xl font-semibold text-ivory">
          This page could not be found
        </h1>
        <p className="max-w-md text-ivory-dim">
          The page you are looking for may have been moved or no longer exists.
        </p>
        <Button asChild size="lg">
          <Link href="/">Return home</Link>
        </Button>
      </div>
    </section>
  );
}
