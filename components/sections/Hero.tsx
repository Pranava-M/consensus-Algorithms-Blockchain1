"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CharReveal, FadeUp } from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ParticleField from "@/components/ui/ParticleField";
import ScrollParallax from "@/components/ui/ScrollParallax";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20">
      {/* Ambient gradient mesh + floating dust particles */}
      <div className="pointer-events-none absolute inset-0 bg-mesh-1" />
      <ParticleField count={38} />

      {/* Oversized kinetic wordmark, drifting behind everything — an igloo.inc-style
          giant-type background layer rather than a literal label. */}
      <ScrollParallax speed={0.12} className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <span
          className="select-none whitespace-nowrap font-display font-semibold text-ink-900/[0.035]"
          style={{ fontSize: "clamp(180px, 24vw, 420px)", letterSpacing: "-0.02em" }}
        >
          LEDGER
        </span>
      </ScrollParallax>

      {/* Gradient blobs — each parallax-scrubbed at a different depth via GSAP ScrollTrigger */}
      <ScrollParallax speed={0.35} className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px]">
        <div className="h-full w-full rounded-full bg-accent/10 blur-[110px] animate-blob" />
      </ScrollParallax>
      <ScrollParallax speed={0.55} className="pointer-events-none absolute -right-24 top-1/2 h-[380px] w-[380px]">
        <div className="h-full w-full rounded-full bg-teal/15 blur-[110px] animate-blob [animation-delay:4s]" />
      </ScrollParallax>
      <ScrollParallax speed={0.2} className="pointer-events-none absolute left-1/2 bottom-0 h-[320px] w-[320px] -translate-x-1/2">
        <div className="h-full w-full rounded-full bg-teal/15 blur-[110px] animate-blob [animation-delay:8s]" />
      </ScrollParallax>

      {/* Decorative 3D chain object — parallaxes at its own depth */}
      <ScrollParallax
        speed={0.45}
        className="pointer-events-none absolute right-[-8%] top-1/2 hidden h-[600px] w-[600px] -translate-y-1/2 opacity-80 lg:block"
      >
        <HeroScene />
      </ScrollParallax>

      <div className="container-px relative mx-auto grid max-w-[1400px] gap-10">
        <div className="max-w-3xl">
          <FadeUp>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-ink-900/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-teal-soft">
              <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-teal" />
              Genesis Block — Introduction
            </div>
          </FadeUp>

          <h1 className="font-display text-[clamp(36px,6.4vw,76px)] font-medium leading-[1.03] tracking-tight text-ink-900 [perspective:1000px]">
            <CharReveal text="Consensus Algorithms" className="text-gradient" />
            <br />
            <CharReveal text="in Blockchain —" delay={0.35} className="text-gradient" />
            <br />
            <CharReveal text="a comparative explorer." delay={0.6} className="italic text-accent-soft" />
          </h1>

          <FadeUp delay={1.0}>
            <p className="mt-7 max-w-xl text-[17px] leading-[1.75] text-ink-500">
              Every blockchain is a room full of strangers who must agree on one shared truth
              without a referee. This page walks through <b className="text-ink-700 font-medium">how</b> they
              agree, <b className="text-ink-700 font-medium">what it costs</b> them, and{" "}
              <b className="text-ink-700 font-medium">which real networks</b> made each trade-off —
              select an algorithm below and every panel updates together.
            </p>
          </FadeUp>

          <FadeUp delay={1.1}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => document.querySelector("#explorer")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore algorithms <ArrowRight size={15} />
              </MagneticButton>
              <MagneticButton
                variant="outline"
                onClick={() => document.querySelector("#intro")?.scrollIntoView({ behavior: "smooth" })}
              >
                What is consensus?
              </MagneticButton>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={1.25}>
          <div className="grid max-w-2xl grid-cols-3 gap-6 border-t border-ink-900/[0.08] pt-8">
            <div>
              <div className="font-display text-2xl font-medium text-ink-900">
                <AnimatedCounter value={9} suffix="" />
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink-400">
                Algorithms compared
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-medium text-ink-900">
                <AnimatedCounter value={20} suffix="+" />
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink-400">
                Real chains mapped
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-medium text-ink-900">
                <AnimatedCounter value={6} />
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink-400">
                Attack vectors explained
              </div>
            </div>
          </div>
        </FadeUp>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={18} className="text-ink-400" />
      </motion.div>
    </section>
  );
}
