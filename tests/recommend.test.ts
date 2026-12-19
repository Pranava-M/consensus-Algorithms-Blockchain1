import { describe, expect, it } from "vitest";
import { ALGOS, ORDER } from "@/data/algorithms";
import {
  PERMISSIONED_DESIGNS,
  QUESTIONS,
  computeMatch,
  initialScores,
  rankAlgorithms,
  recommend,
} from "@/lib/recommend";

// Every way through the three questions: [priority, validators, energy].
const PATHS: number[][] = [];
for (let p = 0; p < QUESTIONS[0].options.length; p++)
  for (let v = 0; v < QUESTIONS[1].options.length; v++)
    for (let e = 0; e < QUESTIONS[2].options.length; e++) PATHS.push([p, v, e]);

const describePath = ([p, v, e]: number[]) =>
  [QUESTIONS[0].options[p].label, QUESTIONS[1].options[v].label, QUESTIONS[2].options[e].label].join(" / ");

const ANYONE = 0;
const KNOWN_SET = 1;
const LOW_ENERGY = 0;

describe("recommender questions", () => {
  it("has three questions with distinct answers", () => {
    expect(QUESTIONS).toHaveLength(3);
    for (const q of QUESTIONS) {
      const labels = q.options.map((o) => o.label);
      expect(new Set(labels).size).toBe(labels.length);
    }
    expect(PATHS).toHaveLength(12);
  });

  it("starts every quiz from the same neutral scores", () => {
    const a = initialScores();
    a.security += 10;
    expect(initialScores()).toEqual({
      scalability: 1,
      security: 1,
      decentralization: 1,
      permissioned: 0,
      lowEnergy: 0,
    });
  });
});

describe("recommender answers", () => {
  it.each(PATHS.map((path) => [describePath(path), path]))("%s gives an algorithm from the explorer", (_, path) => {
    expect(ORDER).toContain(recommend(path as number[]));
  });

  it.each(PATHS.filter((p) => p[1] === KNOWN_SET).map((path) => [describePath(path), path]))(
    "%s recommends a design built for a known validator set",
    (_, path) => {
      expect(PERMISSIONED_DESIGNS).toContain(recommend(path as number[]));
    }
  );

  it.each(PATHS.filter((p) => p[1] === ANYONE).map((path) => [describePath(path), path]))(
    "%s recommends an open, permissionless design",
    (_, path) => {
      expect(PERMISSIONED_DESIGNS).not.toContain(recommend(path as number[]));
    }
  );

  it.each(PATHS.filter((p) => p[2] === LOW_ENERGY).map((path) => [describePath(path), path]))(
    "%s never recommends Proof of Work",
    (_, path) => {
      expect(recommend(path as number[])).not.toBe("pow");
    }
  );

  it("matches the textbook answers for open networks", () => {
    expect(recommend([1, ANYONE, 1])).toBe("pow"); // security first, energy no object
    expect(recommend([0, ANYONE, 1])).toBe("poh"); // raw speed
    expect(recommend([2, ANYONE, LOW_ENERGY])).toBe("pospace"); // decentralised and green
    expect(recommend([1, ANYONE, LOW_ENERGY])).toBe("pos"); // secure and green
  });

  it("gives the same answer every time", () => {
    for (const path of PATHS) expect(recommend(path)).toBe(recommend(path));
  });
});

describe("ranking", () => {
  it("ranks all nine algorithms, best first", () => {
    const ranked = rankAlgorithms(initialScores());
    expect(ranked.map((r) => r.key).sort()).toEqual([...ORDER].sort());
    for (let i = 1; i < ranked.length; i++) expect(ranked[i - 1].value).toBeGreaterThanOrEqual(ranked[i].value);
  });

  it("breaks ties by the explorer's order", () => {
    const flat = { scalability: 0, security: 0, decentralization: 0, permissioned: 0, lowEnergy: 0 };
    const ranked = rankAlgorithms(flat);
    const tied = ranked.filter((r) => r.value === ranked[0].value).map((r) => r.key);
    expect(tied).toEqual(ORDER.filter((k) => tied.includes(k)));
    expect(computeMatch(flat)).toBe(tied[0]);
  });

  it("only lists permissioned designs that exist", () => {
    for (const key of PERMISSIONED_DESIGNS) expect(ALGOS[key]).toBeDefined();
  });
});
