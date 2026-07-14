import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function CommunityPreview() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,_rgba(16,185,129,0.10),_transparent_55%)]" />
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Community"
          title={
            <>
              Join a global network of <span className="text-gold-gradient">investors</span>
            </>
          }
          description="Connect with fellow investors and collectors, share insights, and engage directly with our advisory team."
        />

        <Reveal index={0}>
          <div className="mt-16 rounded-4xl glass p-10 shadow-luxe">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                <Users className="size-6 text-gold" />
              </span>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-ivory">A welcoming community for everyone</h3>
                <p className="mt-1 text-sm text-ivory-dim">This is a space for anyone interested in precious assets, from investors to collectors.</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" variant="emerald">
                <Link href="/community">Explore the community <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
