import type { Metadata } from "next";
import { Globe, ShieldAlert } from "lucide-react";
import { getCountryName } from "@/lib/geo";
import { BlockedBeacon } from "@/components/analytics/blocked-beacon";

export const metadata: Metadata = {
  title: "Access Restricted",
  description: "This platform is unavailable in African countries.",
};

export default async function RestrictedPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string; from?: string }>;
}) {
  const { country, from } = await searchParams;
  const countryLabel = country ? getCountryName(country) : null;

  return (
    <main className="flex min-h-screen items-center justify-center bg-obsidian px-6 py-24 text-ivory">
      <BlockedBeacon country={country ?? "AF"} path={from ?? "/"} />
      <div className="w-full max-w-2xl rounded-[2rem] border border-gold/25 bg-obsidian-800/80 p-8 text-center shadow-luxe md:p-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gold/15 text-gold">
          <Globe className="size-8" />
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.35em] text-gold">
          Regional Compliance Notice · HTTP 451
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
          Access Restricted in Your Region
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ivory-dim">
          Bold Minerals is available globally across international jurisdictions,{" "}
          <span className="font-medium text-ivory">except for African countries</span>.
          {countryLabel ? (
            <>
              {" "}
              Your connection was detected from{" "}
              <span className="font-semibold text-gold">{countryLabel}</span>, where
              access to this platform is currently restricted.
            </>
          ) : null}
        </p>
        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs text-ivory-dim">
          <ShieldAlert className="size-4 text-gold" />
          Automated regional access control is active on this platform.
        </div>
      </div>
    </main>
  );
}
