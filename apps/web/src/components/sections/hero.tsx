"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { GoldParticles } from "@/components/effects/gold-particles";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { stats } from "@/lib/data";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-28">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.14),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(16,185,129,0.10),_transparent_50%)]" />
        <div className="absolute left-1/2 top-1/4 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />
      </div>
      <GoldParticles density={70} />

      <div className="container-luxe relative grid gap-16 pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge variant="gold">
              <Sparkles className="size-3.5" /> Trusted since 2009 · 
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl font-semibold leading-[1.05] text-ivory sm:text-6xl lg:text-7xl"
          >
            Investing in the Earth&apos;s{" "}
            <span className="text-gold-gradient">rarest assets</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl text-lg leading-relaxed text-ivory-dim"
          >
            {site.fullName} connects international investors with ethically sourced
            raw gold and certified diamonds from Zimbabwe — held in allocated, fully insured vaults
            with institutional-grade transparency.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button asChild size="lg">
              <Link href="/investment">
                Explore opportunities <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/products">View the collection</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex items-center gap-3 text-sm text-ivory-dim"
          >
            <ShieldCheck className="size-5 text-emerald-light" />
            Allocated &amp; insured · Ethically sourced from Zimbabwe · OECD compliant
          </motion.div>
        </div>

        <div className="relative w-full">
          {/* Static minerals video placed beneath the statistics cards, covering the full stats area */}
          <div aria-hidden className="absolute -inset-16 z-0 hidden lg:block opacity-40 pointer-events-none">
            <video
              src="/minerals.webm"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden
              className="w-full h-full object-cover scale-[1.80]"
              />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="relative z-10 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`glass rounded-3xl p-6 shadow-luxe ${
                  i % 2 === 0 ? "translate-y-0" : "sm:translate-y-6"
                }`}
              >
                <div className="font-serif text-3xl font-semibold text-gold-gradient sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-ivory-dim">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
        </div>
    </section>
  );
}
