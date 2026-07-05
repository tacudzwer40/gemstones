import Link from "next/link";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { footerNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-white/5 bg-obsidian-800">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="container-luxe grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
        <div className="flex flex-col gap-6">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-ivory-dim">
            {site.description}
          </p>
          <div className="flex flex-col gap-2 text-sm text-ivory-dim">
            <span className="flex items-center gap-3">
              <MapPin className="size-4 text-gold" /> {site.address}
            </span>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-gold">
              <Mail className="size-4 text-gold" /> {site.email}
            </a>
            <a href={`tel:${site.phone}`} className="flex items-center gap-3 hover:text-gold">
              <Phone className="size-4 text-gold" /> {site.phone}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerNav.map((group) => (
            <div key={group.heading} className="flex flex-col gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold/90">
                {group.heading}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory-dim transition-colors hover:text-gold"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-luxe">
        <div className="glass-gold flex flex-col items-center justify-between gap-6 rounded-3xl p-8 md:flex-row">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-ivory">
              Market intelligence, delivered.
            </h3>
            <p className="mt-1 text-sm text-ivory-dim">
              Join our investor briefing for curated gold &amp; gemstone insights.
            </p>
          </div>
          <form className="flex w-full max-w-md items-center gap-2">
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="h-11 flex-1 rounded-full border border-white/10 bg-obsidian/60 px-5 text-sm text-ivory placeholder:text-ivory-dim/60 focus:border-gold/50 focus:outline-none"
            />
            <Button type="submit" size="md">
              <Send className="size-4" /> Subscribe
            </Button>
          </form>
        </div>
      </div>

      <div className="container-luxe mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 py-8 text-xs text-ivory-dim md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.fullName}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-gold">Terms</Link>
          <Link href="/licenses" className="hover:text-gold">Licenses</Link>
        </div>
      </div>
    </footer>
  );
}
