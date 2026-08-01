"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AlgoDiagram from "@/components/ui/AlgoDiagram";
import { ALGOS } from "@/data/algorithms";

// Per-stage durations — the mechanism stage (index 1) is the densest and most
// information-rich animation, so it gets noticeably more time to read than the
// lighter setup/seal/verify/growth beats around it.
const STAGE_DURATIONS_MS = [2800, 6200, 2600, 2800, 3200];
const ease = [0.22, 1, 0.36, 1] as const;

function StageFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 180" className="w-full max-w-[480px]">
      {children}
    </svg>
  );
}

/* ---------- Stage 0 is algorithm-specific: every algorithm's real first step is
   different (mempool intake, staking, voting, identity vetting, plotting, etc.),
   so a single generic "mempool" visual would contradict most of their captions. ---------- */

function SetupPoW() {
  const dots = [0, 1, 2, 3, 4, 5];
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        pending transactions
      </text>
      {dots.map((i) => {
        const startX = 60 + (i % 3) * 40;
        const startY = 40 + Math.floor(i / 3) * 24;
        return (
          <motion.circle
            key={i}
            r={6}
            fill="rgba(168,55,31,0.7)"
            initial={{ cx: startX, cy: startY, opacity: 0 }}
            animate={{ cx: [startX, 235], cy: [startY, 120], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.2, delay: i * 0.22, repeat: Infinity, repeatDelay: 0.6, ease }}
          />
        );
      })}
      <rect x={190} y={95} width={100} height={55} rx={14} fill="rgba(28,26,21,0.04)" stroke="#a8371f" strokeWidth={1.6} strokeDasharray="5 4" />
      <text x={240} y={127} textAnchor="middle" fontSize={11} fill="#1c1a15" fontFamily="var(--font-fraunces), serif">
        Candidate block
      </text>
      <text x={240} y={142} textAnchor="middle" fontSize={8} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        collected by a miner
      </text>
      <text x={240} y={172} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        every miner assembles their own candidate
      </text>
    </StageFrame>
  );
}

function SetupPoS() {
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        locking capital as collateral
      </text>
      {[0, 1, 2, 3].map((i) => {
        const x = 110 + i * 90;
        return (
          <g key={i}>
            <motion.rect
              x={x - 22} y={110} width={44} height={30} rx={8}
              fill="rgba(31,77,61,0.08)" stroke="#1f4d3d" strokeWidth={1.4}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
            />
            <text x={x} y={130} textAnchor="middle" fontSize={9} fill="#1f4d3d">🔒</text>
            <motion.line
              x1={x} y1={60} x2={x} y2={108}
              stroke="#3f7a63" strokeWidth={1.6}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1] }}
              transition={{ duration: 1, delay: i * 0.25, repeat: Infinity, repeatDelay: 1.2 }}
            />
            <circle cx={x} cy={50} r={10} fill="#faf7ef" stroke="#c9bc9c" strokeWidth={1.2} />
          </g>
        );
      })}
      <text x={240} y={165} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        staked coins become eligibility to validate
      </text>
    </StageFrame>
  );
}

function SetupDPoS() {
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        token holders cast votes
      </text>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 60 + i * 40;
        return (
          <motion.g
            key={i}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: [40, 95], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.8, delay: i * 0.3, repeat: Infinity, repeatDelay: 0.8 }}
          >
            <rect x={x - 8} y={0} width={16} height={11} rx={2} fill="#a8371f" opacity={0.75} />
          </motion.g>
        );
      })}
      <rect x={190} y={95} width={100} height={45} rx={10} fill="rgba(168,55,31,0.06)" stroke="#a8371f" strokeWidth={1.4} />
      <text x={240} y={122} textAnchor="middle" fontSize={10} fill="#1c1a15" fontFamily="var(--font-fraunces), serif">
        Ballot box
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={355 + i * 40} cy={117} r={11} fill="#faf7ef" stroke="#3f7a63" strokeWidth={1.3} />
      ))}
      <text x={240} y={165} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        coin balance = voting weight for a small delegate set
      </text>
    </StageFrame>
  );
}

