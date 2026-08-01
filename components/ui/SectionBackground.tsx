"use client";

import { useEffect, useRef } from "react";

type Variant = "orbit" | "network" | "chain-flow" | "data-descend" | "grid-scan";

const ACCENT = "168,55,31";
const TEAL = "31,77,61";
const INK = "28,26,21";

export default function SectionBackground({
  variant,
  className,
}: {
  variant: Variant;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;
    let visible = true;
    let t = 0;

    // Per-variant state, lazily built on resize/init.
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    let blocks: { x: number; y: number; vx: number; size: number; hue: string }[] = [];
    let drops: { x: number; y: number; vy: number; len: number }[] = [];

    function resize() {
      const parent = canvas!.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      resize();
      if (variant === "network") {
        nodes = Array.from({ length: 22 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.1,
          vy: (Math.random() - 0.5) * 0.1,
        }));
      } else if (variant === "chain-flow") {
        blocks = Array.from({ length: 8 }, (_, i) => ({
          x: (i / 8) * (width + 200) - 100,
          y: height * (0.3 + Math.random() * 0.4),
          vx: 0.15,
          size: 18 + Math.random() * 10,
          hue: i % 2 === 0 ? ACCENT : TEAL,
        }));
      } else if (variant === "data-descend") {
        drops = Array.from({ length: 26 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height - height,
          vy: 0.4 + Math.random() * 0.6,
          len: 14 + Math.random() * 22,
        }));
      }
    }

    function drawOrbit() {
      const cx = width / 2;
      const cy = height / 2;
      const rings = [0.28, 0.4, 0.5];
      ctx!.clearRect(0, 0, width, height);
      rings.forEach((f, i) => {
        const r = Math.min(width, height) * f;
        ctx!.beginPath();
        ctx!.ellipse(cx, cy, r, r * 0.42, (t * (0.05 + i * 0.02)) % (Math.PI * 2), 0, Math.PI * 2);
        ctx!.strokeStyle = `rgba(${i % 2 === 0 ? ACCENT : TEAL},0.06)`;
        ctx!.lineWidth = 1;
        ctx!.stroke();
      });
      for (let i = 0; i < 5; i++) {
        const angle = t * 0.006 + (i / 5) * Math.PI * 2;
        const r = Math.min(width, height) * 0.4;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r * 0.42;
        ctx!.beginPath();
        ctx!.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${INK},0.14)`;
        ctx!.fill();
      }
    }

    function drawNetwork() {
      ctx!.clearRect(0, 0, width, height);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx!.strokeStyle = `rgba(${INK},${(1 - d / 130) * 0.07})`;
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
        ctx!.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${INK},0.14)`;
        ctx!.fill();
      }
    }

    function drawChainFlow() {
      ctx!.clearRect(0, 0, width, height);
      for (const b of blocks) {
        b.x += b.vx;
        if (b.x > width + 100) b.x = -100;
      }
      blocks
        .slice()
        .sort((a, b2) => a.x - b2.x)
        .forEach((b, i, arr) => {
          if (i > 0) {
            const prev = arr[i - 1];
            ctx!.strokeStyle = `rgba(${INK},0.06)`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(prev.x + prev.size, prev.y);
            ctx!.lineTo(b.x - b.size, b.y);
            ctx!.stroke();
          }
          ctx!.strokeStyle = `rgba(${b.hue},0.09)`;
          ctx!.lineWidth = 1.4;
          ctx!.strokeRect(b.x - b.size / 2, b.y - b.size / 2, b.size, b.size);
        });
    }

    function drawDataDescend() {
      ctx!.clearRect(0, 0, width, height);
      for (const d of drops) {
        d.y += d.vy;
        if (d.y - d.len > height) {
          d.y = -20;
          d.x = Math.random() * width;
        }
        const grad = ctx!.createLinearGradient(d.x, d.y - d.len, d.x, d.y);
        grad.addColorStop(0, `rgba(${TEAL},0)`);
        grad.addColorStop(1, `rgba(${TEAL},0.12)`);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = 1.2;
        ctx!.beginPath();
        ctx!.moveTo(d.x, d.y - d.len);
        ctx!.lineTo(d.x, d.y);
        ctx!.stroke();
      }
    }

    function drawGridScan() {
      ctx!.clearRect(0, 0, width, height);
      const gap = 34;
      ctx!.strokeStyle = `rgba(${INK},0.035)`;
      ctx!.lineWidth = 1;
      for (let x = 0; x < width; x += gap) {
        ctx!.beginPath();
        ctx!.moveTo(x, 0);
        ctx!.lineTo(x, height);
        ctx!.stroke();
      }
      for (let y = 0; y < height; y += gap) {
        ctx!.beginPath();
        ctx!.moveTo(0, y);
        ctx!.lineTo(width, y);
        ctx!.stroke();
      }
      const scanY = ((t * 0.4) % (height + 120)) - 60;
      const grad = ctx!.createLinearGradient(0, scanY - 60, 0, scanY + 60);
      grad.addColorStop(0, `rgba(${ACCENT},0)`);
      grad.addColorStop(0.5, `rgba(${ACCENT},0.05)`);
      grad.addColorStop(1, `rgba(${ACCENT},0)`);
      ctx!.fillStyle = grad;
      ctx!.fillRect(0, scanY - 60, width, 120);
    }

    function step() {
      if (!visible || prefersReduced) {
        rafId = requestAnimationFrame(step);
        return;
      }
      t += 1;
      switch (variant) {
        case "orbit":
          drawOrbit();
          break;
        case "network":
          drawNetwork();
          break;
        case "chain-flow":
          drawChainFlow();
          break;
        case "data-descend":
          drawDataDescend();
          break;
        case "grid-scan":
          drawGridScan();
          break;
      }
      rafId = requestAnimationFrame(step);
    }

    init();
    if (prefersReduced) {
      // Draw a single static frame so the layout still gets subtle texture.
      switch (variant) {
        case "orbit":
          drawOrbit();
          break;
        case "network":
          drawNetwork();
          break;
        case "chain-flow":
          drawChainFlow();
          break;
        case "data-descend":
          drawDataDescend();
          break;
        case "grid-scan":
          drawGridScan();
          break;
      }
    } else {
      rafId = requestAnimationFrame(step);
    }

    const ro = new ResizeObserver(() => init());
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className ?? "pointer-events-none absolute inset-0"}
    />
  );
}
