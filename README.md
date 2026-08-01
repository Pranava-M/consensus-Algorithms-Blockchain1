# Consensus Explorer (Light / Paper theme)

An Awwwards-quality, interactive rebuild of the "Consensus Algorithms in Blockchain" article —
built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion,
GSAP + ScrollTrigger, Lenis, and React Three Fiber — **kept in your original cream/paper
editorial background and colour palette**, with the full animation system layered on top.

Palette preserved exactly from the original file: background `#f2ede3`, panel `#faf7ef`,
ink `#1c1a15`, accent (rust) `#a8371f`, and teal `#1f4d3d` — plus the original `Fraunces` serif
display font, `Inter` body font, and `JetBrains Mono` for data/labels.

All original article content (9 consensus algorithms, the trilemma, attack vectors, layers/scaling
techniques, case studies, FAQ, glossary, and references) is preserved in `data/algorithms.ts` and
`data/content.ts` — the redesign only changes presentation, not the underlying facts.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The dev server needs an internet connection the first time it runs,
since `next/font` fetches Inter, Space Grotesk, and JetBrains Mono from Google Fonts at build time
(fonts are then self-hosted/cached by Next.js — no runtime calls to Google after that).

## Production build

```bash
npm run build
npm run start
```

## Project structure

```
app/                  # App Router entry (layout, page, globals.css)
components/
  layout/             # Navbar, Footer, SmoothScroll (Lenis), CustomCursor, ScrollProgress, PageLoader
  ui/                 # Reusable primitives: GlassCard, MagneticButton, TiltCard, RevealText,
                      # AnimatedCounter, Marquee, RadarChart, Accordion, SectionHeading
  sections/           # One component per page section (Hero, Explorer, Compare, Layers, Matrix,
                      # Testimonials, Pricing, FAQ, Glossary, CTA, TrilemmaBento, TrustedBy, Features)
  three/              # HeroScene.tsx — the decorative R3F wireframe object in the hero
data/                 # algorithms.ts + content.ts — every fact from the original article, typed
lib/                  # cn() className helper
```

## Section → original-content map

| Requested section   | What it actually contains here                                      |
| -------------------- | --------------------------------------------------------------------- |
| Trusted by brands    | Infinite marquee of every real chain covered, tagged by algorithm    |
| Features             | "What is consensus", generic flow, cryptocurrency variants table      |
| Interactive bento     | Trilemma pillars + the 6 attack vectors (51%, Sybil, Eclipse, etc.)   |
| Showcase              | The core interactive Algorithm Explorer (chip-select, 9 algorithms)  |
| Testimonials          | 4 real-world case studies (The DAO, The Merge, Solana outages, etc.) reframed as field notes, voiced by role rather than a named person |
| Pricing               | 3 "trade-off tiers" (Max Trust / Balanced Core / Max Throughput) that visualize the same trilemma scores as pricing-style plans |
| FAQ                   | The actual interview-style Q&A from the original article              |
| CTA                   | Scrolls back to the Explorer / FAQ                                    |

Two extra sections beyond the requested list — **Compare** (TPS/block-time bar charts) and
**Layers/Matrix/Glossary** — were kept because dropping them would have meant losing real content
from the source article.

## What changed in this pass (bug fixes + real upgrades)

This wasn't just re-styling — several things were actually broken or under-delivering on the
original brief, found and fixed:

- **Scroll driver bug (real):** `SmoothScroll` was running Lenis's RAF loop *twice* — once via a
  manual `requestAnimationFrame`, once via `gsap.ticker` — with the GSAP ticker callback never
  cleaned up on unmount. In dev (React Strict Mode double-invoke) this stacked duplicate scroll
  drivers, which is almost certainly why scroll-linked animation felt janky. Fixed to a single
  `gsap.ticker`-driven loop with proper teardown.
- **Invisible mouse-glow bug (real):** the cursor's ambient glow used `mix-blend-screen`, which only
  *lightens* — on a light cream background that washes out to essentially invisible. Switched to
  `mix-blend-multiply` so it actually reads.
- **Tilt-card glare bug (real):** `TiltCard`'s glare relied on a Tailwind `group-hover` class from
  an *ancestor* element that wasn't present in every usage (e.g. the Layers/Scaling cards), so the
  hover glare silently never fired there. Rewritten to track its own hover state internally.
- **GSAP + ScrollTrigger was previously decorative only** (just syncing Lenis) — added a genuine
  `ScrollParallax` component doing real scroll-scrubbed parallax (not CSS-loop) on the hero blobs
  and 3D object, each at a different depth/speed.
- **Missing "floating particles" from the brief** — added a lightweight canvas-based `ParticleField`
  (IntersectionObserver + reduced-motion aware, pauses off-screen for performance).
- **Cursor upgrade** — added velocity-based squash/stretch so the dot elongates in its direction of
  travel and snaps back at rest.
- **SEO** — added `sitemap.ts`, `robots.ts`, a dynamic Open Graph image (`opengraph-image.tsx` via
  `next/og`), JSON-LD structured data, and a proper favicon — none of this existed before despite
  being in the brief's requirements.

All of the above was verified with a clean `npm run build` (production build + static prerender of
every route) before packaging.


## Project link

```bash
https://consensus-algorithms-blockchain.vercel.app/
```
