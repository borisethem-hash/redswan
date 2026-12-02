// Careers data: departments (sections) and job postings, plus small query helpers.
// Used by the careers hub (components/pages/CareersPage.jsx) and the job detail
// route (app/about/careers/[slug]/page.jsx). Plain data — safe to import on the
// server or in client components.

export const DEPARTMENTS = [
  {
    id: "engineering",
    label: "Engineering & Blockchain",
    blurb:
      "Build Cadastra and Liquen Arena end to end on Tezos: interfaces, APIs, smart contracts, indexers and the pipelines that ship them.",
  },
  {
    id: "capital-markets",
    label: "Capital Markets & Distribution",
    blurb:
      "Bring investors, collectors and long-term partners to the Real Estate items and drops listed on Cadastra.",
  },
  {
    id: "investment-advisory",
    label: "Investment Advisory",
    blurb:
      "Research, underwrite and advise on the real estate behind the property tokens offered on Cadastra.",
  },
  {
    id: "finance",
    label: "Finance & Accounting",
    blurb: "Keep treasury, payments, royalties and reporting accurate in tez and fiat across Cadastra and Liquen Arena.",
  },
  {
    id: "legal-compliance",
    label: "Legal & Compliance",
    blurb: "Keep property tokens, NFT drops, payments and tournaments on Cadastra and Liquen Arena compliant and clear.",
  },
  {
    id: "product-design",
    label: "Product & Design",
    blurb: "Shape marketplace and game experiences that stay simple for people who are new to crypto.",
  },
  {
    id: "operations",
    label: "Operations & Investor Relations",
    blurb: "Support collectors, token holders and players with onboarding, wallets, transactions and ownership records.",
  },
  {
    id: "marketing",
    label: "Marketing & Growth",
    blurb: "Tell the story of one connected Tezos ecosystem to collectors, creators, players and partners.",
  },
];

// ───────────── Shared job-description content (RedSwan · Cadastra & Liquen Arena) ─────────────
const PROJECTS = "Cadastra (Tezos NFT marketplace) and Liquen Arena (multiplayer strategy games)";
const WEB3_BASICS = "Understanding of NFTs, tokens, wallets and how marketplaces work.";
const ENGLISH = "Working English for written and spoken communication in a remote team.";
const TEZOS_SKILLS =
  "Tezos: Taquito, Beacon, FA2, SmartPy or LIGO. EVM experience (Solidity, ethers.js, wagmi) is welcome and transfers well.";
const ACROSS_THE_STACK = [
  "Review architecture for scalability, security and performance.",
  "Give technical input on product decisions and explain trade-offs to non-engineers.",
];
const ENGINEERING_NOTE =
  "You do not need to have used every tool listed below. Experience on other chains (EVM, Solana) transfers well, and we will help you get productive on Tezos.";
const NEW_TO_WEB3_NOTE =
  "You do not need a crypto background to apply. If you are new to Web3, we will help you get comfortable with wallets, tez and both products from your first week.";

const ABOUT_THE_PROJECT = {
  title: "About the Project",
  blocks: [
    {
      p: "We are building one connected ecosystem on Tezos where property tokens, art editions, a marketplace and games share the same wallet identity and assets.",
    },
    {
      ul: [
        "Cadastra is our NFT marketplace for Art, Real Estate and Gaming items, priced in tez. It covers NFT creation, wallet integration, payments, dashboards, live market data and drops with long-term partners.",
        "Liquen arena is a mobile-first, browser-based arena for backgammon and chess, with tournaments, ratings and wallet-based sign-in. Poker, cribbage and checkers are next.",
      ],
    },
    { p: "Both products are live. You can open them today, and you will work on them from your first week." },
  ],
};

const WHAT_WE_VALUE = {
  title: "What We Value",
  blocks: [
    {
      ul: [
        "Correctness first: be honest and clear about what a transaction does.",
        "Ownership: you propose solutions instead of waiting for tickets.",
        "Clear remote communication, written and spoken.",
        "Explaining technical decisions to non-engineers.",
        "Real interest in Web3 products and the people who use them.",
      ],
    },
  ],
};

const WORKING_STYLE = {
  title: "Working Style",
  blocks: [
    {
      ul: [
        "Staged development with regular demos and fast feedback.",
        "Open, collaborative technical discussion. Engineers shape the product, not just take tasks.",
        "Async-friendly remote work across time zones, with a few regular overlap hours.",
      ],
    },
  ],
};

function howWeHire(technical) {
  return {
    title: "How We Hire",
    blocks: [
      {
        ol: [
          "Application review. We reply either way.",
          "30-minute intro call.",
          technical
            ? "Test project on Cadastra or Liquen Arena, followed by a technical walkthrough."
            : "A short role-specific exercise based on Cadastra or Liquen Arena, followed by a walkthrough with the team.",
          "Meet the leadership team, then a written offer.",
        ],
      },
      {
        p: "The process usually takes 2–3 weeks. Apply through our careers page. We welcome applicants from every background and location.",
      },
    ],
  };
}

/**
 * Builds a role in the job-description format: the shared facts and sections, plus the
 * role's own overview (`summary`, also shown on its careers card), responsibilities,
 * required experience and preferred skills. `responsibilities` is a list of bullets, or
 * { "Sub-heading": [bullets], ... } for grouped lists. Engineering roles get the technical
 * wording; every other role gets the "new to Web3" wording.
 */
function role({ responsibilities, required, preferred, ...job }) {
  const technical = job.departmentId === "engineering";
  const responsibilityBlocks = Array.isArray(responsibilities)
    ? [{ ul: responsibilities }]
    : Object.entries(responsibilities).flatMap(([h, ul]) => [{ h }, { ul }]);
  return {
    location: "Worldwide",
    workplace: "Remote",
    type: "Full-time",
    projects: PROJECTS,
    ...job,
    sections: [
      ABOUT_THE_PROJECT,
      { title: "Position Overview", blocks: [{ p: job.summary }, { p: technical ? ENGINEERING_NOTE : NEW_TO_WEB3_NOTE }] },
      { title: "Key Responsibilities", blocks: responsibilityBlocks },
      { title: "Required Experience", blocks: [{ ul: required }] },
      { title: technical ? "Preferred Technical Skills" : "Preferred Skills", blocks: [{ ul: preferred }] },
      WHAT_WE_VALUE,
      WORKING_STYLE,
      howWeHire(technical),
    ],
  };
}

