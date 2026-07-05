import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { communityHighlights } from "@/lib/data";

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

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {communityHighlights.map((group, i) => (
            <Reveal key={group.title} index={i}>
              <div className="flex h-full flex-col gap-4 rounded-3xl glass p-8 shadow-luxe">
                <span className="flex size-12 items-center justify-center rounded-2xl glass-gold">
                  <Users className="size-6 text-gold" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ivory">
                    {group.title}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-emerald-light">
                    {group.members}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-ivory-dim">
                  {group.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal index={3}>
          <div className="mt-12 flex justify-center">
            <Button asChild size="lg" variant="emerald">
              <Link href="/community">
                Explore the community <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
