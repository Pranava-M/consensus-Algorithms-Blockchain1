"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import TiltCard from "@/components/ui/TiltCard";
import { FadeUp } from "@/components/ui/RevealText";
import { ALGOS, ORDER, MATRIX_CHAINS, MatrixChainItem } from "@/data/algorithms";
import { cn } from "@/lib/utils";
import {
  Search,
  CheckCircle2,
  XCircle,
  ArrowRightLeft,
  Layers,
  Code2,
  ShieldCheck,
  Grid,
  GitCompare,
  List,
  Sparkles,
  Info,
} from "lucide-react";
import SectionBackground from "@/components/ui/SectionBackground";

// Curated benchmark sets for the N×N Heatmap
const TOP_12_NAMES = [
  "Bitcoin",
  "Ethereum",
  "Cardano",
  "Solana",
  "Arbitrum One",
  "Litecoin",
  "Polkadot",
  "EOS",
  "BNB Smart Chain",
  "XRP Ledger",
  "Chia",
  "Lightning Network",
];

const L1_NAMES = [
  "Bitcoin",
  "Ethereum",
  "Cardano",
  "Solana",
  "Polkadot",
  "Avalanche",
  "EOS",
  "Tron",
  "BNB Smart Chain",
  "VeChain",
  "XRP Ledger",
  "Chia",
];

type MatrixViewMode = "heatmap" | "comparator" | "catalog";
type PresetFilter = "top12" | "l1" | "all";

