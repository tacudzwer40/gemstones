"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <section className="container-luxe py-24">
      <SectionHeading
        eyebrow="Testimonials"
        title={
          <>
            Trusted by investors <span className="text-gold-gradient">worldwide</span>
          </>
        }
      />

      <div className="relative mx-auto mt-14 max-w-3xl">
        <div className="glass rounded-4xl p-10 shadow-luxe md:p-14">
          <Quote className="size-10 text-gold/40" />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="mt-6"
            >
              <p className="font-serif text-2xl leading-relaxed text-ivory md:text-3xl">
                &ldquo;{active.quote}&rdquo;
              </p>
              <footer className="mt-8">
                <div className="text-base font-semibold text-gold">{active.name}</div>
                <div className="text-sm text-ivory-dim">
                  {active.role} · {active.location}
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex size-11 items-center justify-center rounded-full glass text-ivory transition-colors hover:text-gold"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-gold" : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex size-11 items-center justify-center rounded-full glass text-ivory transition-colors hover:text-gold"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
