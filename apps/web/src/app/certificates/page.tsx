import type { Metadata } from "next";
import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Certifications } from "@/components/sections/certifications";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Assay and authenticity certificates backing every Bold Minerals asset.",
};

const certs = [
  { ref: "AU-2026-0041", asset: "London Good Delivery Bar", authority: "LBMA", issued: "2026" },
  { ref: "GIA-2451182", asset: "Investment Diamond 2.01ct", authority: "GIA", issued: "2026" },
  { ref: "GRS-2026-118", asset: "Pigeon's Blood Ruby", authority: "GRS", issued: "2025" },
  { ref: "GUB-88214", asset: "Colombian Emerald", authority: "Gübelin", issued: "2025" },
];

export default function CertificatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Certificates"
        breadcrumbs={[{ label: "Certificates" }]}
        title={
          <>
            Authenticity you can <span className="text-gold-gradient">verify</span>
          </>
        }
        description="Every asset is accompanied by independent assay and gemological certificates from the world's leading laboratories."
      />

      <section className="container-luxe py-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {certs.map((c, i) => (
            <Reveal key={c.ref} index={i}>
              <div className="flex items-center justify-between gap-4 rounded-3xl glass p-6 shadow-luxe transition-colors hover:border-gold/40">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                    <Award className="size-6 text-gold" />
                  </span>
                  <div>
                    <div className="font-medium text-ivory">{c.asset}</div>
                    <div className="text-xs text-ivory-dim">
                      Ref {c.ref} · {c.authority} · {c.issued}
                    </div>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-xs text-emerald-light">
                  <BadgeCheck className="size-4" /> Verified
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 rounded-3xl glass-gold p-8 text-center">
            <p className="text-sm text-ivory-dim">
              Verify a certificate reference against the issuing authority&apos;s
              public registry.
            </p>
            <a
              href="https://www.gia.edu/report-check-landing"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-gold hover:underline"
            >
              Open verification portal <ExternalLink className="size-4" />
            </a>
          </div>
        </Reveal>
      </section>

      <Certifications />
      <CTA />
    </>
  );
}
