"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import TiltCard from "@/components/ui/TiltCard";
import { StaggerGrid, staggerItem, FadeUp } from "@/components/ui/RevealText";
import { TRILEMMA_DEFS, ATTACKS } from "@/data/content";
import RadarChart from "@/components/ui/RadarChart";
import AttackDiagram from "@/components/ui/AttackDiagram";
import TrilemmaPillarDiagram from "@/components/ui/TrilemmaPillarDiagram";
import SectionBackground from "@/components/ui/SectionBackground";
import {
  Zap,
  ShieldAlert,
  Users,
  Triangle,
  Fingerprint,
  EyeOff,
  Clock,
  Coins,
  Sword,
} from "lucide-react";

const attackIcons = [Triangle, Fingerprint, EyeOff, Clock, Coins, Sword];

export default function TrilemmaBento() {
  return (
    <section id="trilemma" className="section-pad relative">
      <SectionBackground variant="orbit" />
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Block 03 · The Blockchain Trilemma"
          title="Pick two, and negotiate the third"
          lede="Every consensus algorithm is judged on three pillars. Improving one tends to strain the other two — this tension is called the Blockchain Trilemma."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <FadeUp className="lg:col-span-2">
            <GlassCard className="flex h-full items-center justify-center p-8">
              <RadarChart scalability={6} security={6} decentralization={6} />
            </GlassCard>
          </FadeUp>
          <StaggerGrid className="grid gap-5 lg:col-span-3" stagger={0.1}>
            {TRILEMMA_DEFS.map((d, i) => {
              const Icon = [Zap, ShieldAlert, Users][i];
              return (
                <motion.div key={d.title} variants={staggerItem}>
                  <GlassCard className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-ink-900/[0.04] p-2.5">
                        <Icon className="h-4 w-4 text-accent-soft" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h4 className="font-display text-[16px] text-ink-900">{d.title}</h4>
                        <p className="mt-1.5 text-[13.5px] leading-[1.65] text-ink-400">{d.body}</p>
                        <TrilemmaPillarDiagram title={d.title} />
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </StaggerGrid>
        </div>

        <FadeUp delay={0.1}>
          <GlassCard className="mt-6 p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-soft">
              Key points
            </span>
            <ul className="mt-3 grid gap-2.5 text-[13.5px] leading-[1.65] text-ink-500 sm:grid-cols-3">
              <li>Bitcoin-style Proof of Work maximises security and decentralisation but sacrifices scalability (≈10 min blocks).</li>
              <li>Delegated models (DPoS) maximise scalability by shrinking the validator set — but that concentrates power, hurting decentralisation.</li>
              <li>Layer 2 networks exist specifically to route around this trilemma: they inherit Layer 1&apos;s security while processing transactions off-chain for speed.</li>
            </ul>
          </GlassCard>
        </FadeUp>

        {/* Attack vectors bento */}
        <div id="attacks" className="mt-24 scroll-mt-32">
          <SectionHeading
            tag="Block 04 · Security attacks"
            title="What consensus is actually defending against"
            lede={`"Security" in the trilemma isn't abstract — it means resisting a specific list of known attack patterns. Every algorithm is a different answer to the same question: how expensive can we make each of these?`}
          />

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {ATTACKS.map((atk, i) => {
              const Icon = attackIcons[i];
              return (
                <motion.div key={atk.name} variants={staggerItem} className="group">
                  <TiltCard intensity={6}>
                    <GlassCard className="h-full p-6 transition-shadow duration-500 group-hover:shadow-glow">
                      <div className="flex items-center gap-2.5 text-accent-soft">
                        <Icon size={17} strokeWidth={1.6} />
                        <h4 className="font-display text-[15px] text-ink-900">{atk.name}</h4>
                      </div>
                      <p className="mt-3 text-[13px] leading-[1.65] text-ink-400">{atk.body}</p>
                      <AttackDiagram name={atk.name} />
                      <p className="mt-3 border-t border-dashed border-ink-900/10 pt-3 text-[12px] leading-[1.6] text-teal-soft">
                        Mitigation: {atk.mitigation}
                      </p>
                    </GlassCard>
                  </TiltCard>
                </motion.div>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