function SetupPBFT() {
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        a known, permissioned validator set
      </text>
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
        const x = Number((240 + Math.cos(angle) * 70).toFixed(2));
        const y = Number((100 + Math.sin(angle) * 45).toFixed(2));
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={13} fill={i === 0 ? "rgba(168,55,31,0.12)" : "#faf7ef"} stroke={i === 0 ? "#a8371f" : "#c9bc9c"} strokeWidth={i === 0 ? 2 : 1.3} />
            {i === 0 && (
              <motion.text x={x} y={y - 18} textAnchor="middle" fontSize={12}
                animate={{ y: [y - 18, y - 22, y - 18] }} transition={{ duration: 1.6, repeat: Infinity }}>
                👑
              </motion.text>
            )}
          </g>
        );
      })}
      <text x={240} y={165} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        a designated leader proposes; the rest are known in advance
      </text>
    </StageFrame>
  );
}

function SetupPoA() {
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        identity-verified validators only
      </text>
      {[0, 1, 2, 3].map((i) => {
        const x = 110 + i * 90;
        return (
          <g key={i}>
            <rect x={x - 26} y={65} width={52} height={65} rx={10} fill="rgba(28,26,21,0.03)" stroke="#c9bc9c" strokeWidth={1.3} />
            <circle cx={x} cy={85} r={9} fill="#e2d9c5" stroke="#8a8171" strokeWidth={1} />
            <rect x={x - 14} y={98} width={28} height={4} rx={2} fill="#c9bc9c" />
            <rect x={x - 14} y={106} width={20} height={4} rx={2} fill="#c9bc9c" />
            <motion.g
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.25, duration: 0.4 }}
            >
              <circle cx={x + 16} cy={118} r={9} fill="#1f4d3d" />
              <path d={`M${x + 12} 118 L${x + 15} 121 L${x + 21} 114`} stroke="#faf7ef" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>
          </g>
        );
      })}
      <text x={240} y={165} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        real-world reputation is the collateral, not stake or hardware
      </text>
    </StageFrame>
  );
}

function SetupPoH() {
  const n = 7;
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        the leader starts a verifiable clock
      </text>
      {Array.from({ length: n }).map((_, i) => {
        const x = 100 + i * 42;
        return (
          <g key={i}>
            {i > 0 && <line x1={x - 42 + 14} y1={100} x2={x - 14} y2={100} stroke="#c9bc9c" strokeWidth={1.2} />}
            <motion.circle
              cx={x} cy={100} r={11}
              fill="rgba(122,82,48,0.12)" stroke="#7a5230" strokeWidth={1.4}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.4, delay: i * 0.18, repeat: Infinity }}
            />
          </g>
        );
      })}
      <text x={240} y={140} textAnchor="middle" fontSize={9} fill="#7a5230" fontFamily="var(--font-jetbrains), monospace">
        hashₙ = SHA256(hashₙ₋₁)
      </text>
      <text x={240} y={165} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        a self-hashing sequence proves elapsed time, for free
      </text>
    </StageFrame>
  );
}

function SetupPoB() {
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        coins sent to a provably unspendable address
      </text>
      <rect x={70} y={90} width={80} height={44} rx={10} fill="rgba(28,26,21,0.03)" stroke="#c9bc9c" strokeWidth={1.3} />
      <text x={110} y={116} textAnchor="middle" fontSize={10} fill="#1c1a15">Wallet</text>
      <motion.circle
        r={9} fill="#e2d9c5" stroke="#a8371f" strokeWidth={1.4}
        initial={{ cx: 150, cy: 112 }}
        animate={{ cx: [150, 280], opacity: [1, 1, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.8, ease }}
      />
      <rect x={280} y={88} width={70} height={48} rx={10} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={1.6} />
      <text x={315} y={118} textAnchor="middle" fontSize={18}>🔥</text>
      <text x={315} y={150} textAnchor="middle" fontSize={8} fill="#a8371f" fontFamily="var(--font-jetbrains), monospace">
        burn address
      </text>
      <text x={240} y={172} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        publicly verifiable, permanently destroyed value
      </text>
    </StageFrame>
  );
}

