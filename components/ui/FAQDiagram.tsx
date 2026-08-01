"use client";

import { motion } from "framer-motion";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 260 100" className="w-full max-w-[280px]" role="img" aria-label="FAQ concept diagram">
      {children}
    </svg>
  );
}

/* 0: Sybil vote flood - one entity spins up many voters */
function SybilVoteDiagram() {
  return (
    <Frame>
      <circle cx={40} cy={50} r={13} fill="rgba(168,55,31,0.15)" stroke="#a8371f" strokeWidth={1.5} />
      <text x={40} y={54} textAnchor="middle" fontSize={9} fill="#c65a3f">1</text>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 110 + (i % 3) * 45;
        const y = 25 + Math.floor(i / 3) * 45;
        return (
          <g key={i}>
            <motion.line x1={53} y1={50} x2={x} y2={y} stroke="#a8371f" strokeWidth={1}
              animate={{ opacity: [0.15, 0.6, 0.15] }} transition={{ duration: 1.4, delay: i * 0.12, repeat: Infinity }} />
            <circle cx={x} cy={y} r={9} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={1} strokeDasharray="2 2" />
          </g>
        );
      })}
      <text x={130} y={94} textAnchor="middle" fontSize={8} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        free identities → tie voting power to a scarce cost instead
      </text>
    </Frame>
  );
}

/* 1: PoW external cost vs PoS internal cost */
function CostComparisonDiagram() {
  return (
    <Frame>
      <rect x={20} y={20} width={100} height={50} rx={10} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={1.4} />
      <text x={70} y={40} textAnchor="middle" fontSize={9} fill="#c65a3f" fontFamily="var(--font-fraunces)">PoW</text>
      <text x={70} y={54} textAnchor="middle" fontSize={7.5} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">external cost</text>
      <text x={70} y={64} textAnchor="middle" fontSize={7} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">hardware · energy</text>
      <rect x={140} y={20} width={100} height={50} rx={10} fill="rgba(31,77,61,0.08)" stroke="#1f4d3d" strokeWidth={1.4} />
      <text x={190} y={40} textAnchor="middle" fontSize={9} fill="#3f7a63" fontFamily="var(--font-fraunces)">PoS</text>
      <text x={190} y={54} textAnchor="middle" fontSize={7.5} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">internal cost</text>
      <motion.text x={190} y={64} textAnchor="middle" fontSize={7} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace"
        animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>
        own stake slashed
      </motion.text>
    </Frame>
  );
}

/* 2: L2-to-L2 must route through L1 or a bridge */
function L2BridgeDiagram() {
  return (
    <Frame>
      <rect x={10} y={20} width={70} height={36} rx={9} fill="rgba(31,77,61,0.08)" stroke="#1f4d3d" strokeWidth={1.3} />
      <text x={45} y={42} textAnchor="middle" fontSize={8.5} fill="#3f7a63" fontFamily="var(--font-jetbrains), monospace">Arbitrum</text>
      <rect x={180} y={20} width={70} height={36} rx={9} fill="rgba(122,82,48,0.08)" stroke="#7a5230" strokeWidth={1.3} />
      <text x={215} y={42} textAnchor="middle" fontSize={8.5} fill="#8a6a48" fontFamily="var(--font-jetbrains), monospace">Optimism</text>
      <rect x={95} y={60} width={70} height={30} rx={9} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={1.4} />
      <text x={130} y={79} textAnchor="middle" fontSize={8} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">Layer 1</text>
      <motion.line x1={45} y1={56} x2={110} y2={68} stroke="#6b6250" strokeWidth={1.3}
        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }} />
      <motion.line x1={215} y1={56} x2={150} y2={68} stroke="#6b6250" strokeWidth={1.3}
        animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
      <text x={130} y={14} textAnchor="middle" fontSize={7.5} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">no direct L2 ↔ L2 trust link</text>
    </Frame>
  );
}

