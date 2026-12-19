import { describe, expect, it } from "vitest";
import { MATRIX_CHAINS } from "@/data/algorithms";
import {
  DEFAULT_PAIR_NAMES,
  L1_NAMES,
  TOP_12_NAMES,
  chainIndex,
  defaultPair,
  defaultPairIndexes,
  filterCatalog,
  heatmapChains,
} from "@/lib/matrix";

describe("heatmap presets", () => {
  it("shows all twelve benchmark chains", () => {
    expect(TOP_12_NAMES).toHaveLength(12);
    expect(heatmapChains("top12").map((c) => c.name).sort()).toEqual([...TOP_12_NAMES].sort());
  });

  it("shows twelve layer-1 chains under L1", () => {
    const chains = heatmapChains("l1");
    expect(chains.map((c) => c.name).sort()).toEqual([...L1_NAMES].sort());
    for (const c of chains) expect(c.layer.startsWith("L1"), c.name).toBe(true);
  });

  it("shows every chain under All", () => {
    expect(heatmapChains("all")).toEqual(MATRIX_CHAINS);
  });
});

describe("default pair", () => {
  it("opens on Bitcoin vs Ethereum", () => {
    expect(defaultPair().map((c) => c.name)).toEqual(["Bitcoin", "Ethereum"]);
    expect(DEFAULT_PAIR_NAMES).toEqual(["Bitcoin", "Ethereum"]);
    const [a, b] = defaultPairIndexes();
    expect(MATRIX_CHAINS[a].name).toBe("Bitcoin");
    expect(MATRIX_CHAINS[b].name).toBe("Ethereum");
  });

  it("finds chains by name and rejects unknown ones", () => {
    expect(MATRIX_CHAINS[chainIndex("Solana")].name).toBe("Solana");
    expect(() => chainIndex("Not A Chain")).toThrow("Unknown chain");
  });
});

describe("catalog search", () => {
  it("matches names in any case and ignores surrounding spaces", () => {
    expect(filterCatalog("  bitCOIN ", null).map((c) => c.name)).toContain("Bitcoin");
  });

  it("filters by algorithm", () => {
    const pos = filterCatalog("", "pos");
    expect(pos.length).toBeGreaterThan(0);
    for (const c of pos) expect(c.algo).toBe("pos");
  });

  it("combines the search and the algorithm filter", () => {
    expect(filterCatalog("bitcoin", "pos")).toEqual([]);
    expect(filterCatalog("", null)).toEqual(MATRIX_CHAINS);
  });
});
