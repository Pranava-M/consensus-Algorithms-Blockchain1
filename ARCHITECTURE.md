# Architecture

Consensus Explorer is a single statically rendered Next.js page. All content is typed data; the
sections read it, and the two interactive tools (the recommender and the chain matrix) run their
logic from small pure modules in `lib/`, so the same code is used by the page and by the tests.

```mermaid
flowchart LR
  subgraph data["data/ (typed content)"]
    algos["algorithms.ts<br/>9 algorithms, scores, chains, matrix chains"]
    content["content.ts<br/>attacks, case studies, FAQ, glossary, nav links"]
  end
  subgraph lib["lib/ (pure logic)"]
    rec["recommend.ts<br/>questions and scoring"]
    mat["matrix.ts<br/>presets, default pair, search"]
  end
  subgraph page["app/page.tsx (one page)"]
    explorer[Explorer]
    compare[Compare]
    matrix[Matrix]
    recommender[Recommender]
    other["Hero, Trilemma, Layers,<br/>Case studies, FAQ, Glossary"]
  end
  algos --> rec & mat & explorer & compare
  content --> other
  rec --> recommender
  mat --> matrix
  recommender -- "select-algo event" --> explorer
```

| Path | Responsibility |
| --- | --- |
| `app/` | Layout, metadata, the page, `robots.txt`, sitemap and the generated share image |
| `components/sections/` | One component per page section |
| `components/ui/`, `components/layout/` | Shared visual pieces: cards, radar chart, diagrams, navbar, smooth scroll, cursor |
| `components/three/` | The 3D object in the hero (React Three Fiber) |
| `data/algorithms.ts` | The nine algorithms (mechanism, metrics, trilemma scores, chains) and the 24 chains in the matrix |
| `data/content.ts` | Everything else the page says |
| `lib/recommend.ts` | The recommender's three questions and how answers are scored |
| `lib/matrix.ts` | Heatmap presets, the comparator's default pair (looked up by name) and catalog search |
| `scripts/ci-tests.mjs`, `scripts/test-report.mjs` | CI test runner: reruns, flaky-test classification, coverage gate, PR report |

## How the recommender scores

Each answer adds weight to one side of the trilemma. Every algorithm's score is its trilemma scores
multiplied by those weights, then adjusted:

- **Validator set.** A known, vetted set adds 12 to designs built for one (PBFT, PoA, PoET) and takes 6
  from open designs. An open network takes 6 from the permissioned designs.
- **Energy.** "As close to zero as possible" takes 14 from Proof of Work.

The highest score wins; ties go to the algorithm that comes first in the explorer. The tests run all
12 answer paths and check that a known validator set always gets a permissioned design, an open network
always gets an open one, and a low-energy answer never gets Proof of Work.

## CI

```mermaid
flowchart LR
  push[Push or pull request] --> tests & build
  subgraph tests["tests job"]
    run1["Run all tests<br/>with coverage"] --> failed{Any failures?}
    failed -- yes --> rerun["Rerun failing files<br/>up to 2 times,<br/>keep every attempt"] --> classify
    failed -- no --> classify["Classify: passed,<br/>flaky, failed"]
    classify --> report["Job summary +<br/>one PR comment"]
    classify --> gate{"Failed every time,<br/>low coverage<br/>or crashed?"}
  end
  subgraph build["build job"]
    tsc[Type check] --> nb[Production build] --> audit[Security audit] --> smoke["Smoke test in Chromium<br/>desktop and phone"]
  end
  gate -- yes --> blocked[❌ Blocked]
  gate -- no --> pass[✅ Passing, flaky tests listed]
```

Every attempt's JUnit report, the coverage report and the smoke-test report are uploaded as
artifacts, so a failure can be read after the run. The coverage minimums live in
`coverage-thresholds.json`, used by both Vitest and the report.
