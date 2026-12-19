import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Bold Minerals advisory team in Mutare, Zimbabwe.",
};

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
        description="Leave your details and our team in Mutare will be in touch. Your message is sent directly and confidentially to the Bold Minerals advisory team."
      />

      <section className="container-luxe pb-16">
        <div className="mx-auto max-w-2xl">
          <Reveal index={1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
