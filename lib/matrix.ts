import { MATRIX_CHAINS, type MatrixChainItem } from "@/data/algorithms";

// Curated benchmark sets for the N×N heatmap.
export const TOP_12_NAMES = [
  "Bitcoin",
  "Ethereum",
  "Cardano",
  "Solana",
  "Arbitrum One",
  "Litecoin",
  "Polkadot",
  "EOS",
  "BNB Smart Chain",
  "XRP Ledger",
  "Chia",
  "Lightning Network",
];

export const L1_NAMES = [
  "Bitcoin",
  "Ethereum",
  "Cardano",
  "Solana",
  "Polkadot",
  "Avalanche",
  "EOS",
  "Tron",
  "BNB Smart Chain",
  "VeChain",
  "XRP Ledger",
  "Chia",
];

export type PresetFilter = "top12" | "l1" | "all";

/** The pair the comparator and the heatmap panel open on. */
export const DEFAULT_PAIR_NAMES: [string, string] = ["Bitcoin", "Ethereum"];

/** Position of a chain in MATRIX_CHAINS, looked up by name so reordering the data can't change it. */
export function chainIndex(name: string): number {
  const index = MATRIX_CHAINS.findIndex((c) => c.name === name);
  if (index === -1) throw new Error(`Unknown chain: ${name}`);
  return index;
}

export function defaultPairIndexes(): [number, number] {
  return [chainIndex(DEFAULT_PAIR_NAMES[0]), chainIndex(DEFAULT_PAIR_NAMES[1])];
}

export function defaultPair(): [MatrixChainItem, MatrixChainItem] {
  const [a, b] = defaultPairIndexes();
  return [MATRIX_CHAINS[a], MATRIX_CHAINS[b]];
}

export function heatmapChains(preset: PresetFilter): MatrixChainItem[] {
  if (preset === "top12") return MATRIX_CHAINS.filter((c) => TOP_12_NAMES.includes(c.name));
  if (preset === "l1") return MATRIX_CHAINS.filter((c) => L1_NAMES.includes(c.name));
  return MATRIX_CHAINS;
}

/** Catalog search: case-insensitive name match, optionally limited to one algorithm. */
export function filterCatalog(query: string, algo: string | null): MatrixChainItem[] {
  const q = query.trim().toLowerCase();
  return MATRIX_CHAINS.filter(
    (c) => c.name.toLowerCase().includes(q) && (algo ? c.algo === algo : true)
  );
}
