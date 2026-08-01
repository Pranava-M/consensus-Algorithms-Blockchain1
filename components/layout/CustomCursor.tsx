"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);

  const springX = useSpring(cx, { damping: 30, stiffness: 350, mass: 0.4 });
  const springY = useSpring(cy, { damping: 30, stiffness: 350, mass: 0.4 });

  // Ambient glow trails further behind for a softer, slower-drifting halo.
  const glowX = useSpring(cx, { damping: 40, stiffness: 90, mass: 0.8 });
  const glowY = useSpring(cy, { damping: 40, stiffness: 90, mass: 0.8 });

  // Velocity-based squash/stretch: the dot elongates along its direction of travel
  // and snaps back to a circle at rest — a small but very "alive" premium touch.
  const prevX = useRef(0);
  const prevY = useRef(0);
  const velocityX = useTransform(springX, (latest) => {
    const prev = prevX.current;
    prevX.current = latest;
    return latest - prev;
  });
  const velocityY = useTransform(springY, (latest) => {
    const prev = prevY.current;
    prevY.current = latest;
    return latest - prev;
  });
  const speed = useTransform([velocityX, velocityY], ([vx, vy]: number[]) =>
    Math.min(Math.hypot(vx, vy) / 14, 1)
  );
  const stretch = useSpring(speed, { damping: 18, stiffness: 220 });
  const angle = useTransform([velocityX, velocityY], ([vx, vy]: number[]) =>
    Math.hypot(vx, vy) > 0.4 ? (Math.atan2(vy, vx) * 180) / Math.PI : 0
  );
  const smoothAngle = useSpring(angle, { damping: 20, stiffness: 200 });
  const scaleX = useTransform(stretch, (s) => 1 + s * 0.6);
  const scaleY = useTransform(stretch, (s) => 1 - s * 0.25);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || prefersReduced) return;
    setEnabled(true);

    function handleMove(e: MouseEvent) {
      cx.set(e.clientX);
      cy.set(e.clientY);
    }
    function handleOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("a,button,[data-cursor-hover]"));
    }
    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
    };
  }, [cx, cy]);

  if (!enabled) return null;

  return (
    <>
      {/* Ambient glow that trails the cursor — multiply blend so it actually reads
          against a light background (screen-blend only lightens, which washes out
          to invisible on a pale cream page). */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] h-[420px] w-[420px] rounded-full mix-blend-multiply"
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(168,55,31,0.10) 0%, rgba(31,77,61,0.06) 45%, transparent 70%)",
        }}
      />
      {/* Precise dot — pure white + mix-blend-difference guarantees it stays visible
          whether it's sitting over the light page or a dark chip/button. */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[61] rounded-full border border-white/60 mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          rotate: smoothAngle,
          scaleX,
          scaleY,
        }}
        animate={{
          width: hovering ? 56 : 18,
          height: hovering ? 56 : 18,
          backgroundColor: hovering ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.9)",
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  );
}
