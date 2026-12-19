import { ALGOS, ORDER } from "@/data/algorithms";

/** Weights built up from the user's answers. */
export type MatchScores = {
  scalability: number;
  security: number;
  decentralization: number;
  /** 1 = a known, vetted validator set; 0 = anyone may validate. */
  permissioned: number;
  /** 1 = energy cost should be as close to zero as possible. */
  lowEnergy: number;
};

export type Question = {
  q: string;
  options: { label: string; sub: string; effect: (scores: MatchScores) => void }[];
};

/** Designs that suit a known, vetted validator set. */
export const PERMISSIONED_DESIGNS = ["pbft", "poa", "poet"];

/** How strongly the validator-set answer pulls towards or away from permissioned designs. */
const FIT_BONUS = 12;
const MISFIT_PENALTY = 6;
const HIGH_ENERGY_PENALTY = 14;

export const QUESTIONS: Question[] = [
  {
    q: "What matters most for your use case?",
    options: [
      {
        label: "Raw speed",
        sub: "consumer-scale apps, lots of transactions",
        effect: (s) => { s.scalability += 3; },
      },
      {
        label: "Bulletproof security",
        sub: "settlement, store-of-value, high-value transfers",
        effect: (s) => { s.security += 3; },
      },
      {
        label: "No single point of control",
        sub: "censorship-resistance matters most",
        effect: (s) => { s.decentralization += 3; },
      },
    ],
  },
  {
    q: "Who should be allowed to validate?",
    options: [
      {
        label: "Anyone, permissionless",
        sub: "fully open, adversarial network",
        effect: (s) => { s.decentralization += 1.5; s.permissioned = 0; },
      },
      {
        label: "A known, vetted set",
        sub: "consortium, enterprise, or trusted validators",
        effect: (s) => { s.permissioned = 1; },
      },
    ],
  },
  {
    q: "How much energy cost is acceptable?",
    options: [
      {
        label: "As close to zero as possible",
        sub: "environmental cost is a dealbreaker",
        effect: (s) => { s.lowEnergy = 1; },
      },
      {
        label: "Doesn't matter, security is what counts",
        sub: "energy cost is an acceptable trade-off",
        effect: () => {},
      },
    ],
  },
];

export function initialScores(): MatchScores {
  return { scalability: 1, security: 1, decentralization: 1, permissioned: 0, lowEnergy: 0 };
}

/** How well one algorithm fits the answers. Higher is better. */
export function matchValue(key: string, scores: MatchScores): number {
  const a = ALGOS[key];
  let value =
    a.scores.scalability * scores.scalability +
    a.scores.security * scores.security +
    a.scores.decentralization * scores.decentralization;

  // The validator-set answer works both ways: a known set favours permissioned designs and
  // counts against open ones, and an open network does the reverse.
  const fits = PERMISSIONED_DESIGNS.includes(key) === (scores.permissioned === 1);
  value += fits ? (scores.permissioned === 1 ? FIT_BONUS : 0) : -MISFIT_PENALTY;

  // Energy-sensitive users get steered away from PoW specifically.
  if (scores.lowEnergy === 1 && key === "pow") value -= HIGH_ENERGY_PENALTY;

  return value;
}

/** Every algorithm ranked best first, ties broken by the explorer's order. */
export function rankAlgorithms(scores: MatchScores): { key: string; value: number }[] {
  return ORDER.map((key) => ({ key, value: matchValue(key, scores) })).sort(
    (x, y) => y.value - x.value || ORDER.indexOf(x.key) - ORDER.indexOf(y.key)
  );
}

export function computeMatch(scores: MatchScores): string {
  return rankAlgorithms(scores)[0].key;
}

/** Applies one chosen option per question, in order, and returns the match. */
export function recommend(choices: number[]): string {
  const scores = initialScores();
  choices.forEach((choice, i) => QUESTIONS[i].options[choice].effect(scores));
  return computeMatch(scores);
}
