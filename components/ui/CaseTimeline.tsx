"use client";

import { motion } from "framer-motion";

const EVENTS = [
  { year: "2010", label: "Bitcoin overflow bug" },
  { year: "2016", label: "The DAO hack" },
  { year: "2021", label: "Solana outages begin" },
  { year: "2022", label: "Ethereum's Merge" },
];

export default function CaseTimeline() {
  return (
    <div className="mx-auto mt-10 w-full max-w-3xl">
      <svg viewBox="0 0 600 70" className="w-full" role="img" aria-label="Timeline of consensus incidents">
        <line x1={30} y1={35} x2={570} y2={35} stroke="rgba(28,26,21,0.12)" strokeWidth={1.5} />
        {EVENTS.map((e, i) => {
          const x = 30 + i * (540 / (EVENTS.length - 1));
          return (
            <g key={e.year}>
              <motion.circle
                cx={x} cy={35} r={7}
                fill="rgba(168,55,31,0.15)" stroke="#a8371f" strokeWidth={1.6}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <text x={x} y={20} textAnchor="middle" fontSize={11} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">
                {e.year}
              </text>
              <text x={x} y={55} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
                {e.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
