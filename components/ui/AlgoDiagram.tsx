"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const W = 480;
const H = 220;

const ease = [0.22, 1, 0.36, 1] as const;

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[480px]" role="img" aria-label="Algorithm mechanism diagram">
      <defs>
        <radialGradient id="glowOrange" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a8371f" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#a8371f" stopOpacity="0" />
        </radialGradient>
      </defs>
      {children}
    </svg>
  );
}

const nodeFill = "#1c1a15";
const nodeStroke = "#c9bc9c";

/* ---------------- PoW: two miners racing to find a hash ---------------- */
function PoWDiagram() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 900);
    return () => clearInterval(id);
  }, []);
  const winner = tick % 2 === 0 ? "a" : "b";
  return (
    <Frame>
      {[0, 1].map((i) => {
        const y = 55 + i * 100;
        const won = (i === 0 && winner === "a") || (i === 1 && winner === "b");
        return (
          <g key={i}>
            <rect x={30} y={y - 28} width={110} height={56} rx={14} fill={nodeFill} stroke={won ? "#a8371f" : nodeStroke} strokeWidth={won ? 2 : 1} />
            <text x={85} y={y - 6} textAnchor="middle" fontSize={11} fill="#faf7ef" fontFamily="var(--font-fraunces)">Miner {i === 0 ? "A" : "B"}</text>
            <AnimatePresence mode="wait">
              <motion.text
                key={tick + i}
                x={85}
                y={y + 14}
                textAnchor="middle"
                fontSize={10}
                fontFamily="var(--font-jetbrains), monospace"
                fill={won ? "#c65a3f" : "#6b6250"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {"0x" + ((tick * 1337 + i * 997 + 12345) % 0xffffff).toString(16).padStart(6, "0").slice(0, 6)}
              </motion.text>
            </AnimatePresence>
            <motion.line
              x1={140} y1={y} x2={230} y2={110}
              stroke={won ? "#a8371f" : "rgba(28,26,21,0.08)"}
              strokeWidth={won ? 2 : 1}
              strokeDasharray="4 4"
              animate={{ opacity: won ? [0.3, 1, 0.3] : 0.2 }}
              transition={{ duration: 1, repeat: won ? Infinity : 0 }}
            />
          </g>
        );
      })}
      <g>
        <rect x={230} y={82} width={100} height={56} rx={14} fill="#1c1a15" stroke="#a8371f" strokeWidth={1.5} />
        <text x={280} y={106} textAnchor="middle" fontSize={10} fill="#c65a3f" fontFamily="var(--font-fraunces)">Block</text>
        <text x={280} y={122} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">hash &lt; target</text>
      </g>
      {[0, 1, 2].map((i) => (
        <motion.rect
          key={i}
          x={350 + i * 40}
          y={95}
          width={30}
          height={30}
          rx={8}
          fill="#1c1a15"
          stroke="rgba(28,26,21,0.15)"
          initial={{ opacity: 0, x: 330 + i * 40 }}
          animate={{ opacity: 1, x: 350 + i * 40 }}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.5, ease }}
        />
      ))}
      <text x={240} y={190} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        first valid nonce wins → chain extends
      </text>
    </Frame>
  );
}

