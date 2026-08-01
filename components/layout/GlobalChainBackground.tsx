"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number };
type Glyph = { x: number; y: number; vy: number; life: number; maxLife: number; hex: string };

const HEX_CHARS = "0123456789abcdef";

function randomHex(len: number) {
  let s = "";
  for (let i = 0; i < len; i++) s += HEX_CHARS[Math.floor(Math.random() * 16)];
  return s;
}

/**
 * A subtle, full-page, fixed-position network animation: drifting nodes that link
 * into a peer-to-peer mesh when close, plus occasional floating "block" glyphs with
 * flickering hex content — a blockchain-specific motif rather than generic particles.
 * Sits behind all page content at very low opacity so it never competes with text.
 */
export default function GlobalChainBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let nodes: Node[] = [];
    let glyphs: Glyph[] = [];
    let rafId = 0;
    let paused = document.hidden;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      resize();
      const count = width < 768 ? 16 : 28;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
      }));
      glyphs = Array.from({ length: 5 }, () => spawnGlyph());
    }

    function spawnGlyph(): Glyph {
      return {
        x: Math.random() * width,
        y: height + 40 + Math.random() * height * 0.5,
        vy: -0.12 - Math.random() * 0.15,
        life: 0,
        maxLife: 600 + Math.random() * 400,
        hex: randomHex(6),
      };
    }

    const LINK_DIST = width < 768 ? 110 : 160;

    function step() {
      if (paused) {
        rafId = requestAnimationFrame(step);
        return;
      }
      ctx!.clearRect(0, 0, width, height);

      // Drift + wrap nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      // Connect nearby nodes — the P2P network motif
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DIST) {
            const o = (1 - d / LINK_DIST) * 0.1;
            ctx!.strokeStyle = `rgba(28,26,21,${o})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(28,26,21,0.16)";
        ctx!.fill();
      }

      // Floating block glyphs — small hex-labeled squares drifting upward
      for (const g of glyphs) {
        g.y += g.vy;
        g.life += 1;
        const fadeIn = Math.min(g.life / 60, 1);
        const fadeOut = Math.min((g.maxLife - g.life) / 60, 1);
        const o = Math.max(0, Math.min(fadeIn, fadeOut)) * 0.14;

        if (g.life % 90 === 0) g.hex = randomHex(6);

        ctx!.strokeStyle = `rgba(168,55,31,${o})`;
        ctx!.lineWidth = 1;
        ctx!.strokeRect(g.x - 16, g.y - 11, 32, 22);
        ctx!.fillStyle = `rgba(28,26,21,${o * 1.4})`;
        ctx!.font = "9px var(--font-jetbrains), monospace";
        ctx!.textAlign = "center";
        ctx!.fillText(g.hex, g.x, g.y + 3);
      }
      glyphs = glyphs.filter((g) => g.life < g.maxLife).concat(
        glyphs.length < 5 && Math.random() < 0.004 ? [spawnGlyph()] : []
      );

      rafId = requestAnimationFrame(step);
    }

    init();
    rafId = requestAnimationFrame(step);

    function handleResize() {
      resize();
    }
    function handleVisibility() {
      paused = document.hidden;
    }
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
