# Consensus Explorer — Consensus Algorithms in Blockchain

An interactive, animated guide to how blockchains agree on a single history. It turns a long-form article on
blockchain consensus into an explorable site: pick an algorithm, compare trade-offs, and see how real networks
use each approach.


**Live site:** [consensus-algorithms-blockchain.vercel.app](https://consensus-algorithms-blockchain.vercel.app/)


## What it covers

- **Nine consensus algorithms** — Proof of Work, Proof of Stake, Delegated PoS, PBFT/BFT, Proof of Authority, Proof of History, Proof of Burn, Proof of Elapsed Time and Proof of Space & Time — each with how it works, strengths, weaknesses and the chains that use it.
- **Algorithm Explorer** — switch between algorithms and see each one scored on the trilemma — security, decentralisation and scalability.
- **The blockchain trilemma** and six attack vectors, including 51%, Sybil and eclipse attacks.
- **Comparison charts** of throughput and block time, scaling layers and techniques, and an algorithm matrix.
- **Case studies** — The DAO, The Merge, Solana's outages and others — plus an FAQ and glossary.

All content lives in typed data files (`data/algorithms.ts`, `data/content.ts`), separate from the presentation.

## Built with

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS |
| Motion | Framer Motion, GSAP with ScrollTrigger, Lenis smooth scrolling |
| 3D | React Three Fiber (Three.js) |
| SEO | Sitemap, robots.txt, dynamic Open Graph image, JSON-LD structured data |

Animations respect the reduced-motion setting, and the particle canvas pauses when it is off-screen.

## Getting started

Requires Node.js 18.18 or newer.

```bash
git clone https://github.com/Pranava-M/consensus-Algorithms-Blockchain1.git
cd consensus-Algorithms-Blockchain1
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

The first build needs an internet connection so `next/font` can download the fonts; after that they are
self-hosted.

## Project structure

```text
app/                  App Router entry: layout, page, metadata, sitemap, Open Graph image
components/
  layout/             Navbar, footer, smooth scroll, custom cursor, scroll progress, loader
  ui/                 Reusable pieces: glass and tilt cards, radar chart, accordion, counters
  sections/           One component per page section
  three/              The 3D object in the hero
data/                 algorithms.ts and content.ts — all article content, typed
lib/                  Recommender scoring, matrix presets and shared helpers
scripts/              CI test runner and its report (reruns, flaky-test detection, PR comment)
tests/                Unit tests (Vitest); tests/smoke has the browser smoke test (Playwright)
```

How the pieces fit together, and how CI decides pass or fail, is in [ARCHITECTURE.md](ARCHITECTURE.md).
Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Tests

```bash
npm test                 # 85 unit tests
npm run test:coverage    # the same, with the coverage report and minimums
npm run build && npm run test:smoke   # production build checked in Chromium, desktop and phone
```

- **Unit tests** cover every answer path through the recommender, the algorithm and chain data
  (scores, content, and that the explorer and the matrix agree), the matrix presets, navigation links
  and the CI runner itself. Coverage of `lib/`, `data/` and the runner is 100%; CI fails below 90% of lines.
- **Smoke test** starts the production build and checks, at 1366 px and on a phone: no script or console
  errors, all nine algorithms on the page, every menu link has its section, no sideways scrolling, the
  recommender and the comparator in the real interface, and that `robots.txt`, the sitemap and the
  share image are served.

### How CI treats failures

Inspired by FlakeGuard's approach to CI reliability, `scripts/ci-tests.mjs` runs the suite once,
then reruns only the files with failures, up to twice, keeping every attempt:

| What happened | Result |
| --- | --- |
| Passed first time | ✅ Passed |
| Failed, then passed on a rerun | ⚠️ **Flaky**: doesn't block, but is listed so it gets fixed |
| Failed on every attempt | ❌ Blocks the pull request |
| Coverage below the minimum, or the run crashed | ❌ Blocks the pull request |

The report goes to the job summary and to one comment on the pull request, which is updated in place
on every run. Errors that differ only in numbers are grouped, so one cause shows up once.

---

### Author

**Pranav Machireddy** — B.Tech Computer Science and Engineering, Amrita Vishwa Vidyapeetham  
[Portfolio](https://pranav-machireddy.netlify.app) · [LinkedIn](https://www.linkedin.com/in/pranav-machireddy-554163311) · [GitHub](https://github.com/Pranava-M)