export default function Matrix() {
  const [viewMode, setViewMode] = useState<MatrixViewMode>("heatmap");
  const [preset, setPreset] = useState<PresetFilter>("top12");

  // Heatmap chains
  const heatmapChains = useMemo(() => {
    if (preset === "top12") {
      return MATRIX_CHAINS.filter((c) => TOP_12_NAMES.includes(c.name));
    }
    if (preset === "l1") {
      return MATRIX_CHAINS.filter((c) => L1_NAMES.includes(c.name));
    }
    return MATRIX_CHAINS;
  }, [preset]);

  // Selected cell for interactive analysis modal/panel
  const [selectedPair, setSelectedPair] = useState<[MatrixChainItem, MatrixChainItem]>(
    () => [MATRIX_CHAINS[0], MATRIX_CHAINS[4]] // Default: Bitcoin vs Ethereum
  );

  // For Comparator view mode
  const [chainAIndex, setChainAIndex] = useState(0); // Bitcoin
  const [chainBIndex, setChainBIndex] = useState(4); // Ethereum

  // For Catalog search & filter
  const [query, setQuery] = useState("");
  const [filterAlgo, setFilterAlgo] = useState<string | null>(null);

  const catalogFiltered = useMemo(() => {
    return MATRIX_CHAINS.filter((c) => {
      const matchesQuery = c.name.toLowerCase().includes(query.toLowerCase());
      const matchesAlgo = filterAlgo ? c.algo === filterAlgo : true;
      return matchesQuery && matchesAlgo;
    });
  }, [query, filterAlgo]);

  // Helper to compute compatibility analysis between two chains
  function getCompatibilityInfo(a: MatrixChainItem, b: MatrixChainItem) {
    const isSameChain = a.name === b.name;
    const isCompatible = a.algo === b.algo;
    const algoA = ALGOS[a.algo]?.name || a.algo.toUpperCase();
    const algoB = ALGOS[b.algo]?.name || b.algo.toUpperCase();

    let title = "";
    let summary = "";
    let interoperabilityNote = "";

    if (isSameChain) {
      title = "Self-Identity (Same Blockchain)";
      summary = `Both represent ${a.name} (${a.ticker}). Native protocol execution occurs within the same ledger state.`;
      interoperabilityNote = "No cross-chain bridge required; native intra-chain transaction processing.";
    } else if (isCompatible) {
      title = "Compatible Consensus Protocol";
      summary = `${a.name} and ${b.name} both utilize ${algoA}. They share identical or highly aligned protocol-level agreement rules, validator staking mechanics, and finality assumptions.`;
      interoperabilityNote =
        "Direct protocol-level interoperability is much easier to achieve. Trust-minimized light client bridges can verify block headers and consensus proofs without relying on centralized multi-sig custodians.";
    } else {
      title = "Incompatible Consensus Mechanism";
      summary = `${a.name} uses ${algoA}, whereas ${b.name} relies on ${algoB}. Because their block timing, validator incentives, and finality models differ fundamentally, they cannot natively interpret each other's consensus proofs.`;
      interoperabilityNote =
        "Cross-chain interoperability requires external bridging protocols, wrapped token custodians (such as wBTC on Ethereum), or zero-knowledge relayers (such as LayerZero or Wormhole) to translate state between different consensus worlds.";
    }

    return {
      isSameChain,
      isCompatible,
      algoA,
      algoB,
      title,
      summary,
      interoperabilityNote,
    };
  }

  const activePair =
    viewMode === "comparator"
      ? [MATRIX_CHAINS[chainAIndex] || MATRIX_CHAINS[0], MATRIX_CHAINS[chainBIndex] || MATRIX_CHAINS[4]]
      : selectedPair;

  const { isSameChain, isCompatible, algoA, algoB, title, summary, interoperabilityNote } =
    getCompatibilityInfo(activePair[0], activePair[1]);

  return (
    <section id="matrix" className="section-pad relative">
      <SectionBackground variant="grid-scan" />
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Block 08 · COMPATIBILITY MATRIX & INTEROPERABILITY"
          title="Cross-Chain Consensus Compatibility Matrix"
          lede="An interactive N×N heatmap and comparator showing which pairs of blockchains share the same consensus mechanism (compatible) and which do not (incompatible), essential for understanding cross-chain interoperability at the protocol level."
        />

        {/* View Mode Switcher */}
        <FadeUp delay={0.1}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-b border-ink-900/10 pb-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2 rounded-full border border-ink-900/10 bg-ink-900/[0.03] p-1">
              <button
                onClick={() => setViewMode("heatmap")}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[12px] font-medium transition-all",
                  viewMode === "heatmap"
                    ? "bg-ink-900 text-cream shadow-sm"
                    : "text-ink-600 hover:text-ink-900"
                )}
              >
                <Grid size={14} />
                N×N Heatmap Table
              </button>
              <button
                onClick={() => setViewMode("comparator")}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[12px] font-medium transition-all",
                  viewMode === "comparator"
                    ? "bg-ink-900 text-cream shadow-sm"
                    : "text-ink-600 hover:text-ink-900"
                )}
              >
                <GitCompare size={14} />
                Pairwise Comparator
              </button>
              <button
                onClick={() => setViewMode("catalog")}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[12px] font-medium transition-all",
                  viewMode === "catalog"
                    ? "bg-ink-900 text-cream shadow-sm"
                    : "text-ink-600 hover:text-ink-900"
                )}
              >
                <List size={14} />
                Chain Catalog ({MATRIX_CHAINS.length})
              </button>
            </div>

            {viewMode === "heatmap" && (
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-400">
                  Heatmap Set:
                </span>
                <div className="flex gap-1.5">
                  {[
                    { key: "top12", label: "Top 12 Benchmark" },
                    { key: "l1", label: "L1 Major Platforms" },
                    { key: "all", label: "All 24 Chains" },
                  ].map((p) => (
                    <button
                      key={p.key}
                      onClick={() => setPreset(p.key as PresetFilter)}
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
                        preset === p.key
                          ? "border-accent bg-accent/10 font-semibold text-accent"
                          : "border-ink-900/10 text-ink-500 hover:border-ink-900/30 hover:text-ink-800"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </FadeUp>

        {/* ------------------ TAB 1: N×N HEATMAP TABLE ------------------ */}
        {viewMode === "heatmap" && (
          <FadeUp delay={0.15}>
            <div className="mt-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11.5px] text-ink-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 font-medium text-ink-800">
                    <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
                    Compatible (Same Consensus Protocol)
                  </span>
                  <span className="flex items-center gap-1.5 font-medium text-ink-800">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-600/70" />
                    Incompatible (Different Consensus)
                  </span>
                  <span className="flex items-center gap-1.5 font-medium text-ink-500">
                    <span className="h-2.5 w-2.5 rounded-full bg-ink-300" />
                    Self (Diagonal)
                  </span>
                </div>
                <div className="flex items-center gap-1 text-ink-400">
                  <Info size={13} />
                  <span>Click any cell to inspect cross-chain interoperability below</span>
                </div>
              </div>

              {/* Responsive Scrollable Heatmap Container */}
              <GlassCard className="overflow-hidden p-4">
                <div className="overflow-x-auto pb-2">
                  <table className="w-full min-w-[700px] border-collapse text-left">
                    <thead>
                      <tr>
                        <th className="sticky left-0 z-20 bg-cream/90 p-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-500 backdrop-blur">
                          Chain / Target
                        </th>
                        {heatmapChains.map((col) => (
                          <th
                            key={col.name}
                            className="p-2 text-center font-mono text-[11px] font-semibold text-ink-700"
                          >
                            <div className="flex flex-col items-center">
                              <span className="font-display text-[12px]">{col.ticker}</span>
                              <span className="text-[9.5px] font-normal text-ink-400">
                                {ALGOS[col.algo]?.short}
                              </span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink-900/[0.05]">
                      {heatmapChains.map((row, rIdx) => (
                        <tr
                          key={row.name}
                          className="transition-colors hover:bg-ink-900/[0.02]"
                        >
                          <th className="sticky left-0 z-10 flex items-center justify-between gap-2 bg-cream/95 py-2.5 pl-3 pr-4 font-normal backdrop-blur">
                            <div>
                              <div className="font-display text-[13px] font-medium text-ink-800">
                                {row.name}
                              </div>
                              <div className="font-mono text-[10px] text-ink-400">
                                {row.layer} · {ALGOS[row.algo]?.short}
                              </div>
                            </div>
                          </th>

                          {heatmapChains.map((col, cIdx) => {
                            const isSelf = row.name === col.name;
                            const compatible = row.algo === col.algo;
                            const isSelected =
                              (selectedPair[0].name === row.name && selectedPair[1].name === col.name) ||
                              (selectedPair[0].name === col.name && selectedPair[1].name === row.name);

                            return (
                              <td
                                key={col.name}
                                onClick={() => setSelectedPair([row, col])}
                                className={cn(
                                  "cursor-pointer p-1.5 text-center transition-all duration-150",
                                  isSelected
                                    ? "bg-accent/15 ring-2 ring-accent/60"
                                    : "hover:bg-ink-900/[0.05]"
                                )}
                                title={`${row.name} ↔ ${col.name}: ${
                                  isSelf
                                    ? "Self"
                                    : compatible
                                    ? "Compatible (Same Consensus)"
                                    : "Incompatible (Different Consensus)"
                                }`}
                              >
                                {isSelf ? (
                                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900/[0.06] font-mono text-[11px] text-ink-400">
                                    —
                                  </div>
                                ) : compatible ? (
                                  <motion.div
                                    whileHover={{ scale: 1.08 }}
                                    className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600/15 text-teal-700 shadow-sm border border-teal-600/30"
                                  >
                                    <CheckCircle2 size={16} />
                                  </motion.div>
                                ) : (
                                  <motion.div
                                    whileHover={{ scale: 1.08 }}
                                    className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600/10 text-amber-700/80 border border-amber-600/20"
                                  >
                                    <XCircle size={15} />
                                  </motion.div>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </div>
          </FadeUp>
        )}

        {/* ------------------ TAB 2: PAIRWISE COMPARATOR ------------------ */}
        {viewMode === "comparator" && (
          <FadeUp delay={0.15}>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <GlassCard className="p-6">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-400">
                  Chain A Selection
                </label>
                <select
                  value={chainAIndex}
                  onChange={(e) => setChainAIndex(Number(e.target.value))}
                  className="mt-2 w-full rounded-xl border border-ink-900/15 bg-ink-900/[0.04] px-4 py-3 font-display text-[16px] font-semibold text-ink-900 outline-none transition-colors focus:border-accent"
                >
                  {MATRIX_CHAINS.map((c, idx) => (
                    <option key={c.name} value={idx}>
                      {c.name} ({c.ticker}) — {ALGOS[c.algo]?.short} [{c.layer}]
                    </option>
                  ))}
                </select>
                <div className="mt-4 space-y-2 border-t border-ink-900/10 pt-4 text-[13px] text-ink-600">
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink-400">Consensus Protocol:</span>
                    <span className="font-semibold text-ink-900">{algoA}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink-400">Layer Classification:</span>
                    <span className="font-semibold text-ink-900">{activePair[0].layer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink-400">Smart Contracts:</span>
                    <span className="font-mono text-[11.5px] text-ink-800">{activePair[0].lang}</span>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-400">
                  Chain B Selection
                </label>
                <select
                  value={chainBIndex}
                  onChange={(e) => setChainBIndex(Number(e.target.value))}
                  className="mt-2 w-full rounded-xl border border-ink-900/15 bg-ink-900/[0.04] px-4 py-3 font-display text-[16px] font-semibold text-ink-900 outline-none transition-colors focus:border-accent"
                >
                  {MATRIX_CHAINS.map((c, idx) => (
                    <option key={c.name} value={idx}>
                      {c.name} ({c.ticker}) — {ALGOS[c.algo]?.short} [{c.layer}]
                    </option>
                  ))}
                </select>
                <div className="mt-4 space-y-2 border-t border-ink-900/10 pt-4 text-[13px] text-ink-600">
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink-400">Consensus Protocol:</span>
                    <span className="font-semibold text-ink-900">{algoB}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink-400">Layer Classification:</span>
                    <span className="font-semibold text-ink-900">{activePair[1].layer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink-400">Smart Contracts:</span>
                    <span className="font-mono text-[11.5px] text-ink-800">{activePair[1].lang}</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </FadeUp>
        )}

        {/* ------------------ CROSS-CHAIN INTEROPERABILITY ANALYSIS CARD ------------------ */}
        {(viewMode === "heatmap" || viewMode === "comparator") && (
          <FadeUp delay={0.2}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activePair[0].name}-${activePair[1].name}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="mt-8"
              >
                <TiltCard intensity={3}>
                  <GlassCard className="relative overflow-hidden p-6 sm:p-8">
                    {/* Header bar */}
                    <div className="flex flex-col justify-between gap-4 border-b border-ink-900/10 pb-6 md:flex-row md:items-center">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "flex h-11 w-11 items-center justify-center rounded-2xl border text-lg",
                            isSameChain
                              ? "border-ink-400/30 bg-ink-900/10 text-ink-700"
                              : isCompatible
                              ? "border-teal-600/30 bg-teal-600/15 text-teal-700"
                              : "border-amber-600/30 bg-amber-600/15 text-amber-700"
                          )}
                        >
                          {isSameChain ? "—" : isCompatible ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display text-xl text-ink-900">
                              {activePair[0].name} <span className="text-ink-400">↔</span> {activePair[1].name}
                            </h3>
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase",
                                isSameChain
                                  ? "bg-ink-900/10 text-ink-700"
                                  : isCompatible
                                  ? "bg-teal-600/15 text-teal-800"
                                  : "bg-amber-600/15 text-amber-800"
                              )}
                            >
                              {title}
                            </span>
                          </div>
                          <p className="font-mono text-[11.5px] text-ink-500">
                            {activePair[0].ticker} ({ALGOS[activePair[0].algo]?.short}) &bull;{" "}
                            {activePair[1].ticker} ({ALGOS[activePair[1].algo]?.short})
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-ink-400">
                          Interoperability Readiness
                        </span>
                        <div
                          className={cn(
                            "rounded-full px-3 py-1 font-mono text-[12px] font-bold",
                            isSameChain
                              ? "bg-ink-900 text-cream"
                              : isCompatible
                              ? "bg-teal-600 text-cream shadow-sm"
                              : "bg-amber-600 text-cream shadow-sm"
                          )}
                        >
                          {isSameChain ? "NATIVE" : isCompatible ? "HIGH (COMPATIBLE)" : "BRIDGE REQUIRED"}
                        </div>
                      </div>
                    </div>

                    {/* Detailed Analysis Content */}
                    <div className="mt-6 grid gap-6 md:grid-cols-3">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-500">
                          <ShieldCheck size={14} className="text-accent" />
                          Consensus & Finality Match
                        </div>
                        <p className="text-[13px] leading-[1.65] text-ink-700">
                          {summary}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-500">
                          <ArrowRightLeft size={14} className="text-accent" />
                          Cross-Chain Interoperability
                        </div>
                        <p className="text-[13px] leading-[1.65] text-ink-700">
                          {interoperabilityNote}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-500">
                          <Code2 size={14} className="text-accent" />
                          Smart Contract & Layer Profile
                        </div>
                        <div className="space-y-2 rounded-xl bg-ink-900/[0.04] p-3.5 font-mono text-[11.5px]">
                          <div>
                            <span className="text-ink-400">{activePair[0].name}:</span>{" "}
                            <span className="font-semibold text-ink-800">
                              {activePair[0].lang}
                            </span>{" "}
                            <span className="text-ink-500">[{activePair[0].layer}]</span>
                          </div>
                          <div className="border-t border-ink-900/10 pt-2">
                            <span className="text-ink-400">{activePair[1].name}:</span>{" "}
                            <span className="font-semibold text-ink-800">
                              {activePair[1].lang}
                            </span>{" "}
                            <span className="text-ink-500">[{activePair[1].layer}]</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Why this chain fits footer */}
                    <div className="mt-6 border-t border-ink-900/10 pt-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="text-[12.5px] text-ink-600">
                          <span className="font-mono text-[11px] font-semibold uppercase text-ink-400">
                            {activePair[0].name} Design Rationale:{" "}
                          </span>
                          {activePair[0].why}
                        </div>
                        <div className="text-[12.5px] text-ink-600">
                          <span className="font-mono text-[11px] font-semibold uppercase text-ink-400">
                            {activePair[1].name} Design Rationale:{" "}
                          </span>
                          {activePair[1].why}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </TiltCard>
              </motion.div>
            </AnimatePresence>
          </FadeUp>
        )}

        {/* ------------------ TAB 3: CHAIN CATALOG (FULL SEARCH & FILTER) ------------------ */}
        {viewMode === "catalog" && (
          <FadeUp delay={0.15}>
            <div className="mt-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full max-w-xs">
                  <Search
                    size={15}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400"
                  />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search a chain…"
                    className="w-full rounded-full border border-ink-900/10 bg-ink-900/[0.04] py-2.5 pl-10 pr-4 text-[13px] text-ink-900 placeholder:text-ink-400 outline-none transition-colors focus:border-accent/40"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setFilterAlgo(null)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                      filterAlgo === null
                        ? "border-transparent bg-ink-900 text-cream"
                        : "border-ink-900/10 text-ink-500 hover:text-ink-700"
                    )}
                  >
                    All
                  </button>
                  {ORDER.map((k) => (
                    <button
                      key={k}
                      onClick={() => setFilterAlgo(k)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase transition-colors",
                        filterAlgo === k
                          ? "border-transparent bg-ink-900 text-cream font-semibold"
                          : "border-ink-900/10 text-ink-500 hover:text-ink-700"
                      )}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>

              <GlassCard className="mt-8 overflow-hidden p-2">
                <div className="grid grid-cols-1 divide-y divide-ink-900/[0.06] sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
                  {catalogFiltered.length === 0 && (
                    <p className="col-span-full p-8 text-center text-[13.5px] text-ink-400">
                      No chain matches that search.
                    </p>
                  )}
                  {catalogFiltered.map((c, i) => (
                    <motion.div
                      key={c.name}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.02 }}
                      className="flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-ink-900/[0.04]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-[15px] text-ink-800">
                          {c.name}{" "}
                          <span className="font-mono text-[11px] font-normal text-ink-400">
                            ({c.ticker})
                          </span>
                        </span>
                        <span className="rounded-full border border-accent/30 px-2.5 py-1 font-mono text-[10px] uppercase text-accent-soft">
                          {ALGOS[c.algo]?.short}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-ink-500">
                        <span className="font-semibold text-ink-700">{c.layer}</span> &bull;{" "}
                        {c.lang}
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed text-ink-600">
                        {c.why}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </FadeUp>
        )}
      </div>
    </section>
  );
}

