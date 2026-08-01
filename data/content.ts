export const VARIANTS = [
  { cat: "Coin", desc: "Native digital currency that operates on its own blockchain.", ex: "Bitcoin (BTC) · Ethereum (ETH) · Litecoin (LTC)" },
  { cat: "Altcoin", desc: "Any cryptocurrency other than Bitcoin.", ex: "Cardano (ADA) · Solana (SOL) · Avalanche (AVAX)" },
  { cat: "Stablecoin", desc: "Designed to hold a stable value by being pegged to a fiat currency or other asset.", ex: "USDT · USDC · DAI" },
  { cat: "Meme Coin", desc: "Community-driven cryptocurrencies inspired by internet culture rather than a technical roadmap.", ex: "Dogecoin (DOGE) · Shiba Inu (SHIB)" },
  { cat: "Utility Token", desc: "Grants access to a product or service within a specific blockchain ecosystem.", ex: "Chainlink (LINK) · Basic Attention Token (BAT)" },
  { cat: "Governance Token", desc: "Lets holders vote on protocol upgrades and other governance decisions.", ex: "Uniswap (UNI) · Aave (AAVE)" },
  { cat: "Privacy Coin", desc: "Built around anonymous, untraceable transactions.", ex: "Monero (XMR) · Zcash (ZEC)" },
  { cat: "CBDC", desc: "A government-issued digital form of a country's own currency, run by a central bank rather than a decentralised network.", ex: "Digital Rupee (India) · Digital Yuan (China)" },
];

export const TRILEMMA_DEFS = [
  { title: "Scalability", body: "How many transactions the network can process, measured in TPS (transactions per second) and how fast a new block is created (\"block time\"). Higher TPS + shorter block time = more scalable." },
  { title: "Security", body: "Resistance to attacks — especially a 51% attack (one party controlling most of the network's power) and Sybil attacks (one entity faking many identities to gain influence)." },
  { title: "Decentralisation", body: "How widely spread control is — the number of independent nodes/validators needed to participate, and how cheap/accessible it is to become one." },
];

export const ATTACKS = [
  { name: "51% Attack", body: "An attacker who controls the majority of the network's mining power (PoW) or staked coins (PoS) can rewrite recent history and double-spend coins by out-producing the honest chain.", mitigation: "Make majority control prohibitively expensive — via real hardware/energy cost (PoW) or slashed capital (PoS)." },
  { name: "Sybil Attack", body: "An attacker creates a huge number of fake node identities to gain disproportionate voting or influence power over the network, since a permissionless network can't verify \"one node = one real entity.\"", mitigation: "Tie influence to a scarce resource (computation, stake, or verified identity) that can't be freely duplicated." },
  { name: "Eclipse Attack", body: "An attacker surrounds a single victim node with malicious peers, controlling every connection it has — feeding it a false view of the network to enable double-spends or wasted mining effort.", mitigation: "Diverse, randomised peer selection and a minimum number of outbound connections to trusted-ish sources." },
  { name: "Long-Range Attack", body: "Mainly a PoS concern: an attacker acquires old private keys that once held a large stake and rebuilds an alternate chain from far in the past, since old stake is now cheap/worthless to acquire.", mitigation: "Checkpointing and \"weak subjectivity\" — new nodes trust a recent, socially-agreed checkpoint rather than replaying from genesis." },
  { name: "Nothing-at-Stake", body: "Early PoS concern: because voting costs almost nothing, validators could cheaply vote on every competing fork simultaneously, weakening the guarantee that only one history wins.", mitigation: "Slashing — validators lose real staked funds for signing conflicting blocks, making forking costly again." },
  { name: "Selfish Mining", body: "A PoW miner secretly withholds a found block and keeps mining a private lead, releasing blocks strategically to waste honest miners' effort and earn disproportionate rewards.", mitigation: "Propagation-timing rules and tie-breaking policies that reduce the payoff of withholding blocks." },
];

export const L1_CHAINS = ["Bitcoin — PoW", "Ethereum — PoS", "Solana — PoH+PoS", "Cardano — Ouroboros PoS", "EOS — DPoS", "VeChain — PoA"];
export const L2_CHAINS = [
  "Lightning Network → secures via Bitcoin",
  "Arbitrum (Optimistic Rollup) → secures via Ethereum",
  "Optimism (Optimistic Rollup) → secures via Ethereum",
  "zkSync (ZK-Rollup) → secures via Ethereum",
  "Polygon PoS → secures via Ethereum",
];

