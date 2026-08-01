"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import TiltCard from "@/components/ui/TiltCard";
import { StaggerGrid, staggerItem } from "@/components/ui/RevealText";
import { CASE_STUDIES } from "@/data/content";
import { Quote } from "lucide-react";
import CaseTimeline from "@/components/ui/CaseTimeline";
import SectionBackground from "@/components/ui/SectionBackground";

export default function Testimonials() {
  return (
    <section id="cases" className="section-pad relative overflow-hidden">
      <SectionBackground variant="orbit" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-teal/10 blur-[120px]" />
      <div className="container-px relative mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Block 09 · Field notes from the chain"
          title="When consensus theory met the real world"
          lede="Four moments where a chain's consensus design was tested live in production — summarised here rather than quoted verbatim, since the original write-ups belong to their authors."
        />

        <CaseTimeline />

        <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-2" stagger={0.08}>
          {CASE_STUDIES.map((cs) => (
            <motion.div key={cs.title} variants={staggerItem}>
              <TiltCard intensity={4}>
                <GlassCard className="h-full p-8">
                  <Quote size={22} className="text-accent/50" strokeWidth={1.5} />
                  <p className="mt-4 text-[15px] italic leading-[1.7] text-ink-700">
                    &ldquo;{cs.quote}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-ink-900/10 pt-4">
                    <div className="font-display text-[13.5px] text-ink-900">{cs.title}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-wide text-ink-400">
                      <span className="text-accent-soft">{cs.role}</span>
                      <span>·</span>
                      <span>{cs.tag}</span>
                    </div>
                    <p className="mt-3 text-[12.5px] leading-[1.6] text-ink-400">{cs.detail}</p>
                  </div>
                </GlassCard>
              </TiltCard>
            </motion.div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