function SetupPoET() {
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        each node requests a random wait time
      </text>
      {[0, 1, 2, 3].map((i) => {
        const x = 100 + i * 90;
        return (
          <g key={i}>
            <rect x={x - 24} y={70} width={48} height={40} rx={8} fill="rgba(31,77,61,0.06)" stroke="#1f4d3d" strokeWidth={1.4} />
            <text x={x} y={95} textAnchor="middle" fontSize={14}>🔐</text>
            <motion.text
              x={x} y={130} textAnchor="middle" fontSize={9} fill="#1f4d3d" fontFamily="var(--font-jetbrains), monospace"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
            >
              wait: {(0.3 + i * 0.2).toFixed(1)}s
            </motion.text>
          </g>
        );
      })}
      <text x={240} y={162} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        a trusted enclave certifies the wait was genuinely random
      </text>
    </StageFrame>
  );
}

function SetupPoSpace() {
  const cells = 12;
  return (
    <StageFrame>
      <text x={240} y={22} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        farmers pre-generate large plot files
      </text>
      <rect x={165} y={45} width={150} height={95} rx={12} fill="rgba(28,26,21,0.03)" stroke="#c9bc9c" strokeWidth={1.4} />
      {Array.from({ length: cells }).map((_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <motion.rect
            key={i}
            x={178 + col * 33} y={58 + row * 27} width={26} height={19} rx={4}
            fill="rgba(31,77,61,0.12)" stroke="#1f4d3d" strokeWidth={1}
            initial={{ opacity: 0.15 }}
            animate={{ opacity: [0.15, 0.6, 0.15] }}
            transition={{ duration: 2, delay: i * 0.12, repeat: Infinity }}
          />
        );
      })}
      <text x={240} y={162} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        a one-time disk write, checked later against a challenge
      </text>
    </StageFrame>
  );
}

const SETUP_MAP: Record<string, React.ComponentType> = {
  pow: SetupPoW,
  pos: SetupPoS,
  dpos: SetupDPoS,
  pbft: SetupPBFT,
  poa: SetupPoA,
  poh: SetupPoH,
  pob: SetupPoB,
  poet: SetupPoET,
  pospace: SetupPoSpace,
};

function SetupStage({ algoKey }: { algoKey: string }) {
  const Cmp = SETUP_MAP[algoKey] ?? SetupPoW;
  return <Cmp />;
}

/* ---------- Universal stage 2: winner seals the block ---------- */
function SealedStage({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 180" className="w-full max-w-[480px]">
      <motion.g
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease }}
        style={{ transformOrigin: "240px 90px" }}
      >
        <rect x={175} y={55} width={130} height={70} rx={16} fill="rgba(168,55,31,0.08)" stroke="#a8371f" strokeWidth={2} />
        <text x={240} y={88} textAnchor="middle" fontSize={12} fill="#a8371f" fontFamily="var(--font-fraunces), serif">
          Block sealed
        </text>
        <text x={240} y={104} textAnchor="middle" fontSize={9} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
          {label}
        </text>
      </motion.g>
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: [0.6, 1.15, 1] }}
        transition={{ delay: 0.35, duration: 0.6, ease }}
        style={{ transformOrigin: "240px 40px" }}
      >
        <circle cx={240} cy={38} r={14} fill="#1f4d3d" />
        <path d="M233 38 L238 44 L248 31" stroke="#faf7ef" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <text x={240} y={155} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        broadcast to every peer on the network
      </text>
    </svg>
  );
}

/* ---------- Universal stage 3: network verifies (nodes turn green) ---------- */
function VerifyStage() {
  const nodes = [
    [80, 60], [160, 30], [240, 55], [320, 30], [400, 60],
    [70, 130], [180, 145], [300, 145], [410, 130],
  ];
  return (
    <svg viewBox="0 0 480 180" className="w-full max-w-[480px]">
      <text x={240} y={16} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        independent nodes re-check the block
      </text>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <motion.circle
            cx={x} cy={y} r={13}
            fill="rgba(31,77,61,0.1)"
            stroke="#1f4d3d"
            strokeWidth={1.6}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: [0.3, 1, 1] }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
          />
          <motion.path
            d={`M${x - 5} ${y} L${x - 1} ${y + 4} L${x + 6} ${y - 5}`}
            stroke="#1f4d3d" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.4 + i * 0.12 }}
          />
        </g>
      ))}
      <text x={240} y={170} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        cheap to verify, expensive to fake — that asymmetry is the whole point
      </text>
    </svg>
  );
}

