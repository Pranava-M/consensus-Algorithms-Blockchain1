export type ChainRef = {
  name: string;
  ticker: string;
  why: string;
  layer: string;
  lang: string;
};

export type Algo = {
  key: string;
  name: string;
  short: string;
  def: string;
  steps: string[];
  metrics: { blockTime: string; tps: string };
  tpsApprox: number;
  blockTimeSec: number;
  formula: string;
  scores: { scalability: number; security: number; decentralization: number };
  triExplain: string;
  keyPoints: string[];
  advantages: string[];
  disadvantages: string[];
  chains: ChainRef[];
};

export const ALGOS: Record<string, Algo> = {
  pow: {
    key: "pow",
    name: "Proof of Work (PoW)",
    short: "Proof of Work",
    def: "Nodes ('miners') race to solve a computationally expensive puzzle (find a hash below a target value). Whoever solves it first gets to propose the next block and is rewarded — the 'work' itself is the proof that resources were genuinely spent, making dishonesty costly.",
    steps: [
      "Miners collect pending transactions into a candidate block",
      "Miners repeatedly hash the block with a changing nonce, searching for a hash below the network's difficulty target",
      "First miner to find a valid hash broadcasts the solved block",
      "Other nodes instantly verify the hash (cheap to check, expensive to find)",
      "Network adopts the longest valid chain; miner receives block reward",
    ],
    metrics: { blockTime: "~10 min (Bitcoin)", tps: "~7 TPS (Bitcoin base layer)" },
    tpsApprox: 7,
    blockTimeSec: 600,
    formula: "H(block header ‖ nonce) < TARGET, where TARGET adjusts every 2016 blocks so mean time-to-solve ≈ 10 min",
    scores: { scalability: 2, security: 9, decentralization: 8 },
    triExplain: "Extremely secure and decentralised — attacking it means out-competing the entire world's mining hardware — but the puzzle-solving process is deliberately slow, capping throughput.",
    keyPoints: [
      "Security comes from real-world energy expenditure — a 51% attack would require controlling most of the network's total computing power.",
      "Highly decentralised in theory, but mining has consolidated into large pools and specialised hardware (ASICs), a common real-world criticism.",
      "High energy consumption is PoW's defining trade-off for its security guarantees.",
    ],
    advantages: [
      "Battle-tested since 2009 with zero successful 51% attacks on Bitcoin itself",
      "Attack cost is external and physical (hardware/energy), not tied to the token's own price",
      "Fully permissionless — anyone with hardware can join, no approval needed",
    ],
    disadvantages: [
      "Very high energy consumption",
      "Low throughput and slow finality make it unsuitable for everyday retail-scale payments",
      "Mining has centralised around large pools and ASIC manufacturers",
    ],
    chains: [
      { name: "Bitcoin", ticker: "BTC", why: "Prioritises maximum security and censorship-resistance for a pure store-of-value ledger; speed is secondary.", layer: "L1", lang: "Script (not general-purpose; smart contracts via layers like Lightning/RSK)" },
      { name: "Litecoin", ticker: "LTC", why: "A faster, lighter PoW fork of Bitcoin aimed at quicker payments.", layer: "L1", lang: "Script" },
      { name: "Dogecoin", ticker: "DOGE", why: "PoW chosen for simplicity and to inherit Bitcoin-like security assumptions.", layer: "L1", lang: "Script" },
      { name: "Monero", ticker: "XMR", why: "PoW combined with ring signatures for privacy-focused, ASIC-resistant mining.", layer: "L1", lang: "N/A (privacy-focused, limited scripting)" },
    ],
  },
  pos: {
    key: "pos",
    name: "Proof of Stake (PoS)",
    short: "Proof of Stake",
    def: "Instead of burning energy, validators lock up ('stake') the network's own coin as collateral. The protocol pseudo-randomly selects a validator to propose the next block, weighted by how much they've staked; validators who approve bad blocks lose ('get slashed') part of their stake.",
    steps: [
      "Users stake coins into the protocol to become eligible validators",
      "Protocol randomly selects a validator, weighted by stake size, to propose the next block",
      "Other validators attest to (vote on) the block's validity",
      "Block finalises once enough stake-weighted votes agree",
      "Dishonest validators are penalised — their staked coins are partially destroyed ('slashed')",
    ],
    metrics: { blockTime: "~12 sec (Ethereum)", tps: "~15–100 TPS (base layer, pre-rollups)" },
    tpsApprox: 100,
    blockTimeSec: 12,
    formula: "P(selected) = stake_i / Σ stake_j — probability of proposing is directly proportional to a validator's share of total stake",
    scores: { scalability: 6, security: 8, decentralization: 6 },
    triExplain: "Removes the energy cost of PoW while keeping strong economic security (attackers risk losing their own staked capital), at a modest cost to decentralisation since large stakers gain more influence.",
    keyPoints: [
      "Security is economic, not computational: attacking the network means risking your own staked money via slashing.",
      "Far more energy-efficient than PoW — Ethereum's 2022 'Merge' cut its energy use by over 99%.",
      "Wealth concentration risk: large holders can accumulate outsized validation power ('rich get richer').",
    ],
    advantages: [
      "~99.9% less energy use than equivalent PoW security budgets",
      "Attackers risk destroying their own capital instantly via slashing",
      "Lower barrier to running a validator than industrial-scale mining",
    ],
    disadvantages: [
      "'Rich get richer' — large stakers compound influence over time",
      "Historically exposed to nothing-at-stake and long-range attacks without extra safeguards",
      "Requires locking capital, which has opportunity cost and unbonding delays",
    ],
    chains: [
      { name: "Ethereum", ticker: "ETH", why: "Moved from PoW to PoS ('The Merge') to cut energy use and support its huge smart-contract/DeFi ecosystem sustainably.", layer: "L1", lang: "Solidity, Vyper" },
      { name: "Cardano", ticker: "ADA", why: "Uses Ouroboros, a research-driven PoS protocol, prioritising formally verified security and academic rigor.", layer: "L1", lang: "Plutus (Haskell-based)" },
      { name: "Polkadot", ticker: "DOT", why: "Nominated Proof of Stake secures a central relay chain that connects many specialised 'parachains'.", layer: "L1", lang: "ink! (Rust)" },
      { name: "Avalanche", ticker: "AVAX", why: "Uses the novel Avalanche Consensus — a hybrid of PoS and DAG-based voting — for near-instant finality across subnets.", layer: "L1", lang: "Solidity (on the C-Chain), Rust" },
    ],
  },
  dpos: {
    key: "dpos",
    name: "Delegated Proof of Stake (DPoS)",
    short: "Delegated PoS",
    def: "Token holders vote to elect a small, fixed number of 'delegates' or 'block producers' who take turns producing blocks on everyone's behalf — trading some decentralisation for very high speed.",
    steps: [
      "Token holders vote for a limited set of delegates using their coin balance as voting weight",
      "Top-voted delegates (e.g. 21 on EOS) become active block producers",
      "Delegates take turns producing blocks in a round-robin schedule",
      "Poorly performing or dishonest delegates can be voted out",
      "Rewards are shared between delegates and the voters who elected them",
    ],
    metrics: { blockTime: "~0.5–3 sec", tps: "1,000–4,000+ TPS" },
    tpsApprox: 4000,
    blockTimeSec: 1.5,
    formula: "votes_i = Σ (coin_balance of every holder who voted for delegate i) — top-N delegates by votes_i become active producers",
    scores: { scalability: 9, security: 6, decentralization: 3 },
    triExplain: "Shrinking the validator set to a handful of elected delegates removes bottlenecks and enables very high throughput, but concentrates power and trust in relatively few hands.",
    keyPoints: [
      "Much faster and cheaper than PoW/PoS because only a small, known set of block producers needs to coordinate.",
      "Democratic in design (anyone can be voted in/out) but in practice voting power often concentrates among large holders and exchanges.",
      "Lower node count makes the network more efficient but more exposed to collusion among the elected few.",
    ],
    advantages: [
      "Very high throughput and low fees, ideal for consumer-facing dApps",
      "Fast, predictable round-robin block production",
      "Bad delegates can be voted out without a hard fork",
    ],
    disadvantages: [
      "Small delegate sets make collusion/cartel behaviour easier",
      "Voting power tends to concentrate among exchanges and whales",
      "Weaker censorship-resistance than PoW/PoS",
    ],
    chains: [
      { name: "EOS", ticker: "EOS", why: "Designed explicitly for high-throughput dApps, trading some decentralisation for speed.", layer: "L1", lang: "C++" },
      { name: "Tron", ticker: "TRX", why: "Optimised for cheap, fast transactions to power content/entertainment dApps.", layer: "L1", lang: "Solidity (EVM-compatible)" },
      { name: "Hive", ticker: "HIVE", why: "Community-run social blockchain using witnesses (delegates) for fast, feeless microtransactions.", layer: "L1", lang: "C++ (Hive smart contracts via Steem Engine layer)" },
    ],
  },
  pbft: {
    key: "pbft",
    name: "Practical Byzantine Fault Tolerance (PBFT / BFT variants)",
    short: "PBFT / BFT",
    def: "A known, permissioned set of validating nodes exchange multiple rounds of messages to vote on each proposed block. As long as more than two-thirds of nodes are honest, the network reaches agreement even if some nodes fail or actively lie ('Byzantine' behaviour).",
    steps: [
      "A designated leader node proposes the next block to all validators",
      "Validators broadcast a 'pre-prepare' message confirming they received the proposal",
      "Validators exchange 'prepare' votes with every other validator (all-to-all messaging)",
      "Once 2/3+ of validators agree, they send 'commit' votes",
      "Block is finalised instantly and irreversibly once 2/3+ commits are collected",
    ],
    metrics: { blockTime: "~1–5 sec", tps: "1,000–3,000+ TPS (small validator sets)" },
    tpsApprox: 2000,
    blockTimeSec: 2.5,
    formula: "Fault tolerance: n ≥ 3f + 1, tolerating up to f malicious nodes out of n total validators (i.e. up to ⌊(n−1)/3⌋)",
    scores: { scalability: 7, security: 8, decentralization: 4 },
    triExplain: "Gives instant, mathematically final agreement and strong fault tolerance for a known validator set, but the all-to-all messaging doesn't scale well past a modest number of nodes, limiting decentralisation.",
    keyPoints: [
      "Provides instant finality — once committed, a block cannot be reversed (unlike PoW's probabilistic finality).",
      "Tolerates up to floor((n-1)/3) faulty or malicious nodes out of n validators.",
      "Best suited to permissioned or consortium networks where the validator set is known, rather than fully open public chains.",
    ],
    advantages: [
      "Instant, absolute finality — no waiting for confirmations",
      "No energy-intensive puzzle solving",
      "Formally provable fault-tolerance guarantees",
    ],
    disadvantages: [
      "O(n²) messaging overhead limits validator-set size",
      "Best suited to permissioned/consortium settings, not fully open networks",
      "Requires knowing/vetting the validator set in advance",
    ],
    chains: [
      { name: "Hyperledger Fabric", ticker: "—", why: "Enterprise/consortium blockchain where a known set of organisations needs fast, final agreement with Raft consensus.", layer: "L1 (permissioned)", lang: "Go, Java, Node.js (chaincode)" },
      { name: "XRP Ledger", ticker: "XRP", why: "Uses the RPCA consensus protocol — a unique BFT-style algorithm among a trusted Unique Node List (UNL) of validators for near-instant settlement.", layer: "L1", lang: "Hooks (C) — limited smart-contract logic" },
    ],
  },
  poa: {
    key: "poa",
    name: "Proof of Authority (PoA)",
    short: "Proof of Authority",
    def: "A small set of pre-approved, identity-verified validators take turns producing blocks. Trust comes from validators' real-world reputation being at stake, not from computation or capital.",
    steps: [
      "A limited set of validators is pre-approved based on verified real-world identity/reputation",
      "Validators take turns producing blocks in a scheduled or round-robin order",
      "Other approved validators verify and sign off on each block",
      "Malicious behaviour would publicly expose and damage a validator's known identity",
      "Network keeps running as long as most approved validators remain honest and online",
    ],
    metrics: { blockTime: "~2–5 sec", tps: "100–1,000+ TPS" },
    tpsApprox: 500,
    blockTimeSec: 3.5,
    formula: "Validator set V = {v₁…vₙ}, pre-approved by identity; block(t) proposer = V[t mod n] (fixed round-robin schedule)",
    scores: { scalability: 8, security: 5, decentralization: 2 },
    triExplain: "Very fast and cheap because only a handful of known validators need to agree, but decentralisation and censorship-resistance are deliberately sacrificed — it only suits scenarios where some trust is acceptable.",
    keyPoints: [
      "Best suited to private, consortium, or test networks — not scenarios requiring full trustlessness.",
      "Validator identity is the security model, so it depends heavily on legal/reputational accountability rather than cryptography or economics.",
      "Very energy-efficient and fast, since there is no puzzle-solving or large-scale voting overhead.",
    ],
    advantages: [
      "Very fast, predictable block times with minimal overhead",
      "Extremely energy-efficient",
      "Simple to reason about and govern for consortium use cases",
    ],
    disadvantages: [
      "Low decentralisation by design — a handful of validators hold all power",
      "Censorship-resistance depends on legal/reputational trust, not cryptography",
      "Not suitable for adversarial, fully public settings",
    ],
    chains: [
      { name: "VeChain", ticker: "VET", why: "Uses PoA to give enterprise supply-chain partners fast, predictable, low-cost transactions with identity-backed validators.", layer: "L1", lang: "Solidity (EVM-compatible)" },
      { name: "BNB Smart Chain", ticker: "BNB", why: "Uses PoSA (Proof of Staked Authority) — a hybrid of PoA and PoS with a small validator set for high throughput and low fees.", layer: "L1", lang: "Solidity (EVM-compatible)" },
    ],
  },
  poh: {
    key: "poh",
    name: "Proof of History + Proof of Stake (Solana hybrid)",
    short: "Proof of History",
    def: "Proof of History isn't a standalone consensus mechanism — it's a cryptographic clock. Each node hashes its own output repeatedly to create a verifiable, ordered timestamp for every event, so the network doesn't have to spend rounds of communication just agreeing on time and order. This is layered under a Proof-of-Stake voting mechanism for final agreement.",
    steps: [
      "A leader (chosen by stake-weighted rotation) continuously hashes its own output, creating a verifiable timestamped sequence",
      "Transactions are slotted into this sequence as they arrive, giving them a provable order for free",
      "Validators replay and verify the hash sequence rather than negotiating order through messaging",
      "Stake-weighted validators vote (Tower BFT, a PoS-based voting scheme) to finalise blocks",
      "Confirmed blocks become part of the permanent, ordered ledger",
    ],
    metrics: { blockTime: "~0.4 sec", tps: "1,000–65,000+ TPS (theoretical peak)" },
    tpsApprox: 65000,
    blockTimeSec: 0.4,
    formula: "hashₙ = SHA256(hashₙ₋₁), repeated continuously — the sequence length itself proves elapsed time between two events",
    scores: { scalability: 10, security: 6, decentralization: 4 },
    triExplain: "By removing the need to negotiate transaction order, throughput becomes extremely high — but this requires powerful, expensive hardware to keep up with the leader's hashing rate, narrowing who can realistically validate.",
    keyPoints: [
      "PoH itself only proves elapsed time/order — actual agreement on validity still comes from an underlying PoS voting layer.",
      "Extremely high throughput is achieved by cutting down communication overhead, not by reducing security checks.",
      "High hardware requirements for validators are a recurring centralisation criticism of this design.",
    ],
    advantages: [
      "Among the highest theoretical throughput of any public chain design",
      "Removes ordering/communication overhead almost entirely",
      "Sub-second block times enable near-instant user experience",
    ],
    disadvantages: [
      "High hardware requirements (fast SSD/CPU) raise the barrier to validating",
      "Has suffered multiple full-network outages under extreme load",
      "Still a relatively young, less battle-tested design than PoW/PoS",
    ],
    chains: [
      { name: "Solana", ticker: "SOL", why: "Built PoH specifically to remove ordering overhead and achieve very high throughput and low fees for high-frequency dApps.", layer: "L1", lang: "Rust, C, C++" },
    ],
  },
  pob: {
    key: "pob",
    name: "Proof of Burn (PoB)",
    short: "Proof of Burn",
    def: "Participants send coins to a verifiably unspendable ('eater') address, permanently destroying them. This burned value acts like virtual mining hardware: the more you've burned, the better your odds of being chosen to produce (or 'mine') the next block.",
    steps: [
      "A participant sends coins to a provably unspendable burn address",
      "The transaction is publicly verifiable — anyone can confirm the coins are gone forever",
      "Burned amount is converted into virtual mining power, often decaying over time to keep incentivising fresh burns",
      "Protocol pseudo-randomly selects the next block producer, weighted by current virtual mining power",
      "Producer earns block rewards, ideally paid in a different coin than the one burned",
    ],
    metrics: { blockTime: "~2.5 min (Slimcoin)", tps: "Low–moderate (design rarely optimised for high TPS)" },
    tpsApprox: 20,
    blockTimeSec: 150,
    formula: "virtual_power_i(t) = burned_i × decay(t − t_burn) — mining power decays so validators must periodically re-burn to stay competitive",
    scores: { scalability: 4, security: 6, decentralization: 5 },
    triExplain: "Substitutes real-world energy burn (PoW) with permanently destroyed capital, giving comparable long-term commitment signalling at a fraction of the ongoing energy cost — but adoption has stayed niche, so real-world security is less battle-tested.",
    keyPoints: [
      "Commitment is proven by permanently forfeiting value rather than spending ongoing energy or locking (recoverable) stake.",
      "Often pitched as a bridge mechanism — 'burn PoW coin X, mine new PoS/PoB coin Y' — to bootstrap a new chain's initial distribution.",
      "Decay functions are essential; without them, early large burners would permanently dominate mining power.",
    ],
    advantages: [
      "No ongoing energy cost after the initial burn",
      "Can bootstrap a new chain's distribution from an existing coin's holders",
      "Long-term commitment is cryptographically provable and irreversible",
    ],
    disadvantages: [
      "Destroys real economic value permanently, which some view as wasteful",
      "Much smaller ecosystem — fewer tools, audits, and real-world attack history",
      "Early large burners can still gain outsized long-term influence if decay is weak",
    ],
    chains: [
      { name: "Slimcoin", ticker: "SLM", why: "One of the first chains to implement PoB directly, layering it on top of PoW for extra long-term security.", layer: "L1", lang: "Script" },
      { name: "Counterparty (XCP)", ticker: "XCP", why: "Bootstrapped its entire initial coin distribution by having users burn Bitcoin to mint XCP.", layer: "L1 (built atop Bitcoin)", lang: "Counterparty scripting layer" },
    ],
  },
  poet: {
    key: "poet",
    name: "Proof of Elapsed Time (PoET)",
    short: "Proof of Elapsed Time",
    def: "Designed for permissioned networks: each validator requests a random wait time from a trusted hardware enclave (Intel SGX). Whoever's timer expires first gets to produce the block — the enclave cryptographically guarantees the wait was genuinely random and genuinely waited out, without wasting real computation.",
    steps: [
      "Every participating node requests a random wait time from a trusted execution environment (e.g. Intel SGX)",
      "Each node silently 'sleeps' for its assigned duration",
      "The node whose timer elapses first wakes up and proposes the next block",
      "The enclave provides a certificate proving the wait was fair and not manipulated",
      "Other nodes verify the certificate cheaply and accept the block",
    ],
    metrics: { blockTime: "~2–3 sec (Hyperledger Sawtooth)", tps: "Hundreds–low thousands TPS (permissioned setting)" },
    tpsApprox: 1000,
    blockTimeSec: 2.5,
    formula: "wait_i ~ Exponential(λ), sampled inside a trusted enclave — lowest sampled wait_i across all nodes wins the right to propose",
    scores: { scalability: 7, security: 6, decentralization: 4 },
    triExplain: "Mimics PoW's 'lottery' fairness — nobody knows in advance who'll win — without burning any real energy, but security ultimately rests on trusting the hardware manufacturer's enclave rather than open cryptoeconomics, capping decentralisation and independent security.",
    keyPoints: [
      "Energy cost is near-zero since nodes are actually asleep, not computing, during the wait.",
      "Security relies on trusted hardware (Intel SGX) rather than pure cryptography or economics — a real, if narrow, trust assumption.",
      "Built specifically for permissioned/enterprise consortium chains, not open public networks.",
    ],
    advantages: [
      "Extremely energy-efficient — nodes literally idle instead of computing",
      "Fair, lottery-style leader election without wasted work",
      "Good fit for permissioned enterprise/consortium settings",
    ],
    disadvantages: [
      "Depends on trusting a specific hardware vendor's secure enclave",
      "Not suitable for fully open, adversarial public networks",
      "Enclave vulnerabilities (side-channel attacks) have been found in the wild before",
    ],
    chains: [
      { name: "Hyperledger Sawtooth", ticker: "—", why: "Built PoET specifically for permissioned enterprise blockchains needing fair leader election without energy waste.", layer: "L1 (permissioned)", lang: "Python, Go, Java, JavaScript, Rust (transaction families)" },
    ],
  },
  pospace: {
    key: "pospace",
    name: "Proof of Space & Time (PoSpace / PoST)",
    short: "Proof of Space & Time",
    def: "Farmers pre-allocate unused hard-drive space by generating and storing large cryptographic lookup tables ('plots'). When a new block challenge is issued, whoever has stored the most relevant data can produce the fastest, cheapest proof — substituting disk space for energy-hungry computation.",
    steps: [
      "A farmer generates large plot files on their hard drive in advance (a one-time computational cost)",
      "The network issues a random challenge for the current block",
      "Each farmer scans their stored plots for the closest matching proof to the challenge",
      "The farmer with the best-matching proof wins the right to produce the block",
      "Proof of Time (a verifiable delay function) adds a further check that real time genuinely passed between blocks",
    ],
    metrics: { blockTime: "~18.75 sec (Chia)", tps: "~30–50 TPS (base layer)" },
    tpsApprox: 40,
    blockTimeSec: 18.75,
    formula: "quality(plot) = distance(H(challenge), stored_table_entries) — smaller distance ⇒ better proof ⇒ higher chance to win the block",
    scores: { scalability: 5, security: 6, decentralization: 7 },
    triExplain: "Repurposes cheap, widely-available storage instead of specialised computing hardware, keeping mining accessible and reasonably decentralised at moderate energy cost — but disk-based proofs are naturally slower to generate and verify than hash races, capping throughput.",
    keyPoints: [
      "Uses spare hard-drive space instead of electricity-hungry hashing, drastically cutting energy use versus PoW.",
      "Still requires an upfront one-time computational cost to generate ('plot') the storage tables.",
      "A companion Verifiable Delay Function (Proof of Time) prevents farmers from generating plots on-the-fly to cheat.",
    ],
    advantages: [
      "Much lower ongoing energy use than PoW for comparable security budgets",
      "Uses cheap, commodity hardware (hard drives) rather than specialised ASICs/GPUs",
      "Reasonably accessible — no need for industrial-scale compute farms",
    ],
    disadvantages: [
      "Caused real-world hard-drive shortages during Chia's 2021 launch",
      "Plotting (setup) is itself computationally and time-intensive",
      "Still a relatively new design without decades of adversarial testing",
    ],
    chains: [
      { name: "Chia", ticker: "XCH", why: "Built PoSpace/PoST explicitly as a 'green' alternative to PoW, trading electricity for storage.", layer: "L1", lang: "Chialisp (Lisp-based)" },
    ],
  },
};

