"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionBackground from "@/components/ui/SectionBackground";
import { FadeUp } from "@/components/ui/RevealText";
import { ALGOS } from "@/data/algorithms";
import { QUESTIONS, computeMatch, initialScores, type MatchScores } from "@/lib/recommend";
import { ArrowRight, RotateCcw } from "lucide-react";

export default function Recommender() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<MatchScores>(initialScores);
  const [result, setResult] = useState<string | null>(null);

  function choose(effect: (s: MatchScores) => void) {
    const next = { ...scores };
    effect(next);
    setScores(next);
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setResult(computeMatch(next));
    }
  }

  function reset() {
    setStep(0);
    setScores(initialScores());
    setResult(null);
  }

  function viewInExplorer() {
    if (!result) return;
    window.dispatchEvent(new CustomEvent("select-algo", { detail: result }));
    document.querySelector("#explorer")?.scrollIntoView({ behavior: "smooth" });
  }

  const algo = result ? ALGOS[result] : null;

  return (
    <section id="recommender" className="section-pad relative overflow-hidden">
      <SectionBackground variant="grid-scan" />
      <div className="container-px relative mx-auto max-w-[900px]">
        <SectionHeading
          tag="Interactive · Find your algorithm"
          title="Not sure which one fits your project?"
          align="center"
          lede="Answer three quick questions about your priorities and we'll match you to the algorithm from this explorer that best fits — using the same trilemma scores shown throughout."
        />

        <FadeUp delay={0.1}>
          <GlassCard className="mt-10 p-8">
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="mb-6 flex items-center gap-2">
                    {QUESTIONS.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 flex-1 rounded-full ${
                          i <= step ? "bg-accent" : "bg-ink-900/10"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-soft">
                    Question {step + 1} of {QUESTIONS.length}
                  </span>
                  <h3 className="mt-3 font-display text-[22px] text-ink-900">{QUESTIONS[step].q}</h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {QUESTIONS[step].options.map((opt) => (
                      <button
                        key={opt.label}
                        data-cursor-hover
                        onClick={() => choose(opt.effect)}
                        className="rounded-2xl border border-ink-900/10 bg-ink-900/[0.02] p-5 text-left transition-all duration-300 hover:border-accent/40 hover:bg-accent/[0.04]"
                      >
                        <div className="font-display text-[15px] text-ink-900">{opt.label}</div>
                        <div className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-500">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-soft">
                    Your match
                  </span>
                  <h3 className="mt-3 font-display text-3xl text-ink-900">{algo?.name}</h3>
                  <p className="mx-auto mt-4 max-w-lg text-[14px] leading-[1.7] text-ink-500">
                    {algo?.triExplain}
                  </p>
                  <div className="mx-auto mt-6 flex max-w-sm justify-center gap-6 border-t border-ink-900/10 pt-5 font-mono text-[11px] text-ink-500">
                    <span>Scalability {algo?.scores.scalability}/10</span>
                    <span>Security {algo?.scores.security}/10</span>
                    <span>Decentralisation {algo?.scores.decentralization}/10</span>
                  </div>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <MagneticButton onClick={viewInExplorer}>
                      See it in the explorer <ArrowRight size={15} />
                    </MagneticButton>
                    <MagneticButton variant="outline" onClick={reset}>
                      <RotateCcw size={14} /> Start over
                    </MagneticButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </FadeUp>
      </div>
    </section>
  );
}