/* ---------------- PoS: stake-weighted lottery ---------------- */
function PoSDiagram() {
  const validators = [
    { stake: 55, x: 90, sel: true },
    { stake: 20, x: 210, sel: false },
    { stake: 15, x: 330, sel: false },
    { stake: 10, x: 420, sel: false },
  ];
  return (
    <Frame>
      <text x={W / 2} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        P(selected) ∝ stake share
      </text>
      {validators.map((v, i) => (
        <g key={i}>
          <motion.rect
            x={v.x - 26} y={150 - v.stake} width={52} height={v.stake} rx={8}
            fill={v.sel ? "url(#glowOrange)" : "rgba(28,26,21,0.06)"}
            stroke={v.sel ? "#a8371f" : "rgba(28,26,21,0.15)"}
            strokeWidth={v.sel ? 2 : 1}
            initial={{ height: 0, y: 150 }}
            animate={{ height: v.stake, y: 150 - v.stake }}
            transition={{ duration: 0.7, delay: i * 0.1, ease }}
          />
          <circle cx={v.x} cy={172} r={16} fill={nodeFill} stroke={v.sel ? "#a8371f" : nodeStroke} strokeWidth={v.sel ? 2 : 1} />
          <text x={v.x} y={176} textAnchor="middle" fontSize={9} fill={v.sel ? "#c65a3f" : "#8a8171"} fontFamily="var(--font-jetbrains), monospace">
            {v.stake}%
          </text>
          {v.sel && (
            <motion.circle
              cx={v.x} cy={172} r={22} fill="none" stroke="#a8371f" strokeWidth={1.5}
              animate={{ r: [16, 26], opacity: [0.8, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </g>
      ))}
      <text x={90} y={200} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">proposer</text>
    </Frame>
  );
}

/* ---------------- DPoS: voters elect a small delegate ring ---------------- */
const delegates = [0, 1, 2, 3, 4];
function DPoSDiagram() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % delegates.length), 900);
    return () => clearInterval(id);
  }, []);
  const cx = W / 2, cy = 120, r = 55;
  return (
    <Frame>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const angle = (i / 7) * Math.PI * 2 - Math.PI / 2;
        const x = Number((cx + Math.cos(angle) * 95).toFixed(2));
        const y = Number((40 + Math.sin(angle) * 18).toFixed(2));
        return (
          <g key={i}>
            <motion.line x1={x} y1={y} x2={cx} y2={cy} stroke="rgba(31,77,61,0.25)" strokeWidth={1}
              animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }} />
            <circle cx={x} cy={y} r={6} fill="#1c1a15" stroke="#1f4d3d" strokeWidth={1.2} />
          </g>
        );
      })}
      {delegates.map((i) => {
        const angle = (i / delegates.length) * Math.PI * 2 - Math.PI / 2;
        const x = Number((cx + Math.cos(angle) * r).toFixed(2));
        const y = Number((cy + Math.sin(angle) * r * 0.75 + 30).toFixed(2));
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={16} fill={nodeFill} stroke={active === i ? "#a8371f" : "#1f4d3d"} strokeWidth={active === i ? 2.5 : 1.4} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize={9} fill={active === i ? "#c65a3f" : "#3f7a63"} fontFamily="var(--font-jetbrains), monospace">D{i + 1}</text>
          </g>
        );
      })}
      <text x={cx} y={205} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        voters elect delegates → round-robin block production
      </text>
    </Frame>
  );
}

/* ---------------- PBFT: all-to-all vote messaging ---------------- */
function PBFTDiagram() {
  const n = 5;
  const cx = W / 2, cy = 100, r = 65;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [
      Number((cx + Math.cos(a) * r).toFixed(2)),
      Number((cy + Math.sin(a) * r).toFixed(2)),
    ];
  });
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 3), 1100);
    return () => clearInterval(id);
  }, []);
  const labels = ["pre-prepare", "prepare (2/3+)", "commit (final)"];
  return (
    <Frame>
      {pts.map((p1, i) =>
        pts.map((p2, j) =>
          i < j ? (
            <motion.line
              key={`${i}-${j}`}
              x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]}
              stroke={phase === 2 ? "#1f4d3d" : "rgba(28,26,21,0.1)"}
              strokeWidth={1}
              animate={{ opacity: [0.15, 0.5, 0.15] }}
              transition={{ duration: 1.1, delay: (i + j) * 0.04, repeat: Infinity }}
            />
          ) : null
        )
      )}
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={14} fill={nodeFill} stroke={i === 0 ? "#a8371f" : "#1f4d3d"} strokeWidth={1.6} />
      ))}
      <AnimatePresence mode="wait">
        <motion.text
          key={phase}
          x={cx} y={cy + 100} textAnchor="middle" fontSize={11}
          fontFamily="var(--font-jetbrains), monospace" fill="#3f7a63"
          initial={{ opacity: 0, y: cy + 106 }} animate={{ opacity: 1, y: cy + 100 }} exit={{ opacity: 0 }}
        >
          {labels[phase]}
        </motion.text>
      </AnimatePresence>
    </Frame>
  );
}

