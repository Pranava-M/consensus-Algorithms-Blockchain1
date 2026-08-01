"use client";

import { CharReveal, FadeUp } from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowRight } from "lucide-react";
import SectionBackground from "@/components/ui/SectionBackground";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-28">
      <SectionBackground variant="orbit" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mesh-1 opacity-70" />
      <div className="container-px relative mx-auto max-w-[900px] text-center">
        <FadeUp>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-ink-900/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-teal-soft">
            Final block
          </span>
        </FadeUp>
        <h2 className="font-display text-[clamp(28px,5vw,52px)] font-medium leading-[1.1] tracking-tight text-ink-900">
          <CharReveal text="Ready to see how your" className="text-gradient" />
          <br />
          <CharReveal text="favourite chain agrees?" delay={0.25} className="text-gradient" />
        </h2>
        <FadeUp delay={0.5}>
          <p className="mx-auto mt-6 max-w-lg text-[15.5px] leading-[1.7] text-ink-500">
            Jump back into the interactive explorer, pick an algorithm, and trace the exact
            trade-off it made — scalability, security, or decentralisation.
          </p>
        </FadeUp>
        <FadeUp delay={0.6}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              onClick={() => document.querySelector("#explorer")?.scrollIntoView({ behavior: "smooth" })}
            >
              Open the explorer <ArrowRight size={15} />
            </MagneticButton>
            <MagneticButton
              variant="outline"
              onClick={() => document.querySelector("#faq")?.scrollIntoView({ behavior: "smooth" })}
            >
              Read the FAQ
            </MagneticButton>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
