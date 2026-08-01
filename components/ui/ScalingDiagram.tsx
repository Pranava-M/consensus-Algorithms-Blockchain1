"use client";

import { motion } from "framer-motion";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 260 140" className="w-full max-w-[260px]" role="img" aria-label="Scaling technique diagram">
      {children}
    </svg>
  );
}

const L1 = "#a8371f";
const L2 = "#1f4d3d";
const dim = "rgba(28,26,21,0.12)";
const base = "#1c1a15";

/* Optimistic Rollup: batch posted, challenge window, then final */
function OptimisticRollup() {
  return (
    <Frame>
      <rect x={20} y={95} width={220} height={26} rx={8} fill="rgba(168,55,31,0.08)" stroke={L1} strokeWidth={1.4} />
      <text x={130} y={112} textAnchor="middle" fontSize={9} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">Layer 1</text>
      <rect x={30} y={20} width={200} height={40} rx={10} fill="rgba(31,77,61,0.08)" stroke={L2} strokeWidth={1.4} />
      <text x={130} y={38} textAnchor="middle" fontSize={9.5} fill="#3f7a63" fontFamily="var(--font-fraunces)">batched tx off-chain</text>
      <text x={130} y={52} textAnchor="middle" fontSize={8} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">assumed valid by default</text>
      <motion.line x1={130} y1={60} x2={130} y2={95} stroke={L2} strokeWidth={1.6}
        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.6, repeat: Infinity }} />
      <motion.rect
        x={90} y={68} width={80} height={16} rx={5} fill="rgba(28,26,21,0.03)" stroke={dim}
        animate={{ opacity: [1, 1, 0] }} transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.text x={130} y={80} textAnchor="middle" fontSize={7} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace"
        animate={{ opacity: [1, 1, 0] }} transition={{ duration: 3, repeat: Infinity }}>
        ~7 day challenge window
      </motion.text>
    </Frame>
  );
}

/* ZK-Rollup: validity proof verified instantly */
function ZKRollup() {
  return (
    <Frame>
      <rect x={20} y={95} width={220} height={26} rx={8} fill="rgba(168,55,31,0.08)" stroke={L1} strokeWidth={1.4} />
      <text x={130} y={112} textAnchor="middle" fontSize={9} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">Layer 1 verifies proof</text>
      <rect x={30} y={20} width={200} height={40} rx={10} fill="rgba(122,82,48,0.08)" stroke="#7a5230" strokeWidth={1.4} />
      <text x={130} y={38} textAnchor="middle" fontSize={9.5} fill="#8a6a48" fontFamily="var(--font-fraunces)">batched tx off-chain</text>
      <text x={130} y={52} textAnchor="middle" fontSize={8} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">+ zk-SNARK/STARK proof</text>
      <motion.g animate={{ y: [0, 30, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
        <rect x={110} y={60} width={40} height={18} rx={5} fill="#7a5230" opacity={0.85} />
        <text x={130} y={73} textAnchor="middle" fontSize={7} fill="#f2ede3" fontFamily="var(--font-jetbrains), monospace">proof</text>
      </motion.g>
      <text x={130} y={128} textAnchor="middle" fontSize={7.5} fill="#1f4d3d" fontFamily="var(--font-jetbrains), monospace">no challenge delay — instant finality</text>
    </Frame>
  );
}

/* Plasma: child chain commits Merkle root, exit with fraud proof */
function PlasmaDiagram() {
  return (
    <Frame>
      <rect x={20} y={95} width={220} height={26} rx={8} fill="rgba(168,55,31,0.08)" stroke={L1} strokeWidth={1.4} />
      <text x={130} y={112} textAnchor="middle" fontSize={9} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">Layer 1 (Merkle root only)</text>
      <rect x={40} y={20} width={180} height={38} rx={10} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={1.4} />
      <text x={130} y={44} textAnchor="middle" fontSize={9.5} fill="#c65a3f" fontFamily="var(--font-fraunces)">child chain (own blocks)</text>
      <motion.line x1={130} y1={58} x2={130} y2={95} stroke="#a8371f" strokeWidth={1.6} strokeDasharray="3 3"
        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.8, repeat: Infinity }} />
      <text x={130} y={80} textAnchor="middle" fontSize={7} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">periodic root + exit w/ fraud proof</text>
    </Frame>
  );
}

/* Sidechain: independent consensus, bridged, not inheriting L1 security */
function SidechainDiagram() {
  return (
    <Frame>
      <rect x={20} y={20} width={100} height={40} rx={10} fill="rgba(168,55,31,0.08)" stroke={L1} strokeWidth={1.4} />
      <text x={70} y={44} textAnchor="middle" fontSize={9.5} fill="#c65a3f" fontFamily="var(--font-fraunces)">Layer 1</text>
      <rect x={140} y={20} width={100} height={40} rx={10} fill="rgba(31,77,61,0.08)" stroke={L2} strokeWidth={1.4} />
      <text x={190} y={44} textAnchor="middle" fontSize={9.5} fill="#3f7a63" fontFamily="var(--font-fraunces)">Sidechain</text>
      <text x={190} y={56} textAnchor="middle" fontSize={7} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">own validators</text>
      <motion.path
        d="M 120 40 H 140" stroke="#a8371f" strokeWidth={2.2}
        animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.3, repeat: Infinity }}
      />
      <text x={130} y={30} textAnchor="middle" fontSize={7} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">bridge</text>
      <text x={130} y={100} textAnchor="middle" fontSize={7.5} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">bridge hack ≠ L1 compromised</text>
    </Frame>
  );
}