/* 3: DPoS shrinks the validator set vs PoS */
function ValidatorSetSizeDiagram() {
  const posNodes = Array.from({ length: 14 });
  const dposNodes = Array.from({ length: 4 });
  return (
    <Frame>
      <text x={65} y={14} textAnchor="middle" fontSize={8} fill="#3f7a63" fontFamily="var(--font-jetbrains), monospace">PoS (open set)</text>
      {posNodes.map((_, i) => {
        const x = 15 + (i % 7) * 15;
        const y = 25 + Math.floor(i / 7) * 15;
        return <circle key={i} cx={x} cy={y} r={4} fill="rgba(31,77,61,0.2)" stroke="#1f4d3d" strokeWidth={1} />;
      })}
      <line x1={130} y1={5} x2={130} y2={95} stroke="rgba(28,26,21,0.1)" strokeWidth={1} />
      <text x={195} y={14} textAnchor="middle" fontSize={8} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">DPoS (elected)</text>
      {dposNodes.map((_, i) => (
        <circle key={i} cx={165 + i * 22} cy={40} r={8} fill="rgba(168,55,31,0.15)" stroke="#a8371f" strokeWidth={1.4} />
      ))}
      <text x={130} y={94} textAnchor="middle" fontSize={7.5} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        fewer producers = faster, more concentrated
      </text>
    </Frame>
  );
}

/* 4: Probabilistic vs absolute finality */
function FinalityDiagram() {
  return (
    <Frame>
      <text x={65} y={14} textAnchor="middle" fontSize={8} fill="#a8371f" fontFamily="var(--font-jetbrains), monospace">probabilistic (PoW)</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.circle
          key={i} cx={20 + i * 22} cy={40} r={8}
          fill="rgba(168,55,31,0.1)" stroke="#a8371f" strokeWidth={1.3}
          animate={{ opacity: [0.4, 1] }}
          transition={{ duration: 1, delay: i * 0.15 }}
        />
      ))}
      <text x={65} y={64} textAnchor="middle" fontSize={7} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">safer with each new block</text>
      <line x1={130} y1={5} x2={130} y2={95} stroke="rgba(28,26,21,0.1)" strokeWidth={1} />
      <text x={195} y={14} textAnchor="middle" fontSize={8} fill="#1f4d3d" fontFamily="var(--font-jetbrains), monospace">absolute (BFT)</text>
      <circle cx={195} cy={40} r={11} fill="rgba(31,77,61,0.15)" stroke="#1f4d3d" strokeWidth={1.6} />
      <text x={195} y={44} textAnchor="middle" fontSize={12} fill="#1f4d3d">✓</text>
      <text x={195} y={64} textAnchor="middle" fontSize={7} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">final the instant it commits</text>
    </Frame>
  );
}

/* 5: Rollup inherits L1 security, sidechain does not */
function SecurityInheritanceDiagram() {
  return (
    <Frame>
      <rect x={95} y={60} width={70} height={28} rx={8} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={1.3} />
      <text x={130} y={78} textAnchor="middle" fontSize={8} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">Layer 1</text>
      <rect x={20} y={12} width={80} height={32} rx={9} fill="rgba(31,77,61,0.08)" stroke="#1f4d3d" strokeWidth={1.3} />
      <text x={60} y={32} textAnchor="middle" fontSize={8} fill="#3f7a63" fontFamily="var(--font-jetbrains), monospace">Rollup ✓ inherits</text>
      <motion.line x1={60} y1={44} x2={110} y2={60} stroke="#1f4d3d" strokeWidth={1.6}
        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }} />
      <rect x={160} y={12} width={90} height={32} rx={9} fill="rgba(28,26,21,0.03)" stroke="rgba(28,26,21,0.2)" strokeWidth={1.3} strokeDasharray="3 3" />
      <text x={205} y={32} textAnchor="middle" fontSize={8} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">Sidechain ✗ own set</text>
    </Frame>
  );
}

const MAP: Record<number, React.ComponentType> = {
  0: SybilVoteDiagram,
  1: CostComparisonDiagram,
  2: L2BridgeDiagram,
  3: ValidatorSetSizeDiagram,
  4: FinalityDiagram,
  5: SecurityInheritanceDiagram,
};

export default function FAQDiagram({ index }: { index: number }) {
  const Cmp = MAP[index];
  if (!Cmp) return null;
  return (
    <div className="mt-4 flex items-center justify-center rounded-xl border border-ink-900/10 bg-ink-900/[0.02] py-3">
      <Cmp />
    </div>
  );
}
