"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { StaggerGrid, staggerItem } from "@/components/ui/RevealText";
import { ALGOS } from "@/data/algorithms";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionBackground from "@/components/ui/SectionBackground";

const TIERS = [
  {
    algo: "pow",
    plan: "Maximum Trust",
    tagline: "For settlement layers that must never be rewritten",
    featured: false,
  },
  {
    algo: "pos",
    plan: "Balanced Core",
    tagline: "For general-purpose smart-contract platforms",
    featured: true,
  },
  {
    algo: "poh",
    plan: "Maximum Throughput",
    tagline: "For consumer-scale, high-frequency applications",
    featured: false,
  },
];

function scoreBar(score: number) {
  return Array.from({ length: 10 }).map((_, i) => i < score);
}

export default function Pricing() {
  return (
    <section id="pricing" className="section-pad relative">
      <SectionBackground variant="chain-flow" />
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Block 10 · Trade-off tiers"
          title="Every algorithm is a plan you're subscribing to"
          lede="There's no free tier here — every consensus design spends its budget on scalability, security, or decentralisation. Think of these three archetypes as the plans available, and what each one asks you to give up."
        />

        <StaggerGrid className="mt-14 grid gap-6 lg:grid-cols-3" stagger={0.08}>
          {TIERS.map((t) => {
            const a = ALGOS[t.algo];
            return (
              <motion.div key={t.algo} variants={staggerItem}>
                <GlassCard
                  className={cn(
                    "relative flex h-full flex-col p-8",
                    t.featured && "border-accent/40 shadow-glow"
                  )}
                >
                  {t.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-cream">
                      Most adopted
                    </span>
                  )}
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-soft">
                    {a.short}
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-ink-900">{t.plan}</h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-ink-400">{t.tagline}</p>

                  <div className="mt-6 space-y-4 border-t border-ink-900/10 pt-6">
                    {(
                      [
                        ["Scalability", a.scores.scalability],
                        ["Security", a.scores.security],
                        ["Decentralisation", a.scores.decentralization],
                      ] as const
                    ).map(([label, score]) => (
                      <div key={label}>
                        <div className="mb-1.5 flex justify-between font-mono text-[11px] text-ink-500">
                          <span>{label}</span>
                          <span>{score}/10</span>
                        </div>
                        <div className="flex gap-1">
                          {scoreBar(score).map((filled, i) => (
                            <span
                              key={i}
                              className={cn(
                                "h-1.5 flex-1 rounded-full",
                                filled ? "bg-gradient-to-r from-accent to-accent-soft" : "bg-ink-900/[0.06]"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-6 flex-1 space-y-2.5">
                    {a.advantages.slice(0, 3).map((adv, i) => (
                      <li key={i} className="flex gap-2 text-[12.5px] leading-[1.55] text-ink-500">
                        <Check size={14} className="mt-0.5 shrink-0 text-teal-soft" />
                        {adv}
                      </li>
                    ))}
                  </ul>

                  <MagneticButton
                    variant={t.featured ? "solid" : "outline"}
                    className="mt-8 w-full"
                    onClick={() => document.querySelector("#explorer")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Inspect {a.short}
                  </MagneticButton>
                </GlassCard>
              </motion.div>
            );
          })}
        </StaggerGrid>

        <p className="mx-auto mt-8 max-w-2xl text-center text-[12.5px] leading-[1.6] text-ink-400">
          &ldquo;Plans&rdquo; here are illustrative archetypes, not products — every algorithm from
          the explorer above sits somewhere on this same spectrum.
        </p>
      </div>
    </section>
  );
}
