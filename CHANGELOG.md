# Changelog

## 1.1.0 (19 December 2026)

Reliable CI and the bugs it found, following the approach of FlakeGuard (reruns that keep every
attempt, flaky tests shown but not blocking, a coverage gate and a smoke test of what ships).

### Fixed
- The recommender suggested **Proof of Work** to someone who wants a known, vetted validator set
  (decentralisation first, energy no object): PoW and PBFT tied and PoW won by list order. A known
  validator set now counts against open designs, just as an open network counts against permissioned ones (#6).
- The pairwise comparator and the heatmap panel opened on **Bitcoin vs Lightning Network** instead of
  Bitcoin vs Ethereum: the default pair was picked by list position. It is now looked up by name (#3).
- The explorer listed **"Counterparty (XCP)"** next to its XCP ticker and under a different name from
  the chain matrix (#4).
- The trilemma radar chart used `height="auto"` on its `<svg>`, which is not a valid attribute value
  and logged an error in the browser console on every visit. The height is now set in CSS (#5).

### Added
- 85 unit tests (Vitest): all 12 recommender answer paths, data integrity, matrix presets, navigation
  links and the CI runner. 100% coverage of `lib/`, `data/` and the runner; CI fails below 90% of lines.
- `scripts/ci-tests.mjs`: reruns failing test files up to twice, keeps every attempt, reports flaky
  tests without blocking on them, groups errors by kind and posts one pull request comment that is
  updated on every run.
- Browser smoke test (Playwright) of the production build at desktop and phone width.
- `ARCHITECTURE.md` and this changelog.

### Changed
- The recommender and matrix logic moved from the components into `lib/recommend.ts` and `lib/matrix.ts`.
- Catalog search ignores spaces around the search text.