export const SCALING_TECHNIQUES = [
  { name: "Optimistic Rollups", body: "Execute transactions off-chain, post the compressed data on-chain, and assume it's valid unless someone submits a fraud proof within a challenge window (often ~7 days for full withdrawal finality).", ex: "Arbitrum · Optimism · Base" },
  { name: "ZK-Rollups", body: "Execute off-chain and post a succinct cryptographic validity proof (a zk-SNARK/STARK) alongside the data — the L1 verifies the proof directly, so there's no challenge-period delay.", ex: "zkSync · Starknet · Polygon zkEVM" },
  { name: "Plasma", body: "An earlier scaling design: child chains process transactions and periodically commit a Merkle root to the L1. Users can \"exit\" back to the L1 with a fraud proof if the child chain misbehaves — cheaper than rollups but weaker for arbitrary smart-contract logic.", ex: "OMG Network · early Polygon" },
  { name: "Sidechains", body: "Independent blockchains connected to an L1 via a two-way bridge, but running their own consensus and validator set — faster and cheaper, but not inheriting L1 security directly (a bridge hack affects the sidechain only).", ex: "Polygon PoS · Ronin" },
  { name: "State Channels", body: "Two or more parties lock funds in an on-chain contract, then transact unlimited times off-chain by exchanging signed updates directly with each other, only settling the final state on-chain when the channel closes.", ex: "Bitcoin Lightning Network · Raiden (Ethereum)" },
  { name: "Layer 3 / App-chains", body: "A dedicated chain for a single application, built on top of an L2 rollup rather than directly on L1 — shares the L2's proving/settlement infrastructure while getting full control over its own execution environment and fees.", ex: "Arbitrum Orbit chains · zkSync Hyperchains" },
];

// Case studies, reframed as field-note style "testimonials" — each voiced by a role, not a
// real named individual, since these are illustrative summaries rather than actual quotes.
export const CASE_STUDIES = [
  {
    title: "Bitcoin — the 2010 value-overflow incident",
    tag: "PoW · Immutability under stress",
    role: "Protocol historian",
    quote: "A bug let someone create 184 billion BTC out of thin air in one transaction. Developers patched the client and the community adopted a corrected chain within hours — a soft fork, not a rewrite of settled history.",
    detail: "Shows the difference between fixing a bug going forward and actually breaking immutability: no already-confirmed, legitimate transaction was reversed.",
  },
  {
    title: "The DAO hack & the Ethereum/Classic split",
    tag: "PoW (at the time) · Governance vs. immutability",
    role: "Governance researcher",
    quote: "An attacker drained roughly 3.6M ETH from a smart contract in 2016. The community controversially voted to hard-fork and effectively reverse the theft — a minority rejected this, continuing the original chain as Ethereum Classic.",
    detail: "A live demonstration that \"immutable\" is a social commitment enforced by node operators, not a law of physics.",
  },
  {
    title: "Solana's 2021–2022 network outages",
    tag: "PoH + PoS · Scalability vs. resilience",
    role: "Infrastructure engineer",
    quote: "Solana suffered several multi-hour full outages when transaction spam overwhelmed validator memory pools, since its design assumes very high, reliable throughput.",
    detail: "Illustrates the scalability side of the trilemma cutting the other way: optimising hard for speed can leave less margin for degraded conditions.",
  },
  {
    title: "Ethereum's 2022 Merge",
    tag: "PoW → PoS migration",
    role: "Core-dev retrospective",
    quote: "Ethereum switched its entire consensus layer from PoW to PoS in a single, live event, cutting network energy use by roughly 99.95% without a single day of downtime or a lost block.",
    detail: "The largest live consensus-algorithm migration ever performed on a major public chain — proof that even the \"immutable\" mechanism itself can evolve, given years of preparation.",
  },
];