export const JOBS = [
  // ───────────────────────── Engineering & Blockchain (primary focus) ─────────────────────────
  role({
    id: "senior-blockchain-engineer",
    title: "Senior Blockchain Engineer",
    departmentId: "engineering",
    team: "Protocol Engineering",
    level: "Senior",
    featured: true,
    postedAt: "2026-11-24",
    techFocus: "Tezos, SmartPy/LIGO, FA2, Taquito, TypeScript, Node.js, Web3, Blockchain",
    summary:
      "Lead the blockchain layer behind Cadastra and Liquen Arena on Tezos: the FA2 token, minting, marketplace and royalty contracts, and the services that connect them to both products.",
    responsibilities: {
      "Blockchain / Web3": [
        "Own the architecture of our Tezos contracts for FA2 tokens, minting, marketplace listings and royalties across Art, Real Estate and Gaming items.",
        "Design how property tokens, art editions and game items share one wallet identity, so a player's wallet works across both products.",
        "Take features from the UI to the smart contract and into production with the front-end and back-end engineers.",
        "Set standards for contract testing, security review, monitoring and incident response.",
        "Mentor engineers who are new to Tezos.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "6+ years building production software, including 3+ years of hands-on blockchain work on any chain.",
      "Deep experience writing, testing and deploying smart contracts and token standards (FA2, ERC-721/1155 or equivalents).",
      "Strong TypeScript and Node.js skills, and experience integrating wallets and on-chain calls.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: [
      TEZOS_SKILLS,
      "Smart contract security, audits and keeping gas and storage costs low.",
      "Blockchain indexers and syncing on-chain ownership into an application database.",
    ],
  }),
  role({
    id: "smart-contract-engineer",
    title: "Smart Contract Engineer",
    departmentId: "engineering",
    team: "Protocol Engineering",
    level: "Mid–Senior",
    featured: true,
    postedAt: "2026-11-22",
    techFocus: "SmartPy, LIGO, FA2, Tezos, Taquito, IPFS, Web3, NFT",
    summary:
      "Write, test and deploy the Tezos smart contracts that mint, list and trade NFTs on Cadastra and power game items in Liquen Arena.",
    responsibilities: {
      "Blockchain / Web3": [
        "Write, test and deploy smart contracts for FA2 tokens, minting, marketplace listings and royalties (SmartPy or LIGO).",
        "Implement royalty enforcement, edition management and asset metadata (IPFS or similar).",
        "Test contracts on testnets, review them for security issues and keep gas and storage costs low.",
        "Connect game items and marketplace assets so a player's wallet works across both products.",
        "Support drops with long-term partners, from contract setup to mint day.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "3+ years writing production smart contracts on any chain.",
      "Track record of secure contract patterns and familiarity with common vulnerability classes.",
      "Experience with contract testing frameworks and testnet deployments.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: [
      TEZOS_SKILLS,
      "Integrating contracts with front ends through Taquito and Beacon (plus WalletConnect).",
      "Prior audit experience or published security research.",
    ],
  }),
  role({
    id: "blockchain-protocol-engineer",
    title: "Blockchain Protocol Engineer",
    departmentId: "engineering",
    team: "Protocol Engineering",
    level: "Mid–Senior",
    postedAt: "2026-11-18",
    techFocus: "Tezos, Taquito, Node.js, TypeScript, Indexers, WebSockets, Blockchain",
    summary:
      "Own how Cadastra and Liquen Arena talk to the Tezos network: submitting, tracking and reconciling every transaction so users always know what a transaction does.",
    responsibilities: {
      "Blockchain / Web3": [
        "Build and maintain services that submit, monitor and reconcile Tezos transactions for minting, listings, sales and game rewards.",
        "Handle pending, confirmed and failed states reliably so the front end can show clear status feedback.",
        "Index on-chain events and sync token ownership, listings and sales into the application database.",
        "Expose clean internal APIs so product features never touch raw chain plumbing.",
        "Manage environments, secrets and keys safely across testnet and mainnet.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "3+ years of back-end engineering with real exposure to at least one blockchain network.",
      "Strong understanding of transaction lifecycles, finality and fees.",
      "Proficiency in Node.js (TypeScript), databases and message queues.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: [
      TEZOS_SKILLS,
      "PostgreSQL or MongoDB, Redis, and blockchain indexers.",
      "Running blockchain nodes or indexers in production.",
    ],
  }),
  role({
    id: "web3-frontend-engineer",
    title: "Web3 Frontend Engineer",
    departmentId: "engineering",
    team: "Platform Engineering",
    level: "Mid",
    postedAt: "2026-11-15",
    techFocus: "TypeScript, React/Next.js, Taquito, Beacon, WalletConnect, WebSockets, Web3",
    summary:
      "Build the responsive, mobile-first interfaces of Cadastra and Liquen Arena in React, Next.js and TypeScript, from wallet connection and minting to live game boards.",
    responsibilities: {
      "Front-end": [
        "Build responsive, mobile-first interfaces in React, Next.js and TypeScript for the marketplace and the game arena.",
        "Implement wallet connection, transaction signing and clear status feedback (pending, confirmed, failed) so users always know what a transaction does.",
        "Build marketplace flows: browsing, listings, drops, minting, buying, selling and user dashboards.",
        "Build real-time game screens (boards, timers, matchmaking, spectating) that stay smooth on mobile browsers.",
        "Work with design to keep Web3 UX simple for people who are new to crypto.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "3+ years of professional front-end development with JavaScript/TypeScript.",
      "Strong React or Next.js skills and a careful eye for responsive, mobile-first UI.",
      "Hands-on Web3 work on any chain: wallet integration, smart contract interaction or dApp development.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: [
      "Integrating wallets and on-chain calls with Taquito and Beacon (plus WalletConnect).",
      "Real-time systems with WebSockets, or multiplayer game development.",
      "Testing (Jest, Playwright) and front-end performance tuning.",
    ],
  }),
  role({
    id: "blockchain-security-engineer",
    title: "Blockchain Security Engineer",
    departmentId: "engineering",
    team: "Security",
    level: "Senior",
    postedAt: "2026-11-12",
    techFocus: "Smart contract security, Tezos, SmartPy/LIGO, Wallet security, Node.js, AWS",
    summary:
      "Keep Cadastra and Liquen Arena safe end to end: smart contracts, wallet sign-in, game fairness, keys and infrastructure.",
    responsibilities: {
      Security: [
        "Review FA2, marketplace and royalty contracts for security issues before every mainnet deployment.",
        "Harden wallet-signature sign-in, session handling and rate limiting across both products.",
        "Check that server-authoritative game logic, dice and RNG stay fair and tamper-resistant.",
        "Manage environments, secrets and keys safely across testnet and mainnet.",
        "Lead threat modelling and incident response with the engineering team.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "5+ years in application or infrastructure security, including 2+ years focused on smart contracts or Web3.",
      "Strong knowledge of common smart contract and wallet attack patterns.",
      "Hands-on experience securing Node.js services and cloud infrastructure.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: [
      TEZOS_SKILLS,
      "Published audits, bug bounty findings or security research.",
      "Cloud and DevOps: AWS, Vercel, Docker, GitHub Actions.",
    ],
  }),
  role({
    id: "backend-engineer-tokenization",
    title: "Backend Engineer, Tokenization Platform",
    departmentId: "engineering",
    team: "Platform Engineering",
    level: "Mid",
    postedAt: "2026-11-10",
    techFocus: "Node.js, TypeScript, REST/GraphQL, PostgreSQL, Redis, WebSockets, Tezos",
    summary:
      "Design and run the Node.js services behind Cadastra and Liquen Arena: APIs, authentication, game servers and the sync that keeps the marketplace in step with Tezos.",
    responsibilities: {
      "Back-end": [
        "Design and maintain REST or GraphQL APIs, databases and business logic in Node.js (TypeScript).",
        "Build authentication, including wallet-signature sign-in and email accounts, with rate limiting and secure session handling.",
        "Run server-authoritative game logic over WebSockets: fair dice and RNG, match state, tournaments, Elo ratings, XP and quests.",
        "Index on-chain events and sync token ownership, listings and sales into the application database.",
        "Integrate third-party services such as market price feeds, payments and notifications.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "3+ years of professional back-end development with JavaScript/TypeScript.",
      "Node.js back-end experience (API design, databases, system architecture).",
      "Hands-on Web3 work on any chain: wallet integration, smart contract interaction or dApp development.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: [
      "Real-time systems with WebSockets, or multiplayer game development.",
      "PostgreSQL or MongoDB, Redis, and blockchain indexers.",
      TEZOS_SKILLS,
    ],
  }),
  role({
    id: "devops-infrastructure-engineer",
    title: "DevOps / Infrastructure Engineer",
    departmentId: "engineering",
    team: "Platform Engineering",
    level: "Mid–Senior",
    postedAt: "2026-11-08",
    techFocus: "AWS, Vercel, Docker, GitHub Actions, Monitoring, Tezos, DevOps",
    summary:
      "Own the pipelines, infrastructure and monitoring that keep Cadastra, the Liquen Arena game servers and our blockchain indexers fast, safe and online.",
    responsibilities: {
      DevOps: [
        "Own CI/CD pipelines (GitHub Actions or similar) with automated tests, linting and preview deployments.",
        "Deploy and run services on Vercel and a cloud provider (AWS preferred), using Docker where it helps.",
        "Set up monitoring, logging and alerting for APIs, game servers and blockchain indexers.",
        "Manage environments, secrets and keys safely across testnet and mainnet.",
        "Improve performance, uptime and cost as usage grows.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "3+ years running production infrastructure and CI/CD.",
      "Hands-on experience with AWS (or another major cloud), Docker and infrastructure as code.",
      "Experience operating real-time services or APIs under load.",
      ENGLISH,
    ],
    preferred: [
      "Cloud and DevOps: AWS, Vercel, Docker, GitHub Actions.",
      "Running blockchain nodes or indexers.",
      "Scaling WebSocket game servers.",
    ],
  }),
  role({
    id: "blockchain-data-engineer",
    title: "Blockchain Data Engineer",
    departmentId: "engineering",
    team: "Data",
    level: "Mid",
    postedAt: "2026-11-05",
    techFocus: "Indexers, PostgreSQL, Node.js, TypeScript, Tezos, Market data, Analytics",
    summary:
      "Turn Tezos on-chain activity into reliable data for Cadastra and Liquen Arena: ownership, listings, sales, live market data, ratings and player dashboards.",
    responsibilities: {
      Data: [
        "Index on-chain events and sync token ownership, listings and sales into the application database.",
        "Build the pipelines behind live market data and user dashboards on Cadastra.",
        "Integrate third-party market price feeds and keep prices in tez and fiat accurate.",
        "Model game data for tournaments, Elo ratings, XP and quests in Liquen Arena.",
        "Reconcile on-chain and off-chain records and alert when they drift.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "3+ years in data or back-end engineering.",
      "Strong SQL and experience designing data models and pipelines.",
      "Familiarity with blockchain data on any chain.",
      ENGLISH,
    ],
    preferred: [
      "PostgreSQL or MongoDB, Redis, and blockchain indexers.",
      "Tezos data through Taquito or indexer APIs.",
      "Analytics and dashboard tooling.",
    ],
  }),

  // ───────────────────────── Capital Markets & Distribution ─────────────────────────
  role({
    id: "broker-dealer-representative",
    title: "Broker Dealer Representative",
    departmentId: "capital-markets",
    team: "Distribution",
    level: "Mid–Senior",
    postedAt: "2026-11-20",
    techFocus: "Real Estate tokens, NFT drops, Tezos, Wallets",
    summary:
      "Bring investors, collectors and long-term partners to the Real Estate items and property tokens listed on Cadastra, our Tezos NFT marketplace.",
    responsibilities: [
      "Build and manage relationships with investors and partners interested in property tokens on Cadastra.",
      "Present Real Estate listings and drops, and explain clearly what each purchase and transaction does.",
      "Guide buyers through wallet setup, payment in tez and their first purchase with the operations team.",
      "Work with long-term partners on drop timing, pricing and distribution.",
      "Keep accurate records consistent with your registration obligations.",
    ],
    required: [
      "Active FINRA Series 7 (or equivalent) registration.",
      "3+ years in capital markets, private placements or investment sales.",
      "Strong communication and relationship-management skills.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Real estate or digital-asset distribution experience.", "Series 63/65/66."],
  }),
  role({
    id: "capital-markets-associate",
    title: "Capital Markets Associate",
    departmentId: "capital-markets",
    team: "Syndication",
    level: "Associate",
    postedAt: "2026-11-14",
    techFocus: "Real Estate tokens, NFT drops, Market data, Tezos",
    summary:
      "Support Real Estate drops on Cadastra from preparation to close: listing materials, partner coordination, buyer communications and reporting.",
    responsibilities: [
      "Prepare listing materials, drop pages and buyer communications for Real Estate items on Cadastra.",
      "Coordinate drops with long-term partners, the product team and operations.",
      "Track pipeline, sales and live market data for active drops.",
      "Support senior representatives with buyer and partner relationships.",
    ],
    required: [
      "1–3 years in capital markets, investment banking, private equity or real estate.",
      "Strong financial literacy and attention to detail.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "FINRA registration (or willingness to obtain).", "Hands-on use of NFT marketplaces or crypto wallets."],
  }),

  // ───────────────────────── Investment Advisory ─────────────────────────
  role({
    id: "ria-representative",
    title: "RIA Representative",
    departmentId: "investment-advisory",
    team: "Advisory",
    level: "Senior",
    postedAt: "2026-11-19",
    techFocus: "Real Estate tokens, Tezos, Wallets, Digital assets",
    summary:
      "Give advisory oversight and suitability review to clients considering the property tokens offered on Cadastra, our Tezos NFT marketplace.",
    responsibilities: [
      "Review suitability for clients considering Real Estate items and property tokens on Cadastra.",
      "Explain how property tokens, wallets and payment in tez work, and what each transaction does.",
      "Support onboarding and ongoing portfolio review for token holders.",
      "Document advice and recommendations with compliance, consistent with RIA obligations.",
    ],
    required: [
      "Active FINRA Series 65 registration.",
      "Experience in investment advisory or wealth management.",
      "Strong understanding of suitability and fiduciary standards.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Real estate or alternative-asset advisory experience.", "CFP / CFA."],
  }),
  role({
    id: "investment-analyst-cre",
    title: "Investment Analyst, CRE",
    departmentId: "investment-advisory",
    team: "Underwriting",
    level: "Analyst",
    postedAt: "2026-11-11",
    techFocus: "Real Estate tokens, Financial modelling, Market data, Tezos",
    summary:
      "Underwrite the commercial properties behind the Real Estate items on Cadastra, so every listing is backed by clear, honest numbers.",
    responsibilities: [
      "Underwrite commercial real estate assets considered for tokenization and listing on Cadastra.",
      "Build financial models and write clear investment summaries for listing pages and partners.",
      "Review property data, valuations and market comparables before each drop.",
      "Track the performance of listed assets and update the figures shown to token holders.",
    ],
    required: [
      "1–3 years in commercial real estate underwriting, acquisitions or investment banking.",
      "Strong Excel and financial modelling skills.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "ARGUS or similar real estate tools.", "Experience presenting deals to investors."],
  }),

  // ───────────────────────── Finance & Accounting ─────────────────────────
  role({
    id: "senior-financial-officer",
    title: "Senior Financial Officer",
    departmentId: "finance",
    team: "Finance",
    level: "Executive",
    postedAt: "2026-11-17",
    techFocus: "Treasury (tez and fiat), Payments, Royalties, Reporting, Tezos",
    summary:
      "Lead finance across Cadastra and Liquen Arena: treasury in tez and fiat, marketplace payments, partner payouts and reporting.",
    responsibilities: [
      "Own financial planning, budgeting and reporting across Cadastra and Liquen Arena.",
      "Manage treasury in tez and fiat, including conversion, custody and risk policies.",
      "Oversee marketplace payments, royalties, partner payouts and tournament prize flows.",
      "Work with engineering on payment integrations and on-chain reconciliation.",
      "Report to leadership and partners with clear, honest numbers.",
    ],
    required: [
      "10+ years in finance leadership, including CFO or controller-level responsibility.",
      "Experience with digital assets, payments or marketplace businesses.",
      "CPA, CA or equivalent qualification.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Crypto treasury, custody and token accounting.", "Gaming or marketplace revenue models."],
  }),
  role({
    id: "fund-accountant",
    title: "Fund Accountant",
    departmentId: "finance",
    team: "Accounting",
    level: "Mid",
    postedAt: "2026-11-09",
    techFocus: "Token accounting, Tezos, Reconciliation, Royalties",
    summary:
      "Keep accurate books for Cadastra and Liquen Arena: marketplace sales, royalties, partner payouts and tez transactions reconciled against the chain.",
    responsibilities: [
      "Record marketplace sales, fees, royalties and partner payouts from Cadastra.",
      "Reconcile on-chain tez transactions with payment providers and bank records.",
      "Account for tournament entries and prizes in Liquen Arena.",
      "Prepare monthly closes and reports for leadership.",
    ],
    required: [
      "3+ years in accounting, ideally fund, marketplace or payments accounting.",
      "Strong reconciliation skills and attention to detail.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Crypto or token accounting experience.", "CPA or equivalent (or progress toward it)."],
  }),

  // ───────────────────────── Legal & Compliance ─────────────────────────
  role({
    id: "securities-compliance-associate",
    title: "Securities Compliance Associate",
    departmentId: "legal-compliance",
    team: "Compliance",
    level: "Mid",
    postedAt: "2026-11-16",
    techFocus: "KYC/AML, Real Estate tokens, NFT marketplace, Tezos",
    summary:
      "Keep property tokens, drops and marketing on Cadastra compliant, and make sure every listing is honest and clear about what a transaction does.",
    responsibilities: [
      "Review Real Estate listings, drop pages and marketing for Cadastra before they go live.",
      "Run KYC/AML checks for property-token buyers and partners.",
      "Monitor marketplace activity and escalate unusual trading or payments.",
      "Keep compliance records and policies current as both products grow.",
    ],
    required: [
      "2–4 years in securities or financial compliance.",
      "Working knowledge of securities regulation and KYC/AML.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Digital-asset or NFT marketplace compliance experience.", "On-chain monitoring tools."],
  }),
  role({
    id: "deputy-general-counsel",
    title: "Deputy General Counsel",
    departmentId: "legal-compliance",
    team: "Legal",
    level: "Senior",
    postedAt: "2026-11-07",
    techFocus: "Securities, NFT rights, Royalties, Gaming, Tezos",
    summary:
      "Lead legal work across Cadastra and Liquen Arena: property tokens, NFT rights and royalties, partner drops, payments and tournaments.",
    responsibilities: [
      "Structure the legal framework for property tokens and Real Estate items on Cadastra.",
      "Draft and negotiate creator, partner and drop agreements, including NFT rights and royalties.",
      "Advise on tournaments, prizes and ratings in Liquen Arena, and on user terms and privacy.",
      "Work with engineering so smart contracts match the legal terms they represent.",
      "Explain legal trade-offs clearly to the team and leadership.",
    ],
    required: [
      "8+ years of legal practice, including in-house or law firm work on securities or fintech.",
      "Experience with digital assets, NFTs or blockchain products.",
      "Admitted to practice in at least one jurisdiction.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Gaming or consumer marketplace experience.", "Intellectual property and licensing for digital art."],
  }),

  // ───────────────────────── Product & Design ─────────────────────────
  role({
    id: "product-manager-tokenization",
    title: "Product Manager, Tokenization",
    departmentId: "product-design",
    team: "Product",
    level: "Senior",
    postedAt: "2026-11-13",
    techFocus: "NFT marketplace, Tezos, Web3 UX, Drops, Wallets",
    summary:
      "Own the roadmap for Cadastra and how it connects with Liquen Arena: NFT creation, Real Estate tokens, drops, dashboards and one shared wallet identity.",
    responsibilities: [
      "Own the roadmap for marketplace flows: browsing, listings, drops, minting, buying, selling and user dashboards.",
      "Define how property tokens, art editions and game items share the same wallet identity and assets.",
      "Work with design to keep Web3 UX simple for people who are new to crypto.",
      "Run staged releases with regular demos and fast feedback from users and partners.",
      "Plan drops with long-term partners from idea to launch.",
    ],
    required: [
      "4+ years of product management on consumer or marketplace products.",
      "Comfort working closely with engineers on technical trade-offs.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: ["Experience shipping NFT, Web3 or gaming products.", "Familiarity with Tezos and wallet-based sign-in."],
  }),
  role({
    id: "product-designer",
    title: "Product Designer (UX/UI)",
    departmentId: "product-design",
    team: "Design",
    level: "Mid–Senior",
    postedAt: "2026-11-06",
    techFocus: "Figma, Mobile-first UI, Web3 UX, Game UI, Design systems",
    summary:
      "Design Cadastra and Liquen Arena for people who are new to crypto: clear wallet flows, honest transaction states and mobile-first game screens.",
    responsibilities: [
      "Design marketplace flows for browsing, listings, drops, minting, buying, selling and dashboards.",
      "Design wallet connection, signing and status feedback (pending, confirmed, failed) that anyone can follow.",
      "Design mobile-first game screens for boards, timers, matchmaking and spectating.",
      "Maintain one design system across both products.",
      "Test designs with real collectors and players and iterate quickly.",
    ],
    required: [
      "4+ years of product design, with a portfolio of shipped work.",
      "Expert Figma skills and experience with responsive, mobile-first design.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Designing NFT, Web3 or game interfaces.", "Prototyping and motion design."],
  }),

  // ───────────────────────── Operations & Investor Relations ─────────────────────────
  role({
    id: "investor-onboarding-specialist",
    title: "Investor Onboarding Specialist",
    departmentId: "operations",
    team: "Investor Relations",
    level: "Associate",
    postedAt: "2026-11-04",
    techFocus: "Wallets, Tezos, KYC, Onboarding",
    summary:
      "Help new users get started on Cadastra and Liquen Arena: account setup, wallet connection, their first purchase and their first match.",
    responsibilities: [
      "Guide new buyers and players through email accounts, wallet-based sign-in and their first transaction.",
      "Handle KYC steps for Real Estate token buyers with the compliance team.",
      "Write simple onboarding guides for wallets, tez and drops.",
      "Share recurring onboarding problems with product and design.",
    ],
    required: [
      "1–3 years in customer onboarding, support or account management.",
      "Clear, patient written communication.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Hands-on use of Tezos or other crypto wallets.", "Support tools such as Zendesk or Intercom."],
  }),
  role({
    id: "transfer-agent-operations-associate",
    title: "Transfer Agent Operations Associate",
    departmentId: "operations",
    team: "Operations",
    level: "Associate",
    postedAt: "2026-11-02",
    techFocus: "Token registries, Tezos, Reconciliation, Real Estate tokens",
    summary:
      "Keep ownership records for the property tokens on Cadastra accurate, so the chain, our database and our partners' records always match.",
    responsibilities: [
      "Maintain holder records for the property tokens listed on Cadastra.",
      "Reconcile on-chain ownership with the application database and partner records.",
      "Process transfers, corrections and holder requests with engineering and compliance.",
      "Prepare regular holder reports.",
    ],
    required: [
      "1–3 years in transfer agent, fund administration or securities operations.",
      "Strong attention to detail and record keeping.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Experience with digital securities or token registries.", "Reading Tezos transactions in a block explorer."],
  }),

  // ───────────────────────── Marketing & Growth ─────────────────────────
  role({
    id: "growth-marketing-manager",
    title: "Growth Marketing Manager",
    departmentId: "marketing",
    team: "Growth",
    level: "Mid–Senior",
    postedAt: "2026-11-03",
    techFocus: "NFT drops, Gaming, Web3 community, Analytics",
    summary:
      "Grow the community of collectors, creators and players across Cadastra and Liquen Arena, from drops and tournaments to wallet sign-ups.",
    responsibilities: [
      "Plan and run campaigns for drops with long-term partners on Cadastra.",
      "Grow the Liquen Arena player base through tournaments, ratings, quests and referrals.",
      "Own the funnel from first visit to wallet connection and first transaction.",
      "Run experiments and report on acquisition, activation and retention.",
    ],
    required: [
      "4+ years in growth or performance marketing.",
      "Strong analytics and experimentation skills.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Marketing NFT, Web3 or gaming products.", "Community building on Discord and X."],
  }),
  role({
    id: "content-strategist",
    title: "Content Strategist",
    departmentId: "marketing",
    team: "Content",
    level: "Mid",
    postedAt: "2026-10-30",
    techFocus: "Content, NFT, Gaming, Tezos, Web3",
    summary:
      "Plan content that explains our connected Tezos ecosystem: Cadastra drops, Real Estate and art editions, and Liquen Arena tournaments.",
    responsibilities: [
      "Own the content calendar across the blog, newsletter and social channels.",
      "Tell the story of one ecosystem where property tokens, art, a marketplace and games share the same wallet.",
      "Write launch content for drops, partners and new games such as poker, cribbage and checkers.",
      "Work with product to explain Web3 features simply for people who are new to crypto.",
    ],
    required: ["3+ years in content strategy or editorial roles.", "Excellent writing and editing.", ENGLISH],
    preferred: [WEB3_BASICS, "Writing about NFTs, Web3 or games.", "SEO experience."],
  }),

  // ───────────────────────── Additional openings ─────────────────────────
  role({
    id: "part-time-smart-contract-auditor",
    title: "Smart Contract Auditor",
    departmentId: "engineering",
    team: "Security",
    level: "Senior",
    postedAt: "2026-11-28",
    techFocus: "Smart contract security, SmartPy, LIGO, FA2, Tezos",
    summary:
      "Audit the Tezos contracts behind Cadastra and Liquen Arena before they reach mainnet: FA2 tokens, minting, listings, royalties and game items.",
    responsibilities: {
      Security: [
        "Audit FA2, minting, marketplace listing and royalty contracts written in SmartPy or LIGO.",
        "Check edition management, metadata handling and the game item logic shared by both products.",
        "Write clear findings and verify fixes on testnets.",
        "Help engineers keep gas and storage costs low without trading away safety.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "3+ years auditing or writing production smart contracts.",
      "Strong knowledge of common vulnerability classes and review methods.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: [TEZOS_SKILLS, "Published audits or security research."],
  }),
  role({
    id: "part-time-qa-engineer",
    title: "QA Engineer, Platform",
    departmentId: "engineering",
    team: "Platform Engineering",
    level: "Mid",
    postedAt: "2026-11-27",
    techFocus: "Jest, Playwright, TypeScript, Tezos testnets, WebSockets",
    summary:
      "Make sure Cadastra and Liquen Arena work every time: marketplace flows, wallet transactions and real-time games across browsers and phones.",
    responsibilities: {
      Quality: [
        "Build automated tests for marketplace flows, wallet signing and transaction status.",
        "Test real-time games, matchmaking and tournaments on mobile browsers.",
        "Run regression checks on testnet before every mainnet release.",
        "Keep automated tests running in CI on every preview deployment.",
      ],
      "Across the stack": ACROSS_THE_STACK,
    },
    required: [
      "3+ years in QA or test automation for web products.",
      "Experience with Jest, Playwright or similar tools.",
      WEB3_BASICS,
      ENGLISH,
    ],
    preferred: ["Testing dApps on testnets.", "Testing real-time or multiplayer applications."],
  }),
  role({
    id: "part-time-capital-markets-analyst",
    title: "Capital Markets Analyst",
    departmentId: "capital-markets",
    team: "Syndication",
    level: "Analyst",
    postedAt: "2026-11-26",
    techFocus: "Market data, Pricing, NFT drops, Real Estate tokens, Tezos",
    summary: "Analyse demand, pricing and live market data for drops and Real Estate listings on Cadastra.",
    responsibilities: [
      "Track sales, prices in tez and live market data across Cadastra listings.",
      "Model demand and pricing for upcoming drops and Real Estate items.",
      "Prepare reports for partners and the capital markets team.",
      "Work with the data team on the market price feeds behind dashboards.",
    ],
    required: [
      "1–2 years in capital markets, investment banking or data analysis.",
      "Strong Excel or SQL skills.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Analysing NFT or crypto market data.", "Real estate market knowledge."],
  }),
  role({
    id: "part-time-investor-relations-associate",
    title: "Investor Relations Associate",
    departmentId: "capital-markets",
    team: "Distribution",
    level: "Associate",
    postedAt: "2026-11-25",
    techFocus: "Investor relations, Real Estate tokens, Tezos, Wallets",
    summary:
      "Be the point of contact for property-token holders and long-term partners on Cadastra, with clear updates on assets, drops and transactions.",
    responsibilities: [
      "Answer holder and partner questions about Real Estate items, drops and transactions.",
      "Prepare holder updates and partner reports.",
      "Keep CRM records current for buyers and partners.",
      "Explain clearly and honestly what each transaction does.",
    ],
    required: [
      "1–3 years in investor relations, client services or account management.",
      "Excellent written communication.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Real estate or digital-asset experience.", "Hands-on use of crypto wallets."],
  }),
  role({
    id: "part-time-cre-research-analyst",
    title: "CRE Research Analyst",
    departmentId: "investment-advisory",
    team: "Underwriting",
    level: "Analyst",
    postedAt: "2026-11-24",
    techFocus: "Real estate research, Market data, Real Estate tokens, Tezos",
    summary:
      "Research the commercial real estate markets behind Cadastra's Real Estate listings and turn the findings into clear listing data.",
    responsibilities: [
      "Research markets, comparables and trends for properties listed on Cadastra.",
      "Write the property and market summaries shown on Real Estate listings.",
      "Maintain the property data that feeds live market data and dashboards.",
      "Support the investment team on new listings.",
    ],
    required: [
      "1–2 years in commercial real estate research or analysis.",
      "Strong research and writing skills.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "CoStar or similar real estate data tools."],
  }),
  role({
    id: "part-time-spv-accountant",
    title: "SPV Accountant",
    departmentId: "finance",
    team: "Accounting",
    level: "Mid",
    postedAt: "2026-11-23",
    techFocus: "SPV accounting, Real Estate tokens, Tezos, Reconciliation",
    summary:
      "Account for the property entities behind the Real Estate tokens on Cadastra, and keep each entity's books in line with its token holders on Tezos.",
    responsibilities: [
      "Keep the books for the property entities behind Real Estate tokens on Cadastra.",
      "Record income, expenses and any distributions for each entity.",
      "Reconcile entity records with on-chain token ownership.",
      "Prepare entity financial statements and reporting packages.",
    ],
    required: [
      "2–4 years in fund, SPV or real estate accounting.",
      "Strong reconciliation and reporting skills.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Token or crypto accounting experience.", "CPA or equivalent (or progress toward it)."],
  }),
  role({
    id: "part-time-compliance-reviewer",
    title: "Compliance Reviewer",
    departmentId: "legal-compliance",
    team: "Compliance",
    level: "Mid",
    postedAt: "2026-11-22",
    techFocus: "Compliance review, NFT marketplace, Gaming, Tezos",
    summary: "Review listings, drops, marketing and tournament rules across Cadastra and Liquen Arena before they go live.",
    responsibilities: [
      "Review Real Estate and art listings, drop pages and marketing copy for Cadastra.",
      "Review tournament rules, prizes and promotions for Liquen Arena.",
      "Check that every flow is honest and clear about what a transaction does.",
      "Keep review records and flag issues to the legal team.",
    ],
    required: [
      "2+ years in compliance review or marketing compliance.",
      "Strong attention to detail and clear writing.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Digital assets, gaming or fintech experience.", "Securities or consumer-protection knowledge."],
  }),
  role({
    id: "part-time-ux-researcher",
    title: "UX Researcher",
    departmentId: "product-design",
    team: "Design",
    level: "Mid",
    postedAt: "2026-11-21",
    techFocus: "UX research, Web3 UX, Wallets, Game UX",
    summary:
      "Learn how collectors and players really use Cadastra and Liquen Arena, especially people who are new to crypto, and turn it into clear product decisions.",
    responsibilities: [
      "Run interviews and usability tests on wallet connection, minting, buying and selling.",
      "Study how players use game screens, matchmaking and tournaments on mobile browsers.",
      "Share findings with product, design and engineering, and track what changes.",
      "Build a panel of collectors, creators and players for regular feedback.",
    ],
    required: ["3+ years in UX research.", "Experience with both qualitative and quantitative methods.", ENGLISH],
    preferred: [WEB3_BASICS, "Research on Web3, fintech or gaming products."],
  }),
  role({
    id: "part-time-investor-support-specialist",
    title: "Investor Support Specialist",
    departmentId: "operations",
    team: "Investor Relations",
    level: "Associate",
    postedAt: "2026-11-20",
    techFocus: "Wallets, Tezos, Payments, Game support",
    summary:
      "Help collectors, token holders and players across Cadastra and Liquen Arena with wallets, payments, transactions and accounts.",
    responsibilities: [
      "Answer support requests about wallets, payments, transactions and accounts.",
      "Explain transaction status (pending, confirmed, failed) and help users resolve issues.",
      "Help players with matches, tournaments, ratings and quests.",
      "Log recurring issues and share them with product and engineering.",
    ],
    required: [
      "1–3 years in customer support, ideally for fintech or games.",
      "Clear, patient written communication.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Hands-on use of Tezos or other crypto wallets.", "Support tools such as Zendesk or Intercom."],
  }),
  role({
    id: "part-time-content-writer",
    title: "Content Writer, Investor Education",
    departmentId: "marketing",
    team: "Content",
    level: "Mid",
    postedAt: "2026-11-19",
    techFocus: "Education content, NFT, Tezos, Wallets, Gaming",
    summary:
      "Write clear guides that teach people how Cadastra and Liquen Arena work: wallets, tez, NFTs, Real Estate tokens, drops and tournaments.",
    responsibilities: [
      "Write beginner guides on wallets, tez, NFTs and how the marketplace works.",
      "Explain Real Estate tokens and art editions in plain language.",
      "Write help articles for Liquen Arena games, tournaments, ratings and quests.",
      "Keep guides up to date as features ship.",
    ],
    required: [
      "2+ years writing educational or explainer content.",
      "Ability to explain technical ideas to non-experts.",
      ENGLISH,
    ],
    preferred: [WEB3_BASICS, "Writing about crypto, fintech or games.", "SEO experience."],
  }),
];

export const BENEFITS = [
  {
    title: "Equity & upside",
    body: "Meaningful ownership in a company rebuilding a trillion-dollar asset class on digital rails.",
  },
  {
    title: "Remote-friendly",
    body: "Work from anywhere in the world. Every role is fully remote by design.",
  },
  {
    title: "Health & wellness",
    body: "Comprehensive medical, dental and vision coverage for you and your dependents.",
  },
  {
    title: "Time to recharge",
    body: "Flexible paid time off, company holidays and a culture that respects focus and rest.",
  },
  {
    title: "Learning budget",
    body: "An annual stipend for courses, certifications, conferences and the tools that keep you sharp.",
  },
  {
    title: "Frontier work",
    body: "Ship at the intersection of real estate, securities and blockchain, on problems with no playbook yet.",
  },
];

export const HIRING_STEPS = [
  {
    step: "01",
    title: "Application review",
    body: "Submit your application through any role on this page. Our talent team reads every submission and follows up either way.",
  },
  {
    step: "02",
    title: "Intro conversation",
    body: "A 30-minute call to understand your goals and share how the team and role actually work day to day.",
  },
  {
    step: "03",
    title: "Working session",
    body: "A role-specific deep dive with the team you'd join: a technical walkthrough, portfolio review, or case discussion.",
  },
  {
    step: "04",
    title: "Final & offer",
    body: "Meet leadership, align on comp and start date, and get a clear, written offer. Most processes wrap within two to three weeks.",
  },
];

export const CAREERS_FAQ = [
  {
    q: "Do I need blockchain experience to apply?",
    a: "For engineering roles on the protocol team, yes. Many roles across capital markets, compliance, finance, product and operations do not require it. We care most about judgment, ownership and a willingness to learn a fast-moving space.",
  },
  {
    q: "Are these roles remote?",
    a: "Yes. Every role is fully remote and open to candidates worldwide.",
  },
  {
    q: "Do I need a FINRA license?",
    a: "Only specific capital-markets and advisory roles require an active FINRA registration, and each posting states which. For other roles no license is needed.",
  },
  {
    q: "I don't see a role that fits. Can I still apply?",
    a: "Yes. Use the general application at the bottom of this page. We keep strong candidates on file and reach out when a matching role opens.",
  },
  {
    q: "How long does the process take?",
    a: "Most candidates move from application to offer within two to three weeks, depending on scheduling and the role.",
  },
  {
    q: "Can I apply to more than one role?",
    a: "Yes. Apply to each role you're interested in, and if another role is a better fit we'll let you know.",
  },
];

export const EEO_STATEMENT =
  "RedSwan Digital Real Estate is an equal opportunity employer. We celebrate diversity and are committed to an inclusive environment for all employees. We do not discriminate on the basis of race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, veteran status, or any other protected characteristic. If you need a reasonable accommodation during the application process, let us know.";

/** Headline figures for the careers overview band. */
export function careerStats() {
  const locations = new Set(JOBS.map((j) => j.location.replace(/\s*\(.*\)/, "").trim()));
  return {
    roles: JOBS.length,
    // Only departments that currently have an open role.
    departments: new Set(JOBS.map((j) => j.departmentId)).size,
    locations: locations.size,
  };
}

/** The short facts shown under a role's title (location · employment · pay), skipping blanks. */
export function jobMetaParts(job) {
  return [job.location, job.workplace, job.type, job.compensation, job.level].filter(Boolean);
}

/**
 * The sections shown on a role's page. Roles with `sections` render them as written;
 * roles that use the older responsibilities / requirements / niceToHave lists still work.
 */
export function jobSections(job) {
  if (job.sections) return job.sections;
  return [
    ["What you'll do", job.responsibilities],
    ["What we're looking for", job.requirements],
    ["Nice to have", job.niceToHave],
  ]
    .filter(([, items]) => items?.length)
    .map(([title, items]) => ({ title, blocks: [{ ul: items }] }));
}

export function listDepartments() {
  return DEPARTMENTS;
}

export function departmentById(id) {
  return DEPARTMENTS.find((d) => d.id === id) || null;
}

export function departmentLabel(id) {
  return departmentById(id)?.label || id;
}

export function listJobs() {
  return JOBS;
}

export function listJobSlugs() {
  return JOBS.map((j) => j.id);
}

export function getJob(slug) {
  return JOBS.find((j) => j.id === slug) || null;
}

export function countByDepartment() {
  const counts = {};
  for (const job of JOBS) counts[job.departmentId] = (counts[job.departmentId] || 0) + 1;
  return counts;
}

export function relatedJobs(job, limit = 3) {
  if (!job) return [];
  return JOBS.filter((j) => j.id !== job.id && j.departmentId === job.departmentId).slice(0, limit);
}

/** Distinct values for a job field, in first-seen order — used to build filter options. */
export function distinctValues(key) {
  return [...new Set(JOBS.map((j) => j[key]).filter(Boolean))];
}

/**
 * Filter jobs by free-text query plus any of the structured facets. Pure function
 * so the hub can run it client-side as the user types or changes a filter.
 */
export function filterJobs(
  jobs,
  { query = "", departmentId = "all", type = "all", workplace = "all", level = "all" } = {},
) {
  const q = query.trim().toLowerCase();
  return jobs.filter((job) => {
    if (departmentId !== "all" && job.departmentId !== departmentId) return false;
    if (type !== "all" && job.type !== type) return false;
    if (workplace !== "all" && job.workplace !== workplace) return false;
    if (level !== "all" && job.level !== level) return false;
    if (!q) return true;
    const haystack = [
      job.title,
      job.team,
      job.projects,
      job.location,
      job.workplace,
      job.type,
      job.level,
      job.compensation,
      job.techFocus,
      job.summary,
      departmentLabel(job.departmentId),
      ...jobSections(job).flatMap((s) => [s.title, ...s.blocks.flatMap((b) => b.p ?? b.h ?? b.ul ?? b.ol ?? [])]),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

/** Sort a job list without mutating the input. */
export function sortJobs(jobs, sort = "newest") {
  const arr = [...jobs];
  if (sort === "az") arr.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "za") arr.sort((a, b) => b.title.localeCompare(a.title));
  else arr.sort((a, b) => String(b.postedAt).localeCompare(String(a.postedAt))); // newest
  return arr;
}
