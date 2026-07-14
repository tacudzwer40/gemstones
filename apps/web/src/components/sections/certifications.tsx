import { ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section className="container-luxe py-24">
      <SectionHeading
        eyebrow="Certifications & Compliance"
        title={
          <>
            Security you can <span className="text-gold-gradient">verify</span>
          </>
        }
        description="Every asset is backed by independent certification and internationally recognised compliance standards."
      />
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} index={i}>
            <div className="flex h-full flex-col gap-4 rounded-3xl gold-hairline p-8 shadow-luxe">
              <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                <ShieldCheck className="size-6 text-gold" />
              </span>
              <h3 className="font-serif text-lg font-semibold text-ivory">
                {cert.title}
              </h3>
              <p className="text-sm leading-relaxed text-ivory-dim">{cert.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
