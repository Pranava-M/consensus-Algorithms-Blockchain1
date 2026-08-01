"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { FadeUp, StaggerGrid, staggerItem } from "@/components/ui/RevealText";
import { motion } from "framer-motion";
import { VARIANTS } from "@/data/content";
import { ShieldCheck, Eye, Network, HeartPulse, Coins, Landmark, Smile, Wrench, Vote, EyeOff, Building2 } from "lucide-react";
import SectionBackground from "@/components/ui/SectionBackground";

const KEY_POINTS = [
  { icon: ShieldCheck, title: "Immutability", body: "Once a block is buried under enough later blocks, rewriting it would mean redoing all the work/stake after it — practically impossible, so history becomes permanent." },
  { icon: Eye, title: "Transparency", body: "Every node holds the full ledger, so anyone can independently audit every transaction ever made." },
  { icon: Network, title: "Decentralisation", body: "No single party can unilaterally approve or block a transaction — power is spread across many independent participants." },
  { icon: HeartPulse, title: "Fault tolerance", body: "The network keeps working correctly even if some nodes are offline, faulty, or actively malicious." },
];

const FLOW = [
  "User broadcasts a transaction to the network",
  "Nodes validate it against the rules (signatures, balances)",
  "A node/validator is selected to propose the next block",
  "Other nodes verify and vote / re-compute proof",
  "Block is appended; ledger copies sync across all nodes",
];

const VARIANT_ICONS: Record<string, typeof Coins> = {
  Coin: Coins,
  Altcoin: Landmark,
  Stablecoin: ShieldCheck,
  "Meme Coin": Smile,
  "Utility Token": Wrench,
  "Governance Token": Vote,
  "Privacy Coin": EyeOff,
  CBDC: Building2,
};

export default function Features() {
  return (
    <section id="intro" className="section-pad relative">
      <SectionBackground variant="network" />
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Block 01 · What is consensus?"
          title="Agreement without a referee"
          lede={
            <>
              In a normal database, one company owns the machine and its word is final. A
              blockchain has no owner — thousands of independent computers (&ldquo;nodes&rdquo;) hold
              copies of the same ledger. A <b className="text-ink-700">consensus algorithm</b> is the
              rulebook they all follow to agree on which transactions happened, in which order,
              without trusting each other or any central authority.
            </>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <FadeUp className="lg:col-span-3">
            <GlassCard className="h-full p-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-soft">
                Definition
              </span>
              <p className="mt-3 text-[15px] leading-[1.75] text-ink-500">
                <b className="text-ink-900">Consensus</b> is the process by which a distributed
                network of independent nodes, none of whom trust each other, arrives at a single,
                agreed-upon version of the ledger — and stays protected from anyone rewriting
                history or spending the same coin twice (the &ldquo;double-spend problem&rdquo;).
              </p>
            </GlassCard>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-2">
            <GlassCard className="flex h-full items-center justify-center p-8">
              <NetworkGraphic />
            </GlassCard>
          </FadeUp>
        </div>

        {/* Generic consensus flow */}
        <div className="mt-10">
          <FadeUp>
            <h3 className="mb-6 font-display text-lg text-ink-700">Generic consensus flow</h3>
          </FadeUp>
          <div className="flex flex-wrap items-stretch gap-3">
            {FLOW.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <FadeUp delay={i * 0.06} className="flex-1">
                  <div className="min-w-[160px] max-w-[210px] rounded-2xl border border-ink-900/10 bg-ink-900/[0.03] p-4 text-[13px] leading-snug text-ink-500 transition-colors hover:border-accent/40">
                    <span className="mb-1.5 block font-mono text-[10px] text-accent-soft">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </div>
                </FadeUp>
                {i < FLOW.length - 1 && (
                  <span className="hidden shrink-0 text-ink-300 sm:block">→</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Key points bento */}
        <StaggerGrid className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_POINTS.map((kp) => (
            <motion.div key={kp.title} variants={staggerItem}>
              <GlassCard className="h-full p-6">
                <kp.icon className="mb-4 h-5 w-5 text-teal-soft" strokeWidth={1.5} />
                <h4 className="font-display text-[15px] text-ink-900">{kp.title}</h4>
                <p className="mt-2 text-[13px] leading-[1.65] text-ink-400">{kp.body}</p>
              </GlassCard>
            </motion.div>
          ))}
        </StaggerGrid>

        {/* Variants table */}
        <div id="variants" className="mt-24 scroll-mt-32">
          <SectionHeading
            tag="Block 02 · Cryptocurrency variants"
            title="Not every token is trying to be money"
            lede="Consensus decides how a network agrees — but what the resulting tokens are for varies widely. Here's the working classification used across the industry."
          />
          <FadeUp delay={0.1}>
            <GlassCard className="mt-10 overflow-x-auto p-2">
              <table className="w-full min-w-[640px] border-collapse text-[13.5px]">
                <thead>
                  <tr className="text-left">
                    {["Category", "Description", "Examples"].map((h) => (
                      <th
                        key={h}
                        className="border-b border-ink-900/10 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-400"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {VARIANTS.map((v) => {
                    const Icon = VARIANT_ICONS[v.cat];
                    return (
                      <tr key={v.cat} className="border-b border-ink-900/[0.05] transition-colors hover:bg-ink-900/[0.04]">
                        <td className="px-5 py-4">
                          <span className="flex items-center gap-2.5 font-display text-[14px] text-accent-soft">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/[0.06]">
                              <Icon size={14} strokeWidth={1.6} />
                            </span>
                            {v.cat}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-ink-500">{v.desc}</td>
                        <td className="px-5 py-4 font-mono text-[12px] text-ink-400">{v.ex}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </GlassCard>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function NetworkGraphic() {
  const nodes = [
    { cx: 110, cy: 30, r: 9, stroke: "#faf7ef" },
    { cx: 45, cy: 80, r: 9, stroke: "#1f4d3d" },
    { cx: 175, cy: 80, r: 9, stroke: "#1f4d3d" },
    { cx: 110, cy: 140, r: 9, stroke: "#1f4d3d" },
    { cx: 30, cy: 140, r: 6, stroke: "#a8371f" },
    { cx: 190, cy: 140, r: 6, stroke: "#a8371f" },
  ];
  const edges = [
    [110, 30, 45, 80],
    [110, 30, 175, 80],
    [110, 30, 110, 140],
    [45, 80, 175, 80],
    [45, 80, 110, 140],
    [175, 80, 110, 140],
    [45, 80, 30, 140],
    [175, 80, 190, 140],
  ];
  return (
    <svg viewBox="0 0 220 170" className="w-full max-w-[260px]">
      <g stroke="rgba(28,26,21,0.12)" strokeWidth={1}>
        {edges.map((e, i) => (
          <line key={i} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} />
        ))}
      </g>
      <g>
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            fill="#1c1a15"
            stroke={n.stroke}
            strokeWidth={1.6}
            className="animate-pulse-slow"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </g>
      <text
        x="110"
        y="163"
        textAnchor="middle"
        fontFamily="var(--font-jetbrains), monospace"
        fontSize="8"
        fill="#6b6250"
        letterSpacing=".5"
      >
        NO CENTRAL NODE — EVERY PEER AGREES
      </text>
    </svg>
  );
}