/* ---------------- PoA: fixed round-robin of known validators ---------------- */
function PoADiagram() {
  const n = 5;
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % n), 800);
    return () => clearInterval(id);
  }, []);
  return (
    <Frame>
      <g>
        {Array.from({ length: n }).map((_, i) => {
          const x = 60 + i * 90;
          return (
            <g key={i}>
              <rect x={x - 28} y={70} width={56} height={56} rx={14} fill={nodeFill} stroke={active === i ? "#a8371f" : nodeStroke} strokeWidth={active === i ? 2.5 : 1.2} />
              <text x={x} y={92} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">ID:{i + 1}</text>
              <text x={x} y={106} textAnchor="middle" fontSize={16}>{active === i ? "✓" : "·"}</text>
            </g>
          );
        })}
      </g>
      <motion.circle
        r={5} fill="#a8371f"
        animate={{ cx: 60 + active * 90, cy: 145 }}
        transition={{ duration: 0.5, ease }}
      />
      <text x={W / 2} y={185} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        pre-approved identities take fixed turns
      </text>
    </Frame>
  );
}

/* ---------------- PoH: continuous hash-chain clock ---------------- */
function PoHDiagram() {
  const n = 9;
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 260);
    return () => clearInterval(id);
  }, []);
  return (
    <Frame>
      <text x={W / 2} y={30} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        hashₙ = SHA256(hashₙ₋₁) — proves elapsed time
      </text>
      <g>
        {Array.from({ length: n }).map((_, i) => {
          const x = 40 + i * 48;
          const litUpTo = tick % (n + 4);
          const lit = i <= litUpTo;
          return (
            <g key={i}>
              {i > 0 && <line x1={x - 48 + 16} y1={110} x2={x - 16} y2={110} stroke="rgba(28,26,21,0.12)" strokeWidth={1} />}
              <circle cx={x} cy={110} r={13} fill={nodeFill} stroke={lit ? "#7a5230" : nodeStroke} strokeWidth={lit ? 2 : 1} />
              {lit && (
                <motion.circle
                  cx={x} cy={110} r={13} fill="none" stroke="#7a5230" strokeWidth={1}
                  animate={{ r: [13, 20], opacity: [0.7, 0] }}
                  transition={{ duration: 0.6 }}
                />
              )}
            </g>
          );
        })}
      </g>
      <text x={W / 2} y={160} textAnchor="middle" fontSize={9} fill="#8a6a48" fontFamily="var(--font-jetbrains), monospace">
        events slot into the sequence → free ordering
      </text>
      <text x={W / 2} y={180} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        stake-weighted votes finalise (Tower BFT)
      </text>
    </Frame>
  );
}