/* ---------- Universal stage 4: the chain grows, permanently ---------- */
function ChainGrowthStage({ cycle }: { cycle: number }) {
  const blockCount = Math.min(2 + (cycle % 4), 5);
  const blocks = Array.from({ length: blockCount });
  return (
    <svg viewBox="0 0 480 180" className="w-full max-w-[480px]">
      <text x={240} y={30} textAnchor="middle" fontSize={10} fill="#6b6250" fontFamily="var(--font-jetbrains), monospace">
        the block becomes permanent history
      </text>
      <g>
        {blocks.map((_, i) => {
          const x = 240 - (blocks.length - 1) * 32 + i * 64;
          const isNew = i === blocks.length - 1;
          return (
            <g key={i}>
              {i > 0 && (
                <line x1={x - 64 + 26} y1={95} x2={x - 26} y2={95} stroke="#c9bc9c" strokeWidth={1.4} />
              )}
              <motion.rect
                x={x - 26} y={70} width={52} height={50} rx={10}
                fill={isNew ? "rgba(168,55,31,0.1)" : "rgba(28,26,21,0.03)"}
                stroke={isNew ? "#a8371f" : "#c9bc9c"}
                strokeWidth={isNew ? 2 : 1.2}
                initial={isNew ? { opacity: 0, y: 55, scale: 0.7 } : { opacity: 1, y: 70, scale: 1 }}
                animate={{ opacity: 1, y: 70, scale: 1 }}
                transition={{ duration: 0.55, ease }}
              />
              <text x={x} y={99} textAnchor="middle" fontSize={9} fill={isNew ? "#a8371f" : "#8a8171"} fontFamily="var(--font-jetbrains), monospace">
                #{100 + i}
              </text>
            </g>
          );
        })}
      </g>
      <text x={240} y={162} textAnchor="middle" fontSize={9} fill="#8a8171" fontFamily="var(--font-jetbrains), monospace">
        rewriting it now would mean redoing every block after it
      </text>
    </svg>
  );
}

export default function AlgoStory({ algoKey }: { algoKey: string }) {
  const algo = ALGOS[algoKey];
  const [stage, setStage] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    setStage(0);
    setCycle(0);
  }, [algoKey]);

  // Variable-length stages: the mechanism stage (index 1) gets noticeably more time
  // to read than the lighter setup/seal/verify/growth beats around it, so each stage
  // schedules its own next timeout rather than ticking on one fixed interval.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setStage((s) => {
        const next = (s + 1) % 5;
        if (next === 0) setCycle((c) => c + 1);
        return next;
      });
    }, STAGE_DURATIONS_MS[stage]);
    return () => clearTimeout(timeout);
  }, [stage, algoKey]);

  if (!algo) return null;
  const captions = algo.steps;

  const stages = [
    <SetupStage key="setup" algoKey={algoKey} />,
    <AlgoDiagram key="mechanism" algoKey={algoKey} />,
    <SealedStage key="sealed" label={algo.short} />,
    <VerifyStage key="verify" />,
    <ChainGrowthStage key="growth" cycle={cycle} />,
  ];

  return (
    <div className="rounded-2xl border border-ink-900/[0.08] bg-ink-900/[0.015] p-4">
      <div className="flex items-center justify-center overflow-hidden" style={{ minHeight: 240 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.45, ease }}
            className="flex w-full items-center justify-center"
          >
            {stages[stage]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress dots — each bar's fill duration matches that stage's actual on-screen time */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {captions.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to stage ${i + 1}`}
            onClick={() => setStage(i)}
            className="group relative h-1.5 flex-1 max-w-[44px] overflow-hidden rounded-full bg-ink-900/10"
          >
            {i === stage && (
              <motion.span
                key={`${algoKey}-${stage}`}
                className="absolute inset-y-0 left-0 rounded-full bg-accent"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: STAGE_DURATIONS_MS[i] / 1000, ease: "linear" }}
              />
            )}
            {i < stage && <span className="absolute inset-0 rounded-full bg-accent/40" />}
          </button>
        ))}
      </div>

      {/* Synced caption — the actual mechanism text, read alongside the animation */}
      <AnimatePresence mode="wait">
        <motion.p
          key={stage}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-3 min-h-[36px] text-center text-[12.5px] leading-[1.6] text-ink-500"
        >
          <span className="mr-1.5 font-mono text-[10px] text-accent-soft">
            {String(stage + 1).padStart(2, "0")}
          </span>
          {captions[stage]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
