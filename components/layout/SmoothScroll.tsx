"use client";

import { useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setReady(true);
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    // Keep GSAP's ScrollTrigger in sync with Lenis's virtual scroll position.
    lenis.on("scroll", ScrollTrigger.update);

    // Single source of truth for the RAF loop — GSAP's ticker drives Lenis directly.
    // (Running a second manual requestAnimationFrame loop alongside this double-drives
    // Lenis's internal clock and is the classic cause of jittery scroll-linked animation.)
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Let ScrollTrigger recompute pinning/offsets once the smooth scroller is live.
    ScrollTrigger.refresh();
    setReady(true);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return <div data-lenis-ready={ready}>{children}</div>;
}