/* ---------------- PoB: coins destroyed for virtual mining power ---------------- */
function PoBDiagram() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => x + 1), 1400);
    return () => clearInterval(id);
  }, []);
  return (
    <Frame>
      <g>
        <rect x={40} y={70} width={70} height={44} rx={10} fill={nodeFill} stroke={nodeStroke} />
        <text x={75} y={96} textAnchor="middle" fontSize={10} fill="#faf7ef">Wallet</text>
        <motion.circle
          key={t}
          r={9}
          fill="#a8371f"
          initial={{ cx: 110, cy: 92, opacity: 1 }}
          animate={{ cx: 240, cy: 92, opacity: [1, 1, 0] }}
          transition={{ duration: 1.3, ease }}
        />
        <rect x={220} y={68} width={64} height={48} rx={10} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={1.4} />
        <text x={252} y={98} textAnchor="middle" fontSize={18}>🔥</text>
        <text x={252} y={132} textAnchor="middle" fontSize={9} fill="#c65a3f" fontFamily="var(--font-jetbrains), monospace">burn addr</text>
      </g>
      <g>
        <text x={370} y={70} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">virtual power</text>
        <rect x={330} y={80} width={80} height={14} rx={7} fill="rgba(28,26,21,0.06)" />
        <motion.rect
          x={330} y={80} height={14} rx={7} fill="#a8371f"
          initial={{ width: 20 }}
          animate={{ width: [20, 70, 45] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </g>
      <text x={W / 2} y={185} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        burned value decays over time → must re-burn to stay competitive
      </text>
    </Frame>
  );
}

/* ---------------- PoET: random enclave timers, first to zero wins ---------------- */
function PoETDiagram() {
  const waits = [0.4, 0.7, 0.55, 0.85];
  const [round, setRound] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRound((r) => r + 1), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <Frame>
      <text x={W / 2} y={26} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        each node sleeps a random, enclave-verified duration
      </text>
      {waits.map((w, i) => (
        <g key={`${round}-${i}`}>
          <text x={40} y={65 + i * 34} fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">N{i + 1}</text>
          <rect x={70} y={56 + i * 34} width={340} height={12} rx={6} fill="rgba(28,26,21,0.06)" />
          <motion.rect
            x={70} y={56 + i * 34} height={12} rx={6}
            fill={w === Math.min(...waits) ? "#a8371f" : "#c9bc9c"}
            initial={{ width: 0 }}
            animate={{ width: 340 * (1 - w) + 20 }}
            transition={{ duration: 1.8, ease: "linear" }}
          />
          {w === Math.min(...waits) && (
            <text x={420} y={65 + i * 34} fontSize={12} fill="#c65a3f">🏁</text>
          )}
        </g>
      ))}
      <text x={W / 2} y={205} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        shortest wait proposes the block — no wasted computation
      </text>
    </Frame>
  );
}

/* ---------------- PoSpace: plotted disk lookup matches a challenge ---------------- */
function PoSpaceDiagram() {
  const cols = 8, rows = 3;
  const [best, setBest] = useState(9);
  useEffect(() => {
    const id = setInterval(() => setBest(Math.floor(Math.random() * cols * rows)), 1400);
    return () => clearInterval(id);
  }, []);
  return (
    <Frame>
      <text x={W / 2} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        farmer&apos;s stored plot table (spare disk space)
      </text>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const idx = r * cols + c;
          const x = 60 + c * 45;
          const y = 40 + r * 40;
          const isBest = idx === best;
          return (
            <motion.rect
              key={idx}
              x={x} y={y} width={36} height={28} rx={6}
              fill={isBest ? "rgba(31,77,61,0.18)" : "rgba(28,26,21,0.03)"}
              stroke={isBest ? "#1f4d3d" : "rgba(28,26,21,0.12)"}
              strokeWidth={isBest ? 2 : 1}
              animate={isBest ? { scale: [1, 1.08, 1] } : { scale: 1 }}
              transition={{ duration: 0.6 }}
              style={{ transformOrigin: `${x + 18}px ${y + 14}px` }}
            />
          );
        })
      )}
      <text x={W / 2} y={190} textAnchor="middle" fontSize={9} fill="#3f7a63" fontFamily="var(--font-jetbrains), monospace">
        closest match to the random challenge wins the block
      </text>
    </Frame>
  );
}

const MAP: Record<string, React.ComponentType> = {
  pow: PoWDiagram,
  pos: PoSDiagram,
  dpos: DPoSDiagram,
  pbft: PBFTDiagram,
  poa: PoADiagram,
  poh: PoHDiagram,
  pob: PoBDiagram,
  poet: PoETDiagram,
  pospace: PoSpaceDiagram,
};

export default function AlgoDiagram({ algoKey }: { algoKey: string }) {
  const Cmp = MAP[algoKey] ?? PoWDiagram;
  return (
    <div className="flex items-center justify-center rounded-2xl border border-ink-900/10 bg-ink-900/[0.02] p-4">
      <Cmp />
    </div>
  );
}
