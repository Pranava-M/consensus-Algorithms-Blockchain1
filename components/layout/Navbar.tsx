"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/content";
import MagneticButton from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#intro");
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => !!el
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "container-px mx-auto flex max-w-[1400px] items-center justify-between py-4 transition-all duration-500",
          scrolled ? "mt-3" : "mt-0"
        )}
      >
        <div
          className={cn(
            "flex w-full items-center justify-between rounded-full px-5 py-3 transition-all duration-500",
            scrolled ? "glass shadow-[0_8px_30px_-12px_rgba(28,26,21,0.25)]" : "bg-transparent"
          )}
        >
          <a href="#top" data-cursor-hover className="flex items-center gap-2 font-display text-[15px] font-semibold tracking-tight text-ink-900">
            consensus<span className="text-accent">::</span>explorer
          </a>

          <nav className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor-hover
                    className={cn(
                      "relative rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors",
                      active === link.href ? "text-ink-900" : "text-ink-500 hover:text-ink-700"
                    )}
                  >
                    {active === link.href && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-ink-900/[0.08]"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <MagneticButton
              variant="outline"
              className="!px-5 !py-2.5 text-[12px]"
              onClick={() => document.querySelector("#explorer")?.scrollIntoView({ behavior: "smooth" })}
            >
              Launch explorer
            </MagneticButton>
          </div>

          <button
            aria-label="Toggle menu"
            className="rounded-full p-2 text-ink-700 lg:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="container-px mx-auto mt-2 max-w-[1400px] lg:hidden"
        >
          <div className="glass flex flex-col gap-1 rounded-3xl p-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-mono text-[12px] uppercase tracking-wide text-ink-500 hover:bg-ink-900/5 hover:text-ink-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