export const ORDER = ["pow", "pos", "dpos", "pbft", "poa", "poh", "pob", "poet", "pospace"];

export type MatrixChainItem = {
  name: string;
  ticker: string;
  algo: string;
  layer: "L1" | "L2" | "L1 (Permissioned)";
  lang: string;
  why: string;
};

export const MATRIX_CHAINS: MatrixChainItem[] = [
  // Proof of Work (L1 & L2)
  {
    name: "Bitcoin",
    ticker: "BTC",
    algo: "pow",
    layer: "L1",
    lang: "Bitcoin Script (stack-based, non-Turing complete)",
    why: "Prioritises maximum security and censorship-resistance for a pure store-of-value ledger; speed is secondary.",
  },
  {
    name: "Litecoin",
    ticker: "LTC",
    algo: "pow",
    layer: "L1",
    lang: "Bitcoin Script",
    why: "A faster, lighter PoW fork of Bitcoin aimed at quicker payments with 2.5 min block times.",
  },
  {
    name: "Dogecoin",
    ticker: "DOGE",
    algo: "pow",
    layer: "L1",
    lang: "Bitcoin Script",
    why: "PoW chosen for simplicity and to inherit Bitcoin-like security assumptions via merged mining.",
  },
  {
    name: "Monero",
    ticker: "XMR",
    algo: "pow",
    layer: "L1",
    lang: "Limited scripting (privacy-focused)",
    why: "PoW combined with ring signatures and RandomX for CPU-friendly, ASIC-resistant mining.",
  },
  {
    name: "Lightning Network",
    ticker: "LN",
    algo: "pow",
    layer: "L2",
    lang: "Bitcoin Script / HTLCs",
    why: "Layer 2 state channel network built atop Bitcoin PoW for instant, near-feeless microtransactions.",
  },

  // Proof of Stake (L1 & L2)
  {
    name: "Ethereum",
    ticker: "ETH",
    algo: "pos",
    layer: "L1",
    lang: "Solidity, Vyper (EVM)",
    why: "Moved from PoW to PoS ('The Merge') to cut energy use by >99.9% and secure its massive DeFi ecosystem.",
  },
  {
    name: "Cardano",
    ticker: "ADA",
    algo: "pos",
    layer: "L1",
    lang: "Plutus / Aiken (Haskell-based functional UTXO)",
    why: "Uses Ouroboros, a research-driven PoS protocol prioritising formal verification and academic rigor.",
  },
  {
    name: "Polkadot",
    ticker: "DOT",
    algo: "pos",
    layer: "L1",
    lang: "ink! (Rust / WebAssembly)",
    why: "Nominated Proof of Stake secures a central Relay Chain connecting specialized interoperable parachains.",
  },
  {
    name: "Avalanche",
    ticker: "AVAX",
    algo: "pos",
    layer: "L1",
    lang: "Solidity (C-Chain), Rust (Subnets)",
    why: "Hybrid PoS and DAG-based voting for sub-second finality across custom application subnets.",
  },
  {
    name: "Arbitrum One",
    ticker: "ARB",
    algo: "pos",
    layer: "L2",
    lang: "Solidity, Vyper (EVM equivalent)",
    why: "Optimistic rollup scaling Ethereum L1; inherits Ethereum PoS security while processing transactions off-chain for 10x lower fees.",
  },
  {
    name: "Optimism",
    ticker: "OP",
    algo: "pos",
    layer: "L2",
    lang: "Solidity, Vyper (EVM equivalent)",
    why: "EVM-equivalent Optimistic rollup designed for simplicity and Ethereum L1 security inheritance.",
  },
  {
    name: "Polygon",
    ticker: "POL",
    algo: "pos",
    layer: "L2",
    lang: "Solidity, Vyper (EVM)",
    why: "Proof-of-Stake sidechain and zkEVM rollup layer providing high-speed scaling for Ethereum dApps.",
  },

  // Delegated Proof of Stake (L1)
  {
    name: "EOS",
    ticker: "EOS",
    algo: "dpos",
    layer: "L1",
    lang: "C++ (WebAssembly)",
    why: "Designed explicitly for high-throughput dApps, trading some decentralisation for sub-second speed.",
  },
  {
    name: "Tron",
    ticker: "TRX",
    algo: "dpos",
    layer: "L1",
    lang: "Solidity (EVM-compatible)",
    why: "Optimised for cheap, fast transactions to power content, stablecoin transfers, and entertainment dApps.",
  },
  {
    name: "Hive",
    ticker: "HIVE",
    algo: "dpos",
    layer: "L1",
    lang: "C++ (Steem Engine layer for tokens)",
    why: "Community-run social blockchain using witnesses (delegates) for fast, feeless microtransactions.",
  },

  // Practical Byzantine Fault Tolerance (L1 Permissioned & Specialised)
  {
    name: "Hyperledger Fabric",
    ticker: "FABRIC",
    algo: "pbft",
    layer: "L1 (Permissioned)",
    lang: "Go, Java, Node.js (Chaincode)",
    why: "Enterprise consortium blockchain where a known set of organizations needs fast, final agreement without tokens.",
  },
  {
    name: "XRP Ledger",
    ticker: "XRP",
    algo: "pbft",
    layer: "L1",
    lang: "Hooks (C) — limited smart-contract logic",
    why: "Uses RPCA consensus among a trusted Unique Node List (UNL) of validators for near-instant settlement.",
  },

  // Proof of Authority (L1)
  {
    name: "VeChain",
    ticker: "VET",
    algo: "poa",
    layer: "L1",
    lang: "Solidity (EVM-compatible)",
    why: "Uses PoA to give enterprise supply-chain partners fast, predictable, low-cost transactions with identity-backed validators.",
  },
  {
    name: "BNB Smart Chain",
    ticker: "BNB",
    algo: "poa",
    layer: "L1",
    lang: "Solidity (EVM-compatible)",
    why: "Uses PoSA (Proof of Staked Authority) with a 21-validator set for high throughput and low fees.",
  },

  // Proof of History (L1)
  {
    name: "Solana",
    ticker: "SOL",
    algo: "poh",
    layer: "L1",
    lang: "Rust, C, C++ (Sealevel VM / Anchor)",
    why: "Built PoH specifically as a cryptographic clock to remove ordering overhead and achieve 65,000+ peak TPS.",
  },

  // Proof of Burn (L1)
  {
    name: "Slimcoin",
    ticker: "SLM",
    algo: "pob",
    layer: "L1",
    lang: "Bitcoin Script",
    why: "One of the first chains to implement PoB directly, layering it on top of PoW for extra long-term security.",
  },
  {
    name: "Counterparty",
    ticker: "XCP",
    algo: "pob",
    layer: "L1",
    lang: "Counterparty scripting layer (built atop Bitcoin)",
    why: "Bootstrapped its entire initial coin distribution by having users burn Bitcoin to mint XCP.",
  },

  // Proof of Elapsed Time (L1 Permissioned)
  {
    name: "Hyperledger Sawtooth",
    ticker: "SAWTOOTH",
    algo: "poet",
    layer: "L1 (Permissioned)",
    lang: "Python, Go, Java, JavaScript, Rust",
    why: "Built PoET specifically for permissioned enterprise blockchains needing fair leader election without energy waste.",
  },

  // Proof of Space & Time (L1)
  {
    name: "Chia",
    ticker: "XCH",
    algo: "pospace",
    layer: "L1",
    lang: "Chialisp (Lisp-based functional language)",
    why: "Built PoSpace/PoST explicitly as a 'green' alternative to PoW, trading electricity for unused hard-drive storage.",
  },
];
