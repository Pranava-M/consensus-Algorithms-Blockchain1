"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { FadeUp } from "@/components/ui/RevealText";
import { ALGOS, ORDER } from "@/data/algorithms";
import { cn } from "@/lib/utils";
import SectionBackground from "@/components/ui/SectionBackground";

export default function Compare() {
  const [active, setActive] = useState("pow");

  const tpsMax = Math.log10(Math.max(...ORDER.map((k) => ALGOS[k].tpsApprox)) + 1);
  const btMax = Math.max(...ORDER.map((k) => ALGOS[k].blockTimeSec));

  return (
    <section id="compare" className="section-pad relative">
      <SectionBackground variant="network" />
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Block 06 · Head-to-head comparison"
          title="TPS and block time, side by side"
          lede="Approximate figures for the typical/base-layer configuration of each algorithm's flagship chain. Click a name to highlight it. Bars are scaled logarithmically for TPS since PoW and DPoS-class throughput differ by three orders of magnitude."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FadeUp>
            <GlassCard className="p-7">
              <h3 className="mb-6 font-display text-[15px] text-ink-900">
                Throughput (TPS, approx. peak)
              </h3>
              <div className="space-y-4">
                {ORDER.map((k) => {
                  const alg = ALGOS[k];
                  const pct = Math.max(4, (Math.log10(alg.tpsApprox + 1) / tpsMax) * 100);
                  return (
                    <BarRow
                      key={k}
                      label={alg.short}
                      value={alg.metrics.tps.split(" ")[0]}
                      pct={pct}
                      active={active === k}
                      onClick={() => setActive(k)}
                      color="from-accent to-accent-soft"
                    />
                  );
                })}
              </div>
            </GlassCard>
          </FadeUp>

          <FadeUp delay={0.1}>
            <GlassCard className="p-7">
              <h3 className="mb-6 font-display text-[15px] text-ink-900">
                Block time (seconds, approx.)
              </h3>
              <div className="space-y-4">
                {ORDER.map((k) => {
                  const alg = ALGOS[k];
                  const pct = Math.max(4, (alg.blockTimeSec / btMax) * 100);
                  const val = alg.blockTimeSec >= 60 ? `${(alg.blockTimeSec / 60).toFixed(1)} min` : `${alg.blockTimeSec} s`;
                  return (
                    <BarRow
                      key={k}
                      label={alg.short}
                      value={val}
                      pct={pct}
                      active={active === k}
                      onClick={() => setActive(k)}
                      color="from-teal to-teal-soft"
                    />
                  );
                })}
              </div>
            </GlassCard>
          </FadeUp>
        </div>

        <FadeUp delay={0.15}>
          <GlassCard className="mt-6 p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-soft">
              Reading the chart
            </span>
            <ul className="mt-3 grid gap-2.5 text-[13.5px] leading-[1.65] text-ink-500 sm:grid-cols-3">
              <li>Shorter block time isn&apos;t automatically higher TPS — it also depends on block size/gas limit (e.g. PBFT-style chains finalise fast but often cap block size for message-overhead reasons).</li>
              <li>DPoS and PoA cluster at the high-throughput end precisely because they shrink the validator set — the trilemma cost shows up in the decentralisation score, not here.</li>
              <li>Numbers shown are base-layer, pre-Layer-2 figures — rollups and sidechains push effective throughput far higher without changing the underlying algorithm.</li>
            </ul>
          </GlassCard>
        </FadeUp>
      </div>
    </section>
  );
}

function BarRow({
  label,
  value,
  pct,
  active,
  onClick,
  color,
}: {
  label: string;
  value: string;
  pct: number;
  active: boolean;
  onClick: () => void;
  color: string;
}) {
  return (
    <div className="grid grid-cols-[100px_1fr_74px] items-center gap-3 sm:grid-cols-[130px_1fr_86px]">
      <button
        data-cursor-hover
        onClick={onClick}
        className={cn(
          "truncate text-left font-mono text-[12px] transition-colors",
          active ? "font-bold text-accent-soft" : "text-ink-500 hover:text-ink-700"
        )}
      >
        {label}
      </button>
      <div className="h-3 overflow-hidden rounded-full bg-ink-900/[0.05]">
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r", color)}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <span className="text-right font-mono text-[11px] text-ink-400">{value}</span>
    </div>
  );
}
