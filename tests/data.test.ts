import { describe, expect, it } from "vitest";
import { ALGOS, MATRIX_CHAINS, ORDER } from "@/data/algorithms";

const NO_TOKEN = "—";

describe("algorithms", () => {
  it("has the nine algorithms the site promises, in explorer order", () => {
    expect(ORDER).toHaveLength(9);
    expect(Object.keys(ALGOS)).toEqual(ORDER);
    for (const key of ORDER) expect(ALGOS[key].key).toBe(key);
  });

  it.each(ORDER)("%s has trilemma scores from 1 to 10", (key) => {
    for (const value of Object.values(ALGOS[key].scores)) {
      expect(Number.isInteger(value)).toBe(true);
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(10);
    }
  });

  it.each(ORDER)("%s has complete content", (key) => {
    const a = ALGOS[key];
    expect(a.tpsApprox).toBeGreaterThan(0);
    expect(a.blockTimeSec).toBeGreaterThan(0);
    expect(a.steps.length).toBeGreaterThanOrEqual(3);
    expect(a.advantages.length).toBeGreaterThanOrEqual(2);
    expect(a.disadvantages.length).toBeGreaterThanOrEqual(2);
    expect(a.chains.length).toBeGreaterThanOrEqual(1);
    const text = [a.name, a.short, a.def, a.formula, a.triExplain, ...a.steps, ...a.keyPoints, ...a.advantages, ...a.disadvantages];
    for (const t of text) expect(t.trim().length).toBeGreaterThan(0);
  });
});

describe("chain matrix", () => {
  it("uses only algorithms from the explorer", () => {
    for (const c of MATRIX_CHAINS) expect(ORDER, c.name).toContain(c.algo);
  });

  it("covers every algorithm", () => {
    for (const key of ORDER) expect(MATRIX_CHAINS.some((c) => c.algo === key), key).toBe(true);
  });

  it("has no duplicate chains or tickers", () => {
    const names = MATRIX_CHAINS.map((c) => c.name);
    const tickers = MATRIX_CHAINS.map((c) => c.ticker);
    expect(new Set(names).size).toBe(names.length);
    expect(new Set(tickers).size).toBe(tickers.length);
  });

  it("agrees with the explorer about every chain it lists", () => {
    for (const key of ORDER) {
      for (const chain of ALGOS[key].chains) {
        const entry = MATRIX_CHAINS.find((c) => c.name === chain.name);
        expect(entry, `${chain.name} is in the explorer but not the matrix`).toBeDefined();
        expect(entry!.algo, chain.name).toBe(key);
        // Chains without a token show a dash in the explorer and a short code in the heatmap.
        if (chain.ticker !== NO_TOKEN) expect(entry!.ticker, chain.name).toBe(chain.ticker);
      }
    }
  });
});
