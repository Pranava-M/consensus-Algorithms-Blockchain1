"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Moves its children vertically as the user scrolls past the wrapping element,
 * scrubbed directly to scroll position via GSAP ScrollTrigger (not a fixed-duration
 * tween) — so it stays perfectly in sync with Lenis's virtual scroll, including on
 * fast flicks or trackpad momentum.
 */
export default function ScrollParallax({
  children,
  speed = 0.3,
  className,
}: {
  children: ReactNode;
  /** Positive = moves slower than scroll (recedes), negative = moves faster (approaches). */
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: () => window.innerHeight * speed * -1,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    });

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
    </div>
  );
}
