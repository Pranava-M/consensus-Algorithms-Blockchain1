"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import TiltCard from "@/components/ui/TiltCard";
import { FadeUp, StaggerGrid, staggerItem } from "@/components/ui/RevealText";
import { L1_CHAINS, L2_CHAINS, SCALING_TECHNIQUES } from "@/data/content";
import LayerStackDiagram from "@/components/ui/LayerStackDiagram";
import ScalingDiagram from "@/components/ui/ScalingDiagram";
import { Layers as LayersIcon, ArrowUpRight } from "lucide-react";
import SectionBackground from "@/components/ui/SectionBackground";

export default function Layers() {
  return (
    <section id="layers" className="section-pad relative">
      <SectionBackground variant="data-descend" />
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Block 07 · Layers of the stack"
          title="L1, L2, and L3 — who secures whom"
          lede="Consensus doesn't have to happen only once. Layer 1 is the base settlement truth; Layer 2s inherit its security while processing transactions off-chain; Layer 3s are dedicated app-chains built on top of an L2."
        />

        <FadeUp delay={0.05}>
          <div className="mt-12">
            <LayerStackDiagram />
          </div>
        </FadeUp>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            { title: "Layer 1", desc: "The base blockchain that runs its own independent consensus algorithm and provides ultimate security/finality.", list: L1_CHAINS },
            { title: "Layer 2", desc: "Scaling networks that process transactions off the base chain, then settle a compressed summary (or proof) back to L1.", list: L2_CHAINS },
            { title: "Layer 3", desc: "Application-specific chains built on top of an L2, inheriting its proving/settlement infrastructure with full control over execution.", list: ["Arbitrum Orbit chains", "zkSync Hyperchains", "Custom app-rollups for gaming/DeFi"] },
          ].map((l, i) => (
            <FadeUp key={l.title} delay={i * 0.08}>
              <GlassCard className="h-full p-7">
                <div className="mb-4 flex items-center gap-2.5">
                  <LayersIcon size={16} className="text-accent-soft" strokeWidth={1.6} />
                  <h3 className="font-display text-[16px] text-ink-900">{l.title}</h3>
                </div>
                <p className="text-[13.5px] leading-[1.65] text-ink-400">{l.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-ink-900/10 pt-4">
                  {l.list.map((item) => (
                    <li key={item} className="font-mono text-[11.5px] text-ink-500">
                      · {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </FadeUp>
          ))}
        </div>

        {/* Scaling techniques bento */}
        <div className="mt-14">
          <FadeUp>
            <h3 className="mb-6 font-display text-lg text-ink-700">Scaling techniques in the wild</h3>
          </FadeUp>
          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {SCALING_TECHNIQUES.map((t) => (
              <motion.div key={t.name} variants={staggerItem}>
                <TiltCard intensity={5}>
                  <GlassCard className="h-full p-6">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-[14.5px] text-ink-900">{t.name}</h4>
                      <ArrowUpRight size={14} className="text-ink-300" />
                    </div>
                    <p className="mt-2.5 text-[12.5px] leading-[1.6] text-ink-400">{t.body}</p>
                    <ScalingDiagram name={t.name} />
                    <div className="mt-3 border-t border-dashed border-ink-900/10 pt-3 font-mono text-[11px] text-teal-soft">
                      {t.ex}
                    </div>
                  </GlassCard>
                </TiltCard>
              </motion.div>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
