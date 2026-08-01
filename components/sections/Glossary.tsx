"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { StaggerGrid, staggerItem } from "@/components/ui/RevealText";
import { GLOSSARY } from "@/data/content";
import SectionBackground from "@/components/ui/SectionBackground";
import {
  Server,
  UserCheck,
  Lock,
  GitFork,
  Scissors,
  Fuel,
  FileCode,
  Link2,
  Copy,
  Gauge,
  Inbox,
  Grid3x3,
} from "lucide-react";

const GLOSSARY_ICONS = [Server, UserCheck, Lock, GitFork, Scissors, Fuel, FileCode, Link2, Copy, Gauge, Inbox, Grid3x3];

export default function Glossary() {
  return (
    <section id="glossary" className="section-pad relative">
      <SectionBackground variant="data-descend" />
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHeading
          tag="Reference · Glossary"
          title="Terms worth keeping straight"
          lede="A quick reference for the vocabulary used throughout this explorer."
        />
        <StaggerGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
          {GLOSSARY.map((g, i) => {
            const Icon = GLOSSARY_ICONS[i % GLOSSARY_ICONS.length];
            return (
              <motion.div key={g.term} variants={staggerItem}>
                <GlassCard className="h-full p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-teal/25 bg-teal/[0.06]">
                      <Icon size={14} className="text-teal-soft" strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-[14px] text-accent-soft">{g.term}</span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.6] text-ink-400">{g.def}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
