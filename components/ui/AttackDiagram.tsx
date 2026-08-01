"use client";

import { motion } from "framer-motion";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 200 110" className="w-full max-w-[220px]" role="img" aria-label="Attack diagram">
      {children}
    </svg>
  );
}

const good = "#1f4d3d";
const bad = "#a8371f";
const dim = "rgba(28,26,21,0.14)";

/* 51% attack: attacker controls majority hash/stake power */
function FiftyOne() {
  return (
    <Frame>
      <rect x={10} y={40} width={80} height={30} rx={8} fill="rgba(168,55,31,0.12)" stroke={bad} strokeWidth={1.5} />
      <text x={50} y={59} textAnchor="middle" fontSize={11} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">51%+</text>
      <rect x={110} y={45} width={60} height={20} rx={6} fill="rgba(28,26,21,0.04)" stroke={dim} />
      <text x={140} y={59} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">49%</text>
      <motion.line x1={90} y1={55} x2={110} y2={55} stroke={bad} strokeWidth={2}
        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }} />
      <text x={100} y={90} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">majority rewrites history</text>
    </Frame>
  );
}

/* Sybil: one entity spawns many fake nodes */
function Sybil() {
  const fakes = [0, 1, 2, 3, 4];
  return (
    <Frame>
      <circle cx={40} cy={55} r={14} fill="rgba(168,55,31,0.15)" stroke={bad} strokeWidth={1.6} />
      <text x={40} y={59} textAnchor="middle" fontSize={9} fill="#c65a3f">1</text>
      {fakes.map((i) => {
        const a = (i / fakes.length) * Math.PI - Math.PI / 2;
        const x = Number((140 + Math.cos(a) * 40).toFixed(2));
        const y = Number((55 + Math.sin(a) * 40).toFixed(2));
        return (
          <g key={i}>
            <motion.line x1={54} y1={55} x2={x} y2={y} stroke={bad} strokeWidth={1}
              animate={{ opacity: [0.15, 0.6, 0.15] }} transition={{ duration: 1.2, delay: i * 0.15, repeat: Infinity }} />
            <circle cx={x} cy={y} r={8} fill="rgba(168,55,31,0.08)" stroke={bad} strokeWidth={1} strokeDasharray="2 2" />
          </g>
        );
      })}
      <text x={100} y={98} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">fake identities, one puppeteer</text>
    </Frame>
  );
}

/* Eclipse: victim surrounded only by attacker peers */
function Eclipse() {
  return (
    <Frame>
      <circle cx={100} cy={50} r={13} fill={good + "22"} stroke={good} strokeWidth={1.5} />
      <text x={100} y={54} textAnchor="middle" fontSize={9} fill="#3f7a63">V</text>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        const x = Number((100 + Math.cos(a) * 42).toFixed(2));
        const y = Number((50 + Math.sin(a) * 32).toFixed(2));
        return (
          <g key={i}>
            <motion.line x1={100} y1={50} x2={x} y2={y} stroke={bad} strokeWidth={1}
              animate={{ opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 1.5, delay: i * 0.1, repeat: Infinity }} />
            <circle cx={x} cy={y} r={7} fill="rgba(168,55,31,0.12)" stroke={bad} strokeWidth={1.2} />
          </g>
        );
      })}
      <text x={100} y={98} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">every peer connection is fake</text>
    </Frame>
  );
}

/* Long-range: attacker rebuilds alt-chain from old cheap keys */
function LongRange() {
  return (
    <Frame>
      <line x1={20} y1={45} x2={180} y2={45} stroke={good} strokeWidth={2} />
      {[40, 75, 110, 145].map((x, i) => (
        <circle key={i} cx={x} cy={45} r={6} fill={nodeFillCol} stroke={good} strokeWidth={1.4} />
      ))}
      <motion.path
        d="M 40 45 C 70 85, 120 85, 160 55"
        fill="none" stroke={bad} strokeWidth={1.6} strokeDasharray="4 3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.6 }}
      />
      {[70, 110, 150].map((x, i) => (
        <circle key={i} cx={x} cy={70 + i * 2} r={5} fill="rgba(168,55,31,0.15)" stroke={bad} strokeWidth={1.2} />
      ))}
      <text x={40} y={30} fontSize={8} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">genesis</text>
      <text x={100} y={100} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">old keys rebuild an alt-history</text>
    </Frame>
  );
}
const nodeFillCol = "#1c1a15";

/* Nothing-at-stake: validator votes on every fork for free */
function NothingAtStake() {
  return (
    <Frame>
      <circle cx={40} cy={55} r={12} fill="rgba(28,26,21,0.04)" stroke={good} strokeWidth={1.4} />
      <text x={40} y={59} textAnchor="middle" fontSize={9} fill="#3f7a63">V</text>
      <motion.line x1={52} y1={50} x2={140} y2={25} stroke={bad} strokeWidth={1.4}
        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity }} />
      <motion.line x1={52} y1={60} x2={140} y2={85} stroke={bad} strokeWidth={1.4}
        animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
      <rect x={140} y={12} width={50} height={22} rx={6} fill="rgba(168,55,31,0.1)" stroke={bad} strokeWidth={1} />
      <text x={165} y={26} textAnchor="middle" fontSize={8} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">fork A</text>
      <rect x={140} y={72} width={50} height={22} rx={6} fill="rgba(168,55,31,0.1)" stroke={bad} strokeWidth={1} />
      <text x={165} y={86} textAnchor="middle" fontSize={8} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">fork B</text>
      <text x={100} y={100} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">votes both — no cost without slashing</text>
    </Frame>
  );
}

/* Selfish mining: miner withholds a block, secretly extends a private lead */
function SelfishMining() {
  return (
    <Frame>
      <line x1={20} y1={70} x2={180} y2={70} stroke={dim} strokeWidth={1} />
      {[40, 75, 110].map((x, i) => (
        <circle key={i} cx={x} cy={70} r={7} fill={nodeFillCol} stroke={good} strokeWidth={1.3} />
      ))}
      <motion.g animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }}>
        <circle cx={75} cy={35} r={6} fill="rgba(168,55,31,0.15)" stroke={bad} strokeWidth={1.2} strokeDasharray="2 2" />
        <circle cx={108} cy={35} r={6} fill="rgba(168,55,31,0.15)" stroke={bad} strokeWidth={1.2} strokeDasharray="2 2" />
        <line x1={75} y1={35} x2={108} y2={35} stroke={bad} strokeWidth={1.2} strokeDasharray="2 2" />
        <line x1={75} y1={38} x2={75} y2={64} stroke={bad} strokeWidth={1} strokeDasharray="2 2" />
      </motion.g>
      <text x={100} y={20} textAnchor="middle" fontSize={8} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">hidden private lead</text>
      <text x={100} y={98} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">released strategically to waste rivals&apos; work</text>
    </Frame>
  );
}

const MAP: Record<string, React.ComponentType> = {
  "51% Attack": FiftyOne,
  "Sybil Attack": Sybil,
  "Eclipse Attack": Eclipse,
  "Long-Range Attack": LongRange,
  "Nothing-at-Stake": NothingAtStake,
  "Selfish Mining": SelfishMining,
};

export default function AttackDiagram({ name }: { name: string }) {
  const Cmp = MAP[name];
  if (!Cmp) return null;
  return (
    <div className="mt-4 flex items-center justify-center rounded-xl border border-ink-900/10 bg-ink-900/[0.02] py-3">
      <Cmp />
    </div>
  );
}
