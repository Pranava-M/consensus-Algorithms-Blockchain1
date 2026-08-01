"use client";

import { motion } from "framer-motion";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 220 110" className="w-full max-w-[220px]" role="img" aria-label="Trilemma pillar diagram">
      {children}
    </svg>
  );
}

/* Scalability: throughput gauge filling with transaction blocks */
function ScalabilityDiagram() {
  return (
    <Frame>
      <text x={110} y={16} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        transactions / second
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.rect
          key={i}
          x={20 + i * 32} y={80} width={22} height={18} rx={4}
          fill="rgba(168,55,31,0.15)" stroke="#a8371f" strokeWidth={1.2}
          initial={{ y: 95, opacity: 0 }}
          animate={{ y: [95, 40, 80], opacity: [0, 1, 1] }}
          transition={{ duration: 1.6, delay: i * 0.15, repeat: Infinity, repeatDelay: 0.4 }}
        />
      ))}
      <line x1={10} y1={98} x2={210} y2={98} stroke="rgba(28,26,21,0.15)" strokeWidth={1} />
    </Frame>
  );
}

/* Security: shield deflecting attack arrows */
function SecurityDiagram() {
  return (
    <Frame>
      <path
        d="M110 15 L155 30 V60 C155 85 135 98 110 105 C85 98 65 85 65 60 V30 Z"
        fill="rgba(31,77,61,0.08)" stroke="#1f4d3d" strokeWidth={1.6}
      />
      <text x={110} y={62} textAnchor="middle" fontSize={16} fill="#1f4d3d">✓</text>
      {[
        [20, 20], [200, 20], [20, 95], [200, 95],
      ].map(([x, y], i) => (
        <motion.line
          key={i}
          x1={x} y1={y} x2={x < 110 ? 66 : 154} y2={y < 60 ? 32 : 88}
          stroke="#a8371f" strokeWidth={1.4}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.4, delay: i * 0.3, repeat: Infinity, repeatDelay: 1 }}
        />
      ))}
      <text x={110} y={100} textAnchor="middle" fontSize={7.5} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace" dy={14}>
        attacks deflected by cost
      </text>
    </Frame>
  );
}

/* Decentralisation: distributed node map vs a single point */
function DecentralisationDiagram() {
  const nodes = [
    [40, 30], [80, 15], [130, 22], [175, 35],
    [30, 70], [70, 85], [120, 80], [170, 78], [190, 55],
  ];
  return (
    <Frame>
      {nodes.map(([x1, y1], i) =>
        nodes.slice(i + 1).map(([x2, y2], j) =>
          Math.hypot(x1 - x2, y1 - y2) < 65 ? (
            <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(28,26,21,0.08)" strokeWidth={1} />
          ) : null
        )
      )}
      {nodes.map(([x, y], i) => (
        <motion.circle
          key={i} cx={x} cy={y} r={7}
          fill="rgba(122,82,48,0.15)" stroke="#7a5230" strokeWidth={1.4}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
        />
      ))}
      <text x={110} y={108} textAnchor="middle" fontSize={7.5} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        no single node holds control
      </text>
    </Frame>
  );
}

const MAP: Record<string, React.ComponentType> = {
  Scalability: ScalabilityDiagram,
  Security: SecurityDiagram,
  Decentralisation: DecentralisationDiagram,
};

export default function TrilemmaPillarDiagram({ title }: { title: string }) {
  const Cmp = MAP[title];
  if (!Cmp) return null;
  return (
    <div className="mt-4 flex items-center justify-center rounded-xl border border-ink-900/10 bg-ink-900/[0.02] py-3">
      <Cmp />
    </div>
  );
}
