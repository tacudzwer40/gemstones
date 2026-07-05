import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Aurelia advisory team.",
};

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone}` },
  { icon: MessageCircle, label: "WhatsApp", value: site.whatsapp, href: "https://wa.me/201000000000" },
  { icon: Send, label: "Telegram", value: site.telegram, href: "https://t.me/aurelia_invest" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        breadcrumbs={[{ label: "Contact" }]}
        title={
          <>
            Speak with an <span className="text-gold-gradient">advisor</span>
          </>
        }
        description="Our team is ready to answer your questions and help you get started."
      />

      <section className="container-luxe pb-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-4">
            {channels.map((c, i) => (
              <Reveal key={c.label} index={i}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-3xl glass p-6 shadow-luxe transition-colors hover:border-gold/40"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                    <c.icon className="size-6 text-gold" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-ivory-dim">
                      {c.label}
                    </div>
                    <div className="text-sm font-medium text-ivory">{c.value}</div>
                  </div>
                </a>
              </Reveal>
            ))}
            <Reveal index={4}>
              <div className="flex items-start gap-4 rounded-3xl glass p-6">
                <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                  <MapPin className="size-6 text-gold" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-ivory-dim">
                    Head Office
                  </div>
                  <div className="text-sm font-medium text-ivory">{site.address}</div>
                </div>
              </div>
            </Reveal>
            <Reveal index={5}>
              <div className="overflow-hidden rounded-3xl glass">
                <iframe
                  title="Aurelia head office location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=31.20%2C30.02%2C31.28%2C30.08&layer=mapnik"
                  className="h-56 w-full border-0 grayscale"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>

          <Reveal index={1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
