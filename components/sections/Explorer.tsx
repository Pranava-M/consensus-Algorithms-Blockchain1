"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import RadarChart from "@/components/ui/RadarChart";
import { FadeUp } from "@/components/ui/RevealText";
import { ALGOS, ORDER } from "@/data/algorithms";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import AlgoStory from "@/components/ui/AlgoStory";
import SectionBackground from "@/components/ui/SectionBackground";

export default function Explorer() {
  const [key, setKey] = useState("pow");
  const a = ALGOS[key];

  useEffect(() => {
    function handleSelect(e: Event) {
      const detail = (e as CustomEvent<string>).detail;
      if (detail && ALGOS[detail]) setKey(detail);
    }
    window.addEventListener("select-algo", handleSelect);
    return () => window.removeEventListener("select-algo", handleSelect);
  }, []);

  return (
    <section id="explorer" className="section-pad relative">
      <SectionBackground variant="grid-scan" />
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Block 05 · Algorithm Explorer"
          title="Choose an algorithm"
          lede="Every panel below — the mechanism, the trilemma score, the real blockchains, and the smart-contract languages — updates together based on your selection."
        />

        {/* Chip selector */}
        <FadeUp delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {ORDER.map((k) => (
              <button
                key={k}
                data-cursor-hover
                onClick={() => setKey(k)}
                className={cn(
                  "relative rounded-full border px-4 py-2 font-mono text-[12px] tracking-tight transition-all duration-300",
                  key === k
                    ? "border-transparent bg-ink-900 text-cream font-semibold"
                    : "border-ink-900/10 bg-ink-900/[0.03] text-ink-500 hover:border-ink-900/25 hover:text-ink-900"
                )}
              >
                {ALGOS[k].short}
              </button>
            ))}
          </div>
        </FadeUp>

        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid gap-6 lg:grid-cols-5"
          >
            {/* Mechanism panel */}
            <GlassCard className="p-7 lg:col-span-3">
              <PanelLabel>Mechanism — how it works</PanelLabel>

              <div className="mt-4 rounded-2xl border-l-4 border-accent bg-ink-900/[0.03] p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-soft">
                  Definition
                </span>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-ink-700">{a.def}</p>
              </div>

              <div className="mt-5">
                <span className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-teal-soft">
                  Watch it happen — 5 stages, start to finish
                  <span className="h-px flex-1 bg-ink-900/10" />
                </span>
                <AlgoStory algoKey={key} />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Metric label="Block time" value={a.metrics.blockTime} />
                <Metric label="Throughput (TPS)" value={a.metrics.tps} />
              </div>

              <div className="mt-6 rounded-xl border-l-[3px] border-teal bg-ink-900/[0.03] p-4">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
                  Core formula / condition
                </span>
                <code className="block overflow-x-auto whitespace-nowrap font-mono text-[12.5px] text-teal-soft">
                  {a.formula}
                </code>
              </div>

              <div className="mt-6">
                <PanelLabel>Key points</PanelLabel>
                <ul className="mt-3 space-y-2">
                  {a.keyPoints.map((p, i) => (
                    <li key={i} className="flex gap-2.5 text-[13.5px] leading-[1.65] text-ink-500">
                      <span className="mt-1 text-accent">—</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>

            {/* Trilemma scorecard */}
            <GlassCard className="p-7 lg:col-span-2">
              <PanelLabel>Trilemma scorecard</PanelLabel>
              <div className="mt-4 flex justify-center">
                <RadarChart
                  scalability={a.scores.scalability}
                  security={a.scores.security}
                  decentralization={a.scores.decentralization}
                />
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-t border-ink-900/10 pt-4 font-mono text-[10.5px] text-ink-400">
                <span>
                  Scalability: <b className="text-ink-900">{a.scores.scalability}</b>/10
                </span>
                <span>
                  Security: <b className="text-ink-900">{a.scores.security}</b>/10
                </span>
                <span>
                  Decentralisation: <b className="text-ink-900">{a.scores.decentralization}</b>/10
                </span>
              </div>
              <p className="mt-4 text-[13px] leading-[1.65] text-ink-400">{a.triExplain}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border-l-[3px] border-teal bg-teal/[0.05] p-4">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-teal-soft">
                    Advantages
                  </span>
                  <ul className="space-y-1.5">
                    {a.advantages.map((p, i) => (
                      <li key={i} className="flex gap-1.5 text-[12.5px] leading-[1.55] text-ink-500">
                        <Check size={13} className="mt-0.5 shrink-0 text-teal-soft" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border-l-[3px] border-accent bg-accent/[0.05] p-4">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-accent-soft">
                    Disadvantages
                  </span>
                  <ul className="space-y-1.5">
                    {a.disadvantages.map((p, i) => (
                      <li key={i} className="flex gap-1.5 text-[12.5px] leading-[1.55] text-ink-500">
                        <X size={13} className="mt-0.5 shrink-0 text-accent-soft" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlassCard>

            {/* Real-world chains */}
            <GlassCard className="p-7 lg:col-span-3">
              <PanelLabel>Real-world blockchains &amp; cryptocurrencies</PanelLabel>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {a.chains.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-xl border border-ink-900/10 bg-ink-900/[0.03] p-4 transition-colors hover:border-ink-900/25"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-[14.5px] text-ink-900">{c.name}</span>
                      <span className="font-mono text-[10px] text-accent-soft">{c.ticker}</span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-[1.55] text-ink-400">{c.why}</p>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Language/layer classification */}
            <GlassCard className="p-7 lg:col-span-2">
              <PanelLabel>Smart-contract languages &amp; layer</PanelLabel>
              <p className="mt-2 text-[12.5px] text-ink-400">
                Tied to each chain&apos;s execution environment, built atop the consensus layer above.
              </p>
              <div className="mt-4 space-y-3">
                {a.chains.map((c) => (
                  <div key={c.name} className="rounded-xl border border-ink-900/10 bg-ink-900/[0.03] p-4">
                    <span className="font-display text-[13.5px] text-ink-900">{c.name}</span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Tag>{c.lang}</Tag>
                      <Tag accent={c.layer.startsWith("L1")}>{c.layer}</Tag>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function PanelLabel({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-accent-soft">
      {children}
      <span className="h-px flex-1 bg-ink-900/10" />
    </h4>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink-900/10 bg-ink-900/[0.03] p-4">
      <div className="font-mono text-[17px] text-ink-900">{value}</div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-wide text-ink-400">{label}</div>
    </div>
  );
}

function Tag({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-wide",
        accent ? "border-accent/40 text-accent-soft" : "border-teal/40 text-teal-soft"
      )}
    >
      {children}
    </span>
  );
}