/* State channel: two parties transact off-chain, settle once */
function StateChannelDiagram() {
  return (
    <Frame>
      <rect x={90} y={95} width={80} height={26} rx={8} fill="rgba(168,55,31,0.08)" stroke={L1} strokeWidth={1.4} />
      <text x={130} y={112} textAnchor="middle" fontSize={8.5} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">L1 (open + close only)</text>
      <circle cx={60} cy={40} r={16} fill={base} stroke={L2} strokeWidth={1.6} />
      <text x={60} y={44} textAnchor="middle" fontSize={9} fill="#3f7a63">A</text>
      <circle cx={200} cy={40} r={16} fill={base} stroke={L2} strokeWidth={1.6} />
      <text x={200} y={44} textAnchor="middle" fontSize={9} fill="#3f7a63">B</text>
      {[0, 1, 2].map((i) => (
        <motion.line
          key={i} x1={76} y1={34 + i * 6} x2={184} y2={34 + i * 6}
          stroke={L2} strokeWidth={1}
          animate={{ opacity: [0.1, 0.7, 0.1] }} transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
        />
      ))}
      <text x={130} y={20} textAnchor="middle" fontSize={7.5} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">unlimited signed updates, off-chain</text>
      <line x1={60} y1={56} x2={100} y2={95} stroke={dim} strokeWidth={1} />
      <line x1={200} y1={56} x2={160} y2={95} stroke={dim} strokeWidth={1} />
    </Frame>
  );
}

/* L3 / app-chain: dedicated chain riding on top of an L2 */
function L3Diagram() {
  return (
    <Frame>
      <rect x={20} y={100} width={220} height={24} rx={8} fill="rgba(168,55,31,0.08)" stroke={L1} strokeWidth={1.3} />
      <text x={130} y={116} textAnchor="middle" fontSize={8.5} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">Layer 1</text>
      <rect x={45} y={62} width={170} height={30} rx={9} fill="rgba(31,77,61,0.08)" stroke={L2} strokeWidth={1.3} />
      <text x={130} y={82} textAnchor="middle" fontSize={8.5} fill="#3f7a63" fontFamily="var(--font-jetbrains), monospace">Layer 2 rollup</text>
      <rect x={70} y={20} width={120} height={30} rx={9} fill="rgba(122,82,48,0.1)" stroke="#7a5230" strokeWidth={1.4} />
      <text x={130} y={40} textAnchor="middle" fontSize={8.5} fill="#8a6a48" fontFamily="var(--font-jetbrains), monospace">Layer 3 app-chain</text>
      <motion.line x1={130} y1={50} x2={130} y2={62} stroke="#7a5230" strokeWidth={1.5}
        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }} />
      <motion.line x1={130} y1={92} x2={130} y2={100} stroke={L2} strokeWidth={1.5}
        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, delay: 0.3, repeat: Infinity }} />
    </Frame>
  );
}

const MAP: Record<string, React.ComponentType> = {
  "Optimistic Rollups": OptimisticRollup,
  "ZK-Rollups": ZKRollup,
  Plasma: PlasmaDiagram,
  Sidechains: SidechainDiagram,
  "State Channels": StateChannelDiagram,
  "Layer 3 / App-chains": L3Diagram,
};

export default function ScalingDiagram({ name }: { name: string }) {
  const Cmp = MAP[name];
  if (!Cmp) return null;
  return (
    <div className="mt-3 flex items-center justify-center rounded-xl border border-ink-900/10 bg-ink-900/[0.02] py-2">
      <Cmp />
    </div>
  );
}
