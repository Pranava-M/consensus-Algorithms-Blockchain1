"use client";

import { motion } from "framer-motion";

export default function LayerStackDiagram() {
  return (
    <div className="flex items-center justify-center rounded-2xl border border-ink-900/10 bg-ink-900/[0.02] p-6">
      <svg viewBox="0 0 520 220" className="w-full max-w-[520px]" role="img" aria-label="Layer 1, 2, 3 settlement diagram">
        {/* L1 base */}
        <rect x={30} y={150} width={460} height={50} rx={14} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={1.6} />
        <text x={260} y={172} textAnchor="middle" fontSize={12} fill="#c65a3f" fontFamily="var(--font-fraunces)">Layer 1 — base settlement &amp; consensus</text>
        <text x={260} y={188} textAnchor="middle" fontSize={9} fill="#c98a6b" fontFamily="var(--font-jetbrains), monospace">Bitcoin · Ethereum · Solana · Cardano…</text>

        {/* L2 rollups */}
        {[
          { x: 60, label: "Arbitrum", sub: "optimistic rollup" },
          { x: 220, label: "zkSync", sub: "ZK-rollup" },
          { x: 380, label: "Lightning", sub: "state channel" },
        ].map((r, i) => (
          <g key={i}>
            <motion.line
              x1={r.x + 40} y1={130} x2={r.x + 40} y2={150}
              stroke="#1f4d3d" strokeWidth={1.6}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.8, delay: i * 0.2, repeat: Infinity }}
            />
            <rect x={r.x} y={80} width={80} height={50} rx={12} fill="rgba(31,77,61,0.08)" stroke="#1f4d3d" strokeWidth={1.4} />
            <text x={r.x + 40} y={102} textAnchor="middle" fontSize={10.5} fill="#3f7a63" fontFamily="var(--font-fraunces)">{r.label}</text>
            <text x={r.x + 40} y={117} textAnchor="middle" fontSize={8} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">{r.sub}</text>
          </g>
        ))}

        {/* L3 app chain */}
        <motion.line
          x1={100} y1={60} x2={100} y2={80}
          stroke="#7a5230" strokeWidth={1.6}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, delay: 0.6, repeat: Infinity }}
        />
        <rect x={40} y={15} width={120} height={44} rx={12} fill="rgba(122,82,48,0.08)" stroke="#7a5230" strokeWidth={1.4} />
        <text x={100} y={34} textAnchor="middle" fontSize={10} fill="#8a6a48" fontFamily="var(--font-fraunces)">Layer 3</text>
        <text x={100} y={49} textAnchor="middle" fontSize={8} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">dedicated app-chain</text>

        <text x={490} y={30} textAnchor="end" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
          security flows down ↓
        </text>
      </svg>
    </div>
  );
}