export const FAQ = [
  { q: "Why can't a blockchain just use a simple majority vote among all nodes?", a: "Because anyone can spin up unlimited free node identities in a permissionless network (a Sybil attack) — a raw one-node-one-vote system would let an attacker outvote everyone by creating enough fake nodes. Consensus algorithms tie voting power to something scarce and costly instead: computation (PoW), capital at risk (PoS), or vetted identity (PoA/PBFT)." },
  { q: "What's the actual difference between PoW and PoS security?", a: "PoW security is rooted in external, physical cost — attacking it means outspending the world on hardware and electricity, and that cost is sunk whether you attack or not. PoS security is rooted in internal, economic cost — an attacker must own a huge amount of the very asset they're attacking, and dishonest behaviour causes that stake to be programmatically destroyed (slashed)." },
  { q: "Can two Layer 2s on the same Layer 1 talk to each other directly?", a: "Not natively — most L2s only have a direct trust relationship with their underlying L1, not with each other. Moving assets or messages between two L2s (say, Arbitrum and Optimism) typically requires going through the L1 or using a third-party cross-rollup bridge, which reintroduces some trust assumptions." },
  { q: "Why is DPoS considered less decentralised than PoS?", a: "Pure PoS allows (in principle) any staker to become a validator. DPoS deliberately shrinks the validator set to a small, fixed number of elected delegates (e.g. 21) to reduce coordination overhead and boost speed — but that means far fewer entities hold real block-producing power, concentrating trust." },
  { q: "What does \"finality\" mean, and why do algorithms differ on it?", a: "Finality is the guarantee that a confirmed block cannot later be reversed. PoW only offers probabilistic finality — a block gets safer the more blocks are mined on top of it, but is never mathematically 100% final. BFT-style algorithms (PBFT, and PoS chains with BFT-style finality gadgets) offer absolute finality — once 2/3+ of validators commit, the block is instantly and provably irreversible." },
  { q: "Is a Layer 2 as secure as its Layer 1?", a: "It depends on the design. ZK-rollups and optimistic rollups aim to inherit full L1 security because the L1 itself verifies a proof or fraud-challenge of every state transition. Sidechains do not — they run independent validator sets, so compromising the sidechain's own consensus (not the L1's) is enough to steal funds, as seen in bridge hacks like Ronin." },
];

export const GLOSSARY = [
  { term: "Node", def: "Any computer running the blockchain's software and holding a copy of the ledger." },
  { term: "Validator / Miner", def: "A node that actively participates in proposing or confirming new blocks." },
  { term: "Finality", def: "The point at which a confirmed block is guaranteed (probabilistically or absolutely) never to be reversed." },
  { term: "Fork", def: "A divergence in the blockchain's history, either accidental (temporary) or a deliberate protocol change (hard/soft fork)." },
  { term: "Slashing", def: "Destroying part of a validator's staked funds as punishment for provably dishonest behaviour." },
  { term: "Gas", def: "The fee unit paid to compensate validators for the computational cost of executing a transaction or smart contract." },
  { term: "Smart contract", def: "Self-executing code deployed on a blockchain that runs exactly as programmed once triggered." },
  { term: "Bridge", def: "Infrastructure that lets assets or data move between two otherwise-separate blockchains." },
  { term: "Double-spend", def: "Spending the same digital coin twice — the core problem consensus algorithms exist to prevent." },
  { term: "TPS", def: "Transactions per second — the primary throughput metric used to compare scalability." },
  { term: "Mempool", def: "The pool of pending, unconfirmed transactions a node holds before they're included in a block." },
  { term: "Sharding", def: "Splitting a network's data/validation load across multiple parallel chains (\"shards\") to scale horizontally." },
];

export const REFERENCES = [
  "Nakamoto, S. (2008) — Bitcoin: A Peer-to-Peer Electronic Cash System (the original PoW whitepaper).",
  "Buterin, V. & Griffith, V. — Casper the Friendly Finality Gadget (Ethereum's PoS finality design).",
  "Castro, M. & Liskov, B. (1999) — Practical Byzantine Fault Tolerance (the original PBFT paper).",
  "Ethereum.org — Proof-of-Stake, rollups, and Layer 2 documentation.",
  "Solana Labs — Proof of History: A Clock for Blockchain whitepaper.",
  "Chia Network — Proof of Space and Time whitepaper (PoSpace/PoST design).",
  "Hyperledger Sawtooth documentation — Proof of Elapsed Time (PoET) consensus.",
  "L2BEAT and DefiLlama — live data on rollup/sidechain TVL and risk classifications.",
];

export const NAV_LINKS = [
  { href: "#intro", label: "Consensus" },
  { href: "#variants", label: "Variants" },
  { href: "#trilemma", label: "Trilemma" },
  { href: "#explorer", label: "Algorithms" },
  { href: "#compare", label: "Compare" },
  { href: "#layers", label: "Layers" },
  { href: "#matrix", label: "Compatibility" },
  { href: "#recommender", label: "Find Yours" },
  { href: "#faq", label: "FAQ" },
];
