// Careers data: departments (sections) and job postings, plus small query helpers.
// Used by the careers hub (components/pages/CareersPage.jsx) and the job detail
// route (app/about/careers/[slug]/page.jsx). Plain data — safe to import on the
// server or in client components.

export const DEPARTMENTS = [
  {
    id: "engineering",
    label: "Engineering & Blockchain",
    blurb:
      "Build Terrastra and Liquen Arena end to end on Tezos: interfaces, APIs, smart contracts, indexers and the pipelines that ship them.",
  },
  {
    id: "capital-markets",
    label: "Capital Markets & Distribution",
    blurb:
      "Bring investors, collectors and long-term partners to the Real Estate items and drops listed on Terrastra.",
  },
  {
    id: "investment-advisory",
    label: "Investment Advisory",
    blurb:
      "Research, underwrite and advise on the real estate behind the property tokens offered on Terrastra.",
  },
  {
    id: "finance",
    label: "Finance & Accounting",
    blurb: "Keep treasury, payments, royalties and reporting accurate in tez and fiat across Terrastra and Liquen Arena.",
  },
  {
    id: "legal-compliance",
    label: "Legal & Compliance",
    blurb: "Keep property tokens, NFT drops, payments and tournaments on Terrastra and Liquen Arena compliant and clear.",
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

/**
 * Builds a role page in the job-description format. Every section is written for the
 * role itself: `about` (paragraphs), `summary` (also shown on its careers card) plus
 * `overview`, `responsibilities` (bullets, or { "Sub-heading": [bullets] } for grouped
 * lists), `required`, `preferred`, `values`, `workingStyle` and `hiring` ({ steps, note }).
 */
function role({ about, overview, responsibilities, required, preferred, values, workingStyle, hiring, ...job }) {
  const technical = job.departmentId === "engineering";
  const responsibilityBlocks = Array.isArray(responsibilities)
    ? [{ ul: responsibilities }]
    : Object.entries(responsibilities).flatMap(([h, ul]) => [{ h }, { ul }]);
  return {
    location: "Worldwide",
    workplace: "Remote",
    type: "Full-time",
    ...job,
    sections: [
      { title: "About the Project", blocks: about.map((p) => ({ p })) },
      { title: "Position Overview", blocks: [{ p: job.summary }, { p: overview }] },
      { title: "Key Responsibilities", blocks: responsibilityBlocks },
      { title: "Required Experience", blocks: [{ ul: required }] },
      { title: technical ? "Preferred Technical Skills" : "Preferred Skills", blocks: [{ ul: preferred }] },
      { title: "What We Value", blocks: [{ ul: values }] },
      { title: "Working Style", blocks: [{ ul: workingStyle }] },
      { title: "How We Hire", blocks: [{ ol: hiring.steps }, { p: hiring.note }] },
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
    projects: "Shared Tezos contract layer for Terrastra and Liquen Arena",
    techFocus: "Tezos, SmartPy/LIGO, FA2, Taquito, TypeScript, Node.js, Web3, Blockchain",
    summary:
      "Lead the blockchain layer behind Terrastra and Liquen Arena on Tezos: the FA2 token, minting, marketplace and royalty contracts, and the services that connect them to both products.",
    about: [
      "We are building one connected ecosystem on Tezos where property tokens, art editions, a marketplace and games share the same wallet identity and assets.",
      "Protocol Engineering owns the contract layer underneath that ecosystem. Every NFT minted on Terrastra and every item earned in Liquen Arena passes through contracts this team designs, which puts this role at the centre of both products.",
    ],
    overview:
      "This is a hands-on lead role. You will still write and review contracts every week, while setting the technical direction the rest of the protocol team builds on and working closely with product on what ships next.",
    responsibilities: {
      "Architecture and delivery": [
        "Own the architecture of our Tezos contracts for FA2 tokens, minting, marketplace listings and royalties across Art, Real Estate and Gaming items.",
        "Design the shared wallet identity that lets property tokens, art editions and game items move between Terrastra and Liquen Arena.",
        "Lead features from the UI to the smart contract and into production together with front-end and back-end engineers.",
        "Plan contract upgrades and migrations so that live listings and player assets are never put at risk.",
      ],
      Leadership: [
        "Set the standards for contract testing, security review and on-chain monitoring.",
        "Mentor engineers who are new to Tezos and review their contract work.",
        "Explain protocol trade-offs to product, legal and leadership in plain language.",
      ],
    },
    required: [
      "6+ years building production software, including 3+ years of hands-on blockchain work on any chain.",
      "A track record of designing and shipping smart contract systems that hold real user value.",
      "Deep knowledge of token standards (FA2, ERC-721/1155 or equivalents) and royalty models.",
      "Strong TypeScript and Node.js skills for the services that surround the contracts.",
      "Experience leading technical decisions and mentoring other engineers.",
    ],
    preferred: [
      "Tezos: Taquito, Beacon, FA2, SmartPy or LIGO. EVM experience (Solidity, ethers.js, wagmi) is welcome and transfers well.",
      "Cross-application asset models, for example in-game items that are also tradable NFTs.",
      "Formal verification or property-based testing of contracts.",
    ],
    values: [
      "Correctness first: be honest and clear about what a transaction does.",
      "Designs simple enough for the whole team to reason about.",
      "Leading through code review and example rather than instruction.",
      "Long-term thinking about assets that users will hold for years.",
    ],
    workingStyle: [
      "Architecture decisions are written up, reviewed asynchronously and then discussed live.",
      "A weekly protocol sync with product and the back-end team.",
      "Changes to live contracts go through a staged testnet release and a second reviewer.",
    ],
    hiring: {
      steps: [
        "Application review by engineering leadership. We reply either way.",
        "A 45-minute conversation about contract systems you have designed and shipped.",
        "Architecture exercise: design a contract change for Terrastra or Liquen Arena, then walk us through it.",
        "Meet the leadership team and receive a written offer.",
      ],
      note: "Please include links to contracts, repositories or audits you have worked on. The process usually takes 2–3 weeks.",
    },
  }),
  role({
    id: "smart-contract-engineer",
    title: "Smart Contract Engineer",
    departmentId: "engineering",
    team: "Protocol Engineering",
    level: "Mid–Senior",
    featured: true,
    postedAt: "2026-11-22",
    projects: "Terrastra minting, listing and royalty contracts",
    techFocus: "SmartPy, LIGO, FA2, Tezos, Taquito, IPFS, Web3, NFT",
    summary:
      "Write, test and deploy the Tezos smart contracts that mint, list and trade NFTs on Terrastra and power game items in Liquen Arena.",
    about: [
      "Terrastra is our NFT marketplace for Art, Real Estate and Gaming items, priced in tez. It covers NFT creation, wallet integration, payments, dashboards, live market data and drops with long-term partners.",
      "Behind each of those features sits a set of Tezos contracts: FA2 token contracts for every collection, a marketplace contract for listings and sales, and royalty logic that pays creators on every resale. This role writes and maintains them.",
    ],
    overview:
      "You will spend most of your time in SmartPy or LIGO, with regular work on the TypeScript code that calls your contracts. If you have shipped contracts on another chain such as EVM or Solana, we will help you get productive on Tezos.",
    responsibilities: {
      Contracts: [
        "Write, test and deploy smart contracts for FA2 tokens, minting, marketplace listings and royalties (SmartPy or LIGO).",
        "Implement royalty enforcement, edition management and asset metadata (IPFS or similar).",
        "Test contracts on testnets, review them for security issues and keep gas and storage costs low.",
      ],
      "Drops and releases": [
        "Prepare the contracts and metadata for drops with long-term partners, from setup to mint day.",
        "Work with front-end engineers so that minting and purchase flows call your contracts correctly.",
        "Respond to audit findings and ship fixes through testnet before mainnet.",
      ],
    },
    required: [
      "3+ years writing production smart contracts on any chain.",
      "A solid understanding of NFT standards, editions, metadata and royalties.",
      "Familiarity with common contract vulnerabilities and how to test for them.",
      "Comfort reading and writing TypeScript for contract integrations.",
    ],
    preferred: [
      "SmartPy or LIGO used in production.",
      "Integrating contracts with front ends through Taquito and Beacon (plus WalletConnect).",
      "Prior audit experience or published security research.",
    ],
    values: [
      "Contracts that a creator can still trust years after the drop.",
      "Small, readable code over clever code.",
      "Asking for review early rather than late.",
    ],
    workingStyle: [
      "Contract changes ship behind testnet releases and peer review.",
      "Close pairing with the front-end engineers who build on your contracts.",
      "Release planning aligned with the partner drop calendar.",
    ],
    hiring: {
      steps: [
        "Application review. We reply either way.",
        "30-minute intro call.",
        "Test project on Terrastra or Liquen Arena, followed by a technical walkthrough.",
        "Meet the leadership team, then a written offer.",
      ],
      note: "Share a contract you have written, ideally one that is deployed. A link to the source code or a block explorer is enough.",
    },
  }),
  role({
    id: "blockchain-protocol-engineer",
    title: "Blockchain Protocol Engineer",
    departmentId: "engineering",
    team: "Protocol Engineering",
    level: "Mid–Senior",
    postedAt: "2026-11-18",
    projects: "Tezos transaction and indexing services for Terrastra and Liquen Arena",
    techFocus: "Tezos, Taquito, Node.js, TypeScript, Indexers, WebSockets, Blockchain",
    summary:
      "Own how Terrastra and Liquen Arena talk to the Tezos network: submitting, tracking and reconciling every transaction so users always know what a transaction does.",
    about: [
      "Terrastra and Liquen Arena both depend on the Tezos network for minting, sales and in-game rewards. Users see a single button; underneath, each transaction is submitted, confirmed and reflected in our database.",
      "This role owns the path between our applications and the chain, so that listings, ownership and game rewards always match what is on-chain.",
    ],
    overview:
      "You will work mostly in Node.js and TypeScript, close to the network. Experience on another chain transfers well, and the team will help you learn the Tezos specifics.",
    responsibilities: {
      "Chain integration": [
        "Build and maintain services that submit, monitor and reconcile Tezos transactions for minting, listings, sales and game rewards.",
        "Handle pending, confirmed and failed states reliably so the front end can show clear status feedback.",
        "Index on-chain events and sync token ownership, listings and sales into the application database.",
      ],
      Platform: [
        "Expose clean internal APIs so product features never handle raw chain calls.",
        "Monitor node and indexer health, and fail over when a provider degrades.",
        "Benchmark fees and throughput as transaction volume grows.",
      ],
    },
    required: [
      "3+ years of back-end engineering with real exposure to at least one blockchain network.",
      "Strong understanding of transaction lifecycles, finality and fees.",
      "Proficiency in Node.js (TypeScript), relational databases and job queues.",
      "Experience building services that recover cleanly from partial failures.",
    ],
    preferred: [
      "Running Tezos nodes or working directly with the Tezos RPC.",
      "PostgreSQL or MongoDB, Redis, and blockchain indexers.",
      "Event-driven architectures and idempotent job processing.",
    ],
    values: [
      "Users should never have to wonder whether their transaction went through.",
      "Systems that fail loudly and recover quietly.",
      "Measuring before optimizing.",
    ],
    workingStyle: [
      "A light on-call rotation shared across the platform team, kept quiet by good alerting.",
      "Short design notes before any large change to transaction handling.",
      "Regular reconciliation reviews with the data engineer.",
    ],
    hiring: {
      steps: [
        "Application review by a protocol engineer.",
        "Intro call about your experience running services against a blockchain.",
        "Take-home exercise: design a reliable transaction pipeline, then discuss it with the team.",
        "A conversation with leadership, followed by a written offer.",
      ],
      note: "In your application, tell us about the hardest on-chain failure you have had to debug.",
    },
  }),
  role({
    id: "web3-frontend-engineer",
    title: "Web3 Frontend Engineer",
    departmentId: "engineering",
    team: "Platform Engineering",
    level: "Mid",
    postedAt: "2026-11-15",
    projects: "Terrastra marketplace interface and Liquen Arena game screens",
    techFocus: "TypeScript, React/Next.js, Taquito, Beacon, WalletConnect, WebSockets, Web3",
    summary:
      "Build the responsive, mobile-first interfaces of Terrastra and Liquen Arena in React, Next.js and TypeScript, from wallet connection and minting to live game boards.",
    about: [
      "Terrastra and Liquen Arena are used mostly in mobile browsers, often by people connecting a wallet for the first time. The interface is where they decide whether to trust us.",
      "Liquen Arena is a mobile-first, browser-based arena for backgammon and chess, with tournaments, ratings and wallet-based sign-in. Poker, cribbage and checkers are next, and each new game needs its own board, timers and match screens.",
    ],
    overview:
      "You will own front-end features from design hand-off to production, working daily with the back-end and contract engineers whose APIs you call.",
    responsibilities: {
      "Front-end": [
        "Build responsive, mobile-first interfaces in React, Next.js and TypeScript for the marketplace and the game arena.",
        "Implement wallet connection, transaction signing and clear status feedback (pending, confirmed, failed) so users always know what a transaction does.",
        "Build marketplace flows: browsing, listings, drops, minting, buying, selling and user dashboards.",
        "Build real-time game screens (boards, timers, matchmaking, spectating) that stay smooth on mobile browsers.",
        "Work with design to keep Web3 UX simple for people who are new to crypto.",
      ],
      Quality: [
        "Keep load times and bundle size in check as features grow.",
        "Write component and end-to-end tests for wallet and checkout flows.",
      ],
    },
    required: [
      "3+ years of professional front-end development with JavaScript/TypeScript.",
      "Strong React or Next.js skills and a careful eye for responsive, mobile-first UI.",
      "Hands-on Web3 work on any chain: wallet integration, smart contract interaction or dApp development.",
      "Experience managing state for real-time data.",
    ],
    preferred: [
      "Integrating wallets and on-chain calls with Taquito and Beacon (plus WalletConnect).",
      "Real-time systems with WebSockets, or multiplayer game development.",
      "Canvas or SVG animation for game boards.",
      "Testing with Jest and Playwright.",
    ],
    values: [
      "Interfaces that tell the truth about every pending transaction.",
      "Mobile performance treated as a feature.",
      "Accessibility as a default, not a follow-up ticket.",
    ],
    workingStyle: [
      "Weekly design reviews with the product designer.",
      "A preview deployment for every pull request.",
      "Demos of finished features at the end of each stage.",
    ],
    hiring: {
      steps: [
        "Review of your application and any live work you link to.",
        "A 30-minute call with a front-end engineer.",
        "Build a small wallet-connected screen, then walk us through your choices.",
        "Final call with leadership and an offer in writing.",
      ],
      note: "Links to live products or repositories you built help us most.",
    },
  }),
  role({
    id: "blockchain-security-engineer",
    title: "Blockchain Security Engineer",
    departmentId: "engineering",
    team: "Security",
    level: "Senior",
    postedAt: "2026-11-12",
    projects: "Security across Terrastra, Liquen Arena and shared infrastructure",
    techFocus: "Smart contract security, Tezos, SmartPy/LIGO, Wallet security, Node.js, AWS",
    summary:
      "Keep Terrastra and Liquen Arena safe end to end: smart contracts, wallet sign-in, game fairness, keys and infrastructure.",
    about: [
      "Terrastra holds creators' work and buyers' assets, while Liquen Arena runs ranked matches and tournaments where fairness matters. Both share wallets, sign-in and infrastructure, so a weakness in one affects the other.",
      "The security function covers that whole surface: contracts, authentication, game integrity, keys and cloud.",
    ],
    overview:
      "You will be the senior security voice in engineering: reviewing work across every team, setting policy, and leading the response if something goes wrong.",
    responsibilities: {
      "Application and contracts": [
        "Review FA2, marketplace and royalty contracts for security issues before every mainnet deployment.",
        "Harden wallet-signature sign-in, session handling and rate limiting across both products.",
        "Check that server-authoritative game logic, dice and RNG stay fair and tamper-resistant.",
      ],
      Operations: [
        "Manage environments, secrets and keys safely across testnet and mainnet.",
        "Lead threat modeling and incident response with the engineering team.",
        "Coordinate external audits and a responsible disclosure program.",
      ],
    },
    required: [
      "5+ years in application or infrastructure security, including 2+ years focused on smart contracts or Web3.",
      "Strong knowledge of smart contract and wallet attack patterns.",
      "Hands-on experience securing Node.js services and cloud infrastructure.",
      "Experience running or contributing to incident response.",
    ],
    preferred: [
      "Published audits, bug bounty findings or security research.",
      "Cloud and DevOps: AWS, Vercel, Docker, GitHub Actions.",
      "Anti-cheat or fair-play systems for online games.",
    ],
    values: [
      "Security practices that engineers want to follow because they are practical.",
      "Clear, blameless write-ups after every incident.",
      "Protecting users first and reputation second.",
    ],
    workingStyle: [
      "Involved in design reviews from the start rather than called in at the end.",
      "A quarterly threat-model refresh across both products.",
      "An async security review queue with agreed response times.",
    ],
    hiring: {
      steps: [
        "Application review by engineering leadership.",
        "A conversation about a security issue you found or handled.",
        "Review exercise: find and explain the issues in a sample contract and API.",
        "Leadership interview, then a written offer.",
      ],
      note: "Links to audits, write-ups or disclosed findings are welcome. Please remove anything confidential.",
    },
  }),
  role({
    id: "backend-engineer-tokenization",
    title: "Backend Engineer, Tokenization Platform",
    departmentId: "engineering",
    team: "Platform Engineering",
    level: "Mid",
    postedAt: "2026-11-10",
    projects: "APIs, authentication and game servers for Terrastra and Liquen Arena",
    techFocus: "Node.js, TypeScript, REST/GraphQL, PostgreSQL, Redis, WebSockets, Tezos",
    summary:
      "Design and run the Node.js services behind Terrastra and Liquen Arena: APIs, authentication, game servers and the sync that keeps the marketplace in step with Tezos.",
    about: [
      "Every listing, sale, match and tournament runs through our back end. It connects the Tezos chain, the marketplace database and the real-time servers that power Liquen Arena.",
      "The tokenization platform is the layer that turns on-chain assets into something people can browse, buy and play with.",
    ],
    overview:
      "You will design APIs and services in Node.js and TypeScript and own them in production, working closely with front-end and protocol engineers.",
    responsibilities: {
      "Back-end": [
        "Design and maintain REST or GraphQL APIs, databases and business logic in Node.js (TypeScript).",
        "Build authentication, including wallet-signature sign-in and email accounts, with rate limiting and secure session handling.",
        "Run server-authoritative game logic over WebSockets: fair dice and RNG, match state, tournaments, Elo ratings, XP and quests.",
        "Integrate third-party services such as market price feeds, payments and notifications.",
      ],
      Ownership: [
        "Write API documentation that front-end engineers can build against without asking.",
        "Profile and fix slow queries and endpoints as usage grows.",
      ],
    },
    required: [
      "3+ years of professional back-end development with JavaScript/TypeScript.",
      "Node.js back-end experience (API design, databases, system architecture).",
      "Experience designing authentication and session handling.",
      "Comfort working with WebSockets or other long-lived connections.",
    ],
    preferred: [
      "Real-time multiplayer or matchmaking systems.",
      "Payment provider integrations.",
      "Wallet-signature authentication on any chain.",
    ],
    values: [
      "APIs that are predictable and pleasant to build on.",
      "Fairness in every game result the server decides.",
      "Owning what you deploy, including after release.",
    ],
    workingStyle: [
      "API contracts agreed with front-end before implementation starts.",
      "Small pull requests, reviewed within a day.",
      "Production ownership shared across the platform team.",
    ],
    hiring: {
      steps: [
        "Application review. Every applicant hears back from us.",
        "Intro call with a back-end engineer.",
        "Build a small API with authentication and a real-time endpoint, then review it with us.",
        "Leadership call and written offer.",
      ],
      note: "Tell us about a back-end system you designed and how it held up in production.",
    },
  }),
  role({
    id: "devops-infrastructure-engineer",
    title: "DevOps / Infrastructure Engineer",
    departmentId: "engineering",
    team: "Platform Engineering",
    level: "Mid–Senior",
    postedAt: "2026-11-08",
    projects: "Infrastructure for Terrastra, Liquen Arena game servers and indexers",
    techFocus: "AWS, Vercel, Docker, GitHub Actions, Monitoring, Tezos, DevOps",
    summary:
      "Own the pipelines, infrastructure and monitoring that keep Terrastra, the Liquen Arena game servers and our blockchain indexers fast, safe and online.",
    about: [
      "We run web apps, APIs, real-time game servers and blockchain indexers across Vercel and a cloud provider, with separate testnet and mainnet environments.",
      "Both products are live and used every day, so uptime and safe releases matter from your first week.",
    ],
    overview:
      "You will own CI/CD, infrastructure and observability, and be the person the team turns to for how we deploy and run services.",
    responsibilities: {
      DevOps: [
        "Own CI/CD pipelines (GitHub Actions or similar) with automated tests, linting and preview deployments.",
        "Deploy and run services on Vercel and a cloud provider (AWS preferred), using Docker where it helps.",
        "Set up monitoring, logging and alerting for APIs, game servers and blockchain indexers.",
        "Improve performance, uptime and cost as usage grows.",
      ],
      Reliability: [
        "Keep testnet and mainnet environments separate, with safe promotion between them.",
        "Write runbooks and lead post-incident reviews.",
        "Scale game servers for tournament peaks.",
      ],
    },
    required: [
      "3+ years running production infrastructure and CI/CD.",
      "Hands-on experience with AWS (or another major cloud), Docker and infrastructure as code.",
      "Experience operating real-time services or APIs under load.",
      "Strong Linux and networking fundamentals.",
    ],
    preferred: ["Terraform or Pulumi.", "Running blockchain nodes or indexers.", "Vercel and edge deployments."],
    values: [
      "Releases so routine that nobody worries about them.",
      "Cost awareness without cutting corners on safety.",
      "Documentation that lets anyone handle an incident.",
    ],
    workingStyle: [
      "Infrastructure changes go through code review, just like application code.",
      "On-call duty shared with the platform engineers.",
      "A monthly review of cost and reliability.",
    ],
    hiring: {
      steps: [
        "Application review by the platform team.",
        "Intro call about infrastructure you have run.",
        "Practical exercise: design a deployment and monitoring setup for a game server, then discuss it.",
        "Leadership conversation, then a written offer.",
      ],
      note: "Describe an outage you helped resolve and what changed afterwards.",
    },
  }),
  role({
    id: "blockchain-data-engineer",
    title: "Blockchain Data Engineer",
    departmentId: "engineering",
    team: "Data",
    level: "Mid",
    postedAt: "2026-11-05",
    projects: "Terrastra market data and dashboards; Liquen Arena game analytics",
    techFocus: "Indexers, PostgreSQL, Node.js, TypeScript, Tezos, Market data, Analytics",
    summary:
      "Turn Tezos on-chain activity into reliable data for Terrastra and Liquen Arena: ownership, listings, sales, live market data, ratings and player dashboards.",
    about: [
      "Terrastra shows live market data and user dashboards, and Liquen Arena tracks ratings, XP and quest progress. All of it depends on accurate data from Tezos and from our own services.",
      "The data team turns raw on-chain events into numbers that users and the business can trust.",
    ],
    overview:
      "You will own the pipelines from indexer to dashboard and support the protocol, back-end and capital markets colleagues who rely on your data.",
    responsibilities: {
      "Data pipelines": [
        "Build the pipelines behind live market data and user dashboards on Terrastra.",
        "Integrate third-party market price feeds and keep prices in tez and fiat accurate.",
        "Model game data for tournaments, Elo ratings, XP and quests in Liquen Arena.",
      ],
      "Data quality": [
        "Reconcile on-chain and off-chain records and alert when they drift.",
        "Define shared metrics with product and marketing and keep them consistent.",
        "Document datasets so others can query them safely.",
      ],
    },
    required: [
      "3+ years in data or back-end engineering.",
      "Strong SQL and experience designing data models and pipelines.",
      "Familiarity with blockchain data on any chain.",
      "Experience with scheduling and orchestration tools.",
    ],
    preferred: [
      "Tezos indexer APIs or Taquito.",
      "dbt, Airflow or similar tools.",
      "Dashboard tools such as Metabase.",
    ],
    values: [
      "One source of truth for every number we publish.",
      "Data quality checks before data speed.",
      "Making data easy for non-engineers to use.",
    ],
    workingStyle: [
      "Metric definitions reviewed with the teams that use them.",
      "Pipelines tested and versioned like application code.",
      "Regular data reviews with product and capital markets.",
    ],
    hiring: {
      steps: [
        "Application review by an engineer on the data team.",
        "Intro call about data systems you have built.",
        "Exercise: model marketplace sales from sample on-chain events, then present your approach.",
        "Final call with leadership and an offer letter.",
      ],
      note: "If you can, share examples of pipelines or dashboards you have built.",
    },
  }),

  // ───────────────────────── Capital Markets & Distribution ─────────────────────────
  role({
    id: "broker-dealer-representative",
    title: "Broker Dealer Representative",
    departmentId: "capital-markets",
    team: "Distribution",
    level: "Mid–Senior",
    postedAt: "2026-11-20",
    projects: "Terrastra Real Estate listings and partner drops",
    techFocus: "Real Estate tokens, NFT drops, Tezos, Wallets",
    summary:
      "Bring investors, collectors and long-term partners to the Real Estate items and property tokens listed on Terrastra, our Tezos NFT marketplace.",
    about: [
      "Alongside art and gaming items, Terrastra lists Real Estate items: property tokens issued on Tezos and priced in tez. Buyers use the same wallet and marketplace as everything else in our ecosystem.",
      "The Distribution team connects those listings with investors and long-term partners, and makes sure every buyer understands what they are buying.",
    ],
    overview:
      "You will manage your own book of investor and partner relationships, working with operations and compliance on every placement.",
    responsibilities: [
      "Build and manage relationships with investors and partners interested in property tokens on Terrastra.",
      "Present Real Estate listings and drops, and explain clearly what each purchase and transaction does.",
      "Guide buyers through wallet setup, payment in tez and their first purchase with the operations team.",
      "Work with long-term partners on drop timing, pricing and distribution.",
      "Keep accurate records consistent with your registration obligations.",
    ],
    required: [
      "Active FINRA Series 7 (or equivalent) registration.",
      "3+ years in capital markets, private placements or investment sales.",
      "An established investor network, or a proven ability to build one.",
      "A clean regulatory record.",
    ],
    preferred: [
      "Series 63/65/66.",
      "Real estate or digital-asset distribution experience.",
      "Personal experience buying on an NFT marketplace.",
    ],
    values: [
      "Suitability before sales targets.",
      "Plain-language explanations of risk.",
      "Long relationships over one-off placements.",
    ],
    workingStyle: [
      "A weekly pipeline review with the capital markets team.",
      "Every placement checked with compliance.",
      "Shared CRM notes so the team can support your clients.",
    ],
    hiring: {
      steps: [
        "Application review, including a registration check.",
        "Intro call with capital markets leadership.",
        "Role-play: present a Real Estate listing on Terrastra to a prospective investor.",
        "Final meeting and written offer.",
      ],
      note: "Please list your current registrations and your CRD number in your application.",
    },
  }),
  role({
    id: "capital-markets-associate",
    title: "Capital Markets Associate",
    departmentId: "capital-markets",
    team: "Syndication",
    level: "Associate",
    postedAt: "2026-11-14",
    projects: "Real Estate drops on Terrastra",
    techFocus: "Real Estate tokens, NFT drops, Market data, Tezos",
    summary:
      "Support Real Estate drops on Terrastra from preparation to close: listing materials, partner coordination, buyer communications and reporting.",
    about: [
      "Real Estate drops on Terrastra bring property tokens to market in planned releases with long-term partners. Each drop needs listing materials, careful coordination and reporting.",
      "The Syndication team runs those drops from first preparation to close.",
    ],
    overview:
      "This associate role offers broad exposure: you will work with partners, product, operations and senior representatives on every drop.",
    responsibilities: [
      "Prepare listing materials, drop pages and buyer communications for Real Estate items on Terrastra.",
      "Coordinate drops with long-term partners, the product team and operations.",
      "Track pipeline, sales and live market data for active drops.",
      "Support senior representatives with buyer and partner relationships.",
      "Write post-drop summaries with lessons for the next release.",
    ],
    required: [
      "1–3 years in capital markets, investment banking, private equity or real estate.",
      "Strong financial literacy and attention to detail.",
      "Excellent organization across many moving parts.",
    ],
    preferred: [
      "FINRA registration (or willingness to obtain it).",
      "Hands-on use of NFT marketplaces or crypto wallets.",
      "Experience with real estate offering documents.",
    ],
    values: [
      "Accuracy in every number a buyer sees.",
      "Owning the checklist so nothing slips.",
      "Curiosity about how tokenized assets work.",
    ],
    workingStyle: [
      "A drop calendar planned weeks ahead with partners.",
      "Daily check-ins while a drop is live.",
      "Close mentorship from senior representatives.",
    ],
    hiring: {
      steps: [
        "Application review by the syndication team.",
        "Intro conversation about your deal experience.",
        "Case exercise: plan the timeline and materials for a Real Estate drop.",
        "Meet leadership; a written offer follows.",
      ],
      note: "A short note on a transaction you supported is helpful.",
    },
  }),

  // ───────────────────────── Investment Advisory ─────────────────────────
  role({
    id: "ria-representative",
    title: "RIA Representative",
    departmentId: "investment-advisory",
    team: "Advisory",
    level: "Senior",
    postedAt: "2026-11-19",
    projects: "Advisory for property tokens on Terrastra",
    techFocus: "Real Estate tokens, Tezos, Wallets, Digital assets",
    summary:
      "Give advisory oversight and suitability review to clients considering the property tokens offered on Terrastra, our Tezos NFT marketplace.",
    about: [
      "Property tokens on Terrastra give clients a new way to hold real estate exposure, kept in their own Tezos wallet. That calls for careful, well-documented advice.",
      "The Advisory team makes sure each client's holdings fit their goals, and that clients understand how tokens, wallets and payment in tez work.",
    ],
    overview:
      "You will act in a fiduciary capacity for advisory clients and work with compliance and operations on onboarding and reviews.",
    responsibilities: [
      "Review suitability for clients considering Real Estate items and property tokens on Terrastra.",
      "Explain how property tokens, wallets and payment in tez work, and what each transaction does.",
      "Support onboarding and ongoing portfolio review for token holders.",
      "Document advice and recommendations with compliance, consistent with RIA obligations.",
      "Help shape client education materials on digital real estate.",
    ],
    required: [
      "Active FINRA Series 65 registration.",
      "5+ years in investment advisory or wealth management.",
      "Strong understanding of suitability and fiduciary standards.",
    ],
    preferred: [
      "CFP or CFA.",
      "Real estate or alternative-asset advisory experience.",
      "Hands-on experience with crypto wallets and digital assets.",
    ],
    values: [
      "The client's interest, every time.",
      "Documentation as thorough as the advice itself.",
      "Explaining new technology without hype.",
    ],
    workingStyle: [
      "Scheduled client reviews with clear records.",
      "Regular case discussions with compliance.",
      "Client education developed together with the content team.",
    ],
    hiring: {
      steps: [
        "Application review, including your registration status.",
        "A conversation about your advisory practice.",
        "Case discussion: a client asking about property tokens on Terrastra.",
        "Leadership interview and offer.",
      ],
      note: "Tell us about your advisory experience and the registrations you currently hold.",
    },
  }),
  role({
    id: "investment-analyst-cre",
    title: "Investment Analyst, CRE",
    departmentId: "investment-advisory",
    team: "Underwriting",
    level: "Analyst",
    postedAt: "2026-11-11",
    projects: "Underwriting for Terrastra Real Estate listings",
    techFocus: "Real Estate tokens, Financial modeling, Market data, Tezos",
    summary:
      "Underwrite the commercial properties behind the Real Estate items on Terrastra, so every listing is backed by clear, honest numbers.",
    about: [
      "Every Real Estate item on Terrastra is backed by a property. Before it is listed, someone needs to understand that property and its numbers in depth.",
      "The Underwriting team does that work, and its analysis appears on the listing pages that buyers read.",
    ],
    overview: "You will build models, write investment summaries and present your findings to the team before each listing.",
    responsibilities: [
      "Underwrite commercial real estate assets considered for tokenization and listing on Terrastra.",
      "Build financial models and write clear investment summaries for listing pages and partners.",
      "Review property data, valuations and market comparables before each drop.",
      "Track the performance of listed assets and update the figures shown to token holders.",
    ],
    required: [
      "1–3 years in commercial real estate underwriting, acquisitions or investment banking.",
      "Strong Excel and financial modeling skills.",
      "Clear writing for non-specialist readers.",
    ],
    preferred: [
      "ARGUS or similar real estate tools.",
      "Experience presenting deals to an investment committee.",
      "Interest in tokenized real estate.",
    ],
    values: [
      "Conservative assumptions, stated openly.",
      "Numbers that a buyer can check.",
      "Asking hard questions about every deal.",
    ],
    workingStyle: [
      "An underwriting review before each listing decision.",
      "Models shared and checked by a peer.",
      "Close work with the CRE research analyst.",
    ],
    hiring: {
      steps: [
        "Application review by the underwriting team.",
        "Intro call about deals you have worked on.",
        "Modeling test on a sample property, followed by a discussion.",
        "Final interview and offer in writing.",
      ],
      note: "A writing sample or model summary, with confidential details removed, is welcome.",
    },
  }),

  // ───────────────────────── Finance & Accounting ─────────────────────────
  role({
    id: "senior-financial-officer",
    title: "Senior Financial Officer",
    departmentId: "finance",
    team: "Finance",
    level: "Executive",
    postedAt: "2026-11-17",
    projects: "Finance across Terrastra and Liquen Arena",
    techFocus: "Treasury (tez and fiat), Payments, Royalties, Reporting, Tezos",
    summary:
      "Lead finance across Terrastra and Liquen Arena: treasury in tez and fiat, marketplace payments, partner payouts and reporting.",
    about: [
      "Our ecosystem earns and moves money in several ways: marketplace sales and fees on Terrastra, creator royalties, partner payouts and tournament activity in Liquen Arena. Much of it settles in tez.",
      "Finance makes sure those flows are planned, controlled and reported accurately.",
    ],
    overview:
      "As our senior finance leader, you will build the function, partner closely with leadership and own the numbers we share with partners.",
    responsibilities: [
      "Own financial planning, budgeting and reporting across Terrastra and Liquen Arena.",
      "Manage treasury in tez and fiat, including conversion, custody and risk policies.",
      "Oversee marketplace payments, royalties, partner payouts and tournament prize flows.",
      "Work with engineering on payment integrations and on-chain reconciliation.",
      "Build the finance team and its controls as the company grows.",
    ],
    required: [
      "10+ years in finance leadership, including CFO or controller-level responsibility.",
      "Experience with digital assets, payments or marketplace businesses.",
      "CPA, CA or equivalent qualification.",
      "Experience presenting financial results to investors and partners.",
    ],
    preferred: [
      "Crypto treasury, custody and token accounting.",
      "Gaming or marketplace revenue models.",
      "Multi-entity and multi-currency reporting.",
    ],
    values: [
      "Controls that are in place before they are needed.",
      "Transparent reporting to partners.",
      "Prudent treasury management for a volatile asset.",
    ],
    workingStyle: [
      "A monthly reporting cycle with leadership.",
      "Close partnership with legal and engineering on payments.",
      "Financial policies written down and easy to find.",
    ],
    hiring: {
      steps: [
        "Confidential review of your application by leadership.",
        "A conversation about finance functions you have built.",
        "Case discussion: a treasury policy for a business that holds tez.",
        "Meetings with the wider leadership team, then an offer.",
      ],
      note: "Please describe the finance teams and reporting you have led.",
    },
  }),
  role({
    id: "fund-accountant",
    title: "Fund Accountant",
    departmentId: "finance",
    team: "Accounting",
    level: "Mid",
    postedAt: "2026-11-09",
    projects: "Terrastra marketplace and Liquen Arena tournament accounting",
    techFocus: "Token accounting, Tezos, Reconciliation, Royalties",
    summary:
      "Keep accurate books for Terrastra and Liquen Arena: marketplace sales, royalties, partner payouts and tez transactions reconciled against the chain.",
    about: [
      "Every sale on Terrastra creates several entries: the sale itself, our fee, the creator royalty and sometimes a partner payout. Liquen Arena adds tournament entries and prizes.",
      "Many of these settle on-chain in tez, so the books must match the chain as well as the bank.",
    ],
    overview: "You will run day-to-day accounting and the monthly close, and work with engineering on the data you need.",
    responsibilities: [
      "Record marketplace sales, fees, royalties and partner payouts from Terrastra.",
      "Reconcile on-chain tez transactions with payment providers and bank records.",
      "Account for tournament entries and prizes in Liquen Arena.",
      "Prepare monthly closes and reports for leadership.",
      "Work with the data team on exports that make reconciliation easier.",
    ],
    required: [
      "3+ years in accounting, ideally fund, marketplace or payments accounting.",
      "Strong reconciliation skills and attention to detail.",
      "Confidence with accounting software and spreadsheets.",
    ],
    preferred: [
      "Crypto or token accounting experience.",
      "A CPA or equivalent qualification, or progress toward one.",
      "Reading transactions in a Tezos block explorer.",
    ],
    values: ["Books that reconcile to the chain.", "Raising questions early.", "Improving processes, not just following them."],
    workingStyle: [
      "A fixed monthly close calendar.",
      "Weekly reconciliation checkpoints.",
      "Close work with the senior financial officer.",
    ],
    hiring: {
      steps: [
        "Application review by the finance team.",
        "Intro call about your accounting experience.",
        "Practical test: reconcile sample marketplace sales against on-chain records.",
        "Final call and written offer.",
      ],
      note: "Let us know which accounting systems you have used.",
    },
  }),

  // ───────────────────────── Legal & Compliance ─────────────────────────
  role({
    id: "securities-compliance-associate",
    title: "Securities Compliance Associate",
    departmentId: "legal-compliance",
    team: "Compliance",
    level: "Mid",
    postedAt: "2026-11-16",
    projects: "Compliance for Terrastra Real Estate listings",
    techFocus: "KYC/AML, Real Estate tokens, NFT marketplace, Tezos",
    summary:
      "Keep property tokens, drops and marketing on Terrastra compliant, and make sure every listing is honest and clear about what a transaction does.",
    about: [
      "Property tokens on Terrastra are financial products, so the listings, drops and marketing around them need careful compliance review.",
      "The Compliance team checks each listing before it goes live and monitors activity after launch.",
    ],
    overview: "You will handle day-to-day compliance work, from KYC checks to marketing review, and escalate to legal when needed.",
    responsibilities: [
      "Review Real Estate listings, drop pages and marketing for Terrastra before they go live.",
      "Run KYC/AML checks for property-token buyers and partners.",
      "Monitor marketplace activity and escalate unusual trading or payments.",
      "Keep compliance records and policies current as both products grow.",
      "Prepare regular compliance reports for leadership.",
    ],
    required: [
      "2–4 years in securities or financial compliance.",
      "Working knowledge of securities regulation and KYC/AML.",
      "Careful, well-documented decision-making.",
    ],
    preferred: [
      "Digital-asset or NFT marketplace compliance experience.",
      "On-chain monitoring tools.",
      "A compliance certification such as CAMS.",
    ],
    values: [
      "Rules applied consistently.",
      "A clear reason recorded for every decision.",
      "Protecting buyers without blocking good products.",
    ],
    workingStyle: [
      "A pre-launch review for every listing and drop.",
      "A weekly sync with the legal team.",
      "A shared case log that anyone on the team can follow.",
    ],
    hiring: {
      steps: [
        "Application review by the compliance team.",
        "Intro call about your compliance background.",
        "Exercise: review a sample Real Estate listing and drop page.",
        "Leadership interview; offer in writing.",
      ],
      note: "Tell us about the regulatory frameworks you have worked under.",
    },
  }),
  role({
    id: "deputy-general-counsel",
    title: "Deputy General Counsel",
    departmentId: "legal-compliance",
    team: "Legal",
    level: "Senior",
    postedAt: "2026-11-07",
    projects: "Legal for Terrastra and Liquen Arena",
    techFocus: "Securities, NFT rights, Royalties, Gaming, Tezos",
    summary:
      "Lead legal work across Terrastra and Liquen Arena: property tokens, NFT rights and royalties, partner drops, payments and tournaments.",
    about: [
      "Our ecosystem combines property tokens, digital art, a marketplace and competitive games. Each raises different legal questions, from securities and intellectual property to consumer protection and gaming rules.",
      "The Legal team handles those questions across both products, often before a feature is built.",
    ],
    overview:
      "You will be a senior lawyer working directly with leadership and engineering, and you will lead specific areas of the legal function.",
    responsibilities: [
      "Structure the legal framework for property tokens and Real Estate items on Terrastra.",
      "Draft and negotiate creator, partner and drop agreements, including NFT rights and royalties.",
      "Advise on tournaments, prizes and ratings in Liquen Arena, and on user terms and privacy.",
      "Work with engineering so that smart contracts match the legal terms they represent.",
      "Explain legal trade-offs clearly to the team and leadership.",
    ],
    required: [
      "8+ years of legal practice, including in-house or law firm work on securities or fintech.",
      "Experience with digital assets, NFTs or blockchain products.",
      "Admission to practice in at least one jurisdiction.",
      "Excellent drafting and negotiation skills.",
    ],
    preferred: [
      "Gaming or consumer marketplace experience.",
      "Intellectual property and licensing for digital art.",
      "Cross-border regulatory experience.",
    ],
    values: [
      "Practical advice that helps the team ship.",
      "Clear written reasoning.",
      "Getting legal involved early.",
    ],
    workingStyle: [
      "Legal review built into product planning.",
      "Close work with the compliance team.",
      "Templates and playbooks that other teams can use.",
    ],
    hiring: {
      steps: [
        "Confidential application review.",
        "A conversation with leadership about your practice.",
        "Case discussion: structuring a partner drop on Terrastra.",
        "Meetings with the leadership team and a written offer.",
      ],
      note: "Please summarize the main matters you have led.",
    },
  }),

  // ───────────────────────── Product & Design ─────────────────────────
  role({
    id: "product-manager-tokenization",
    title: "Product Manager, Tokenization",
    departmentId: "product-design",
    team: "Product",
    level: "Senior",
    postedAt: "2026-11-13",
    projects: "Terrastra roadmap and assets shared across both products",
    techFocus: "NFT marketplace, Tezos, Web3 UX, Drops, Wallets",
    summary:
      "Own the roadmap for Terrastra and how it connects with Liquen Arena: NFT creation, Real Estate tokens, drops, dashboards and one shared wallet identity.",
    about: [
      "Terrastra and Liquen Arena are being built as one ecosystem, with property tokens, art editions and game items in the same wallet.",
      "Product decides how those pieces fit together and what we build next.",
    ],
    overview:
      "You will own the Terrastra roadmap, work with engineering and design every day, and represent users in every decision.",
    responsibilities: [
      "Own the roadmap for marketplace flows: browsing, listings, drops, minting, buying, selling and user dashboards.",
      "Define how property tokens, art editions and game items share the same wallet identity and assets.",
      "Partner with design so every Web3 step stays understandable for first-time crypto users.",
      "Run staged releases with regular demos and fast feedback from users and partners.",
      "Plan drops with long-term partners from idea to launch.",
    ],
    required: [
      "4+ years of product management on consumer or marketplace products.",
      "Comfort working closely with engineers on technical trade-offs.",
      "Strong written specifications and prioritization.",
      "Understanding of NFTs, tokens, wallets and how marketplaces work.",
    ],
    preferred: [
      "Experience shipping NFT, Web3 or gaming products.",
      "Familiarity with Tezos and wallet-based sign-in.",
      "Data-informed product decisions.",
    ],
    values: [
      "Shipping in stages and learning fast.",
      "Simple flows for people new to crypto.",
      "Saying no to features that add confusion.",
    ],
    workingStyle: [
      "Staged development with regular demos and fast feedback.",
      "Written specs reviewed with engineering and design.",
      "Regular calls with collectors, creators and players.",
    ],
    hiring: {
      steps: [
        "Application review by product leadership.",
        "Intro call about products you have shipped.",
        "Product exercise: improve a Terrastra flow, then present your proposal.",
        "Final interviews and a written offer.",
      ],
      note: "Link to products you have managed and tell us what you changed.",
    },
  }),
  role({
    id: "product-designer",
    title: "Product Designer (UX/UI)",
    departmentId: "product-design",
    team: "Design",
    level: "Mid–Senior",
    postedAt: "2026-11-06",
    projects: "Design for Terrastra and Liquen Arena",
    techFocus: "Figma, Mobile-first UI, Web3 UX, Game UI, Design systems",
    summary:
      "Design Terrastra and Liquen Arena for people who are new to crypto: clear wallet flows, honest transaction states and mobile-first game screens.",
    about: [
      "Many people meet crypto for the first time through Terrastra or Liquen Arena. Design decides whether that experience feels safe and clear.",
      "Both products share one design system and are used mostly on phones.",
    ],
    overview: "You will own design for features end to end, from research to hand-off, working closely with front-end engineers.",
    responsibilities: [
      "Design marketplace flows for browsing, listings, drops, minting, buying, selling and dashboards.",
      "Design wallet connection, signing and status feedback (pending, confirmed, failed) that anyone can follow.",
      "Design mobile-first game screens for boards, timers, matchmaking and spectating.",
      "Maintain one design system across both products.",
      "Test designs with real collectors and players, and iterate quickly.",
    ],
    required: [
      "4+ years of product design, with a portfolio of shipped work.",
      "Expert Figma skills and experience with responsive, mobile-first design.",
      "Experience making complex flows feel simple.",
    ],
    preferred: [
      "Designing NFT, Web3 or game interfaces.",
      "Prototyping and motion design.",
      "Working knowledge of front-end code.",
    ],
    values: ["Clarity over decoration.", "Designing for first-time users.", "Testing with real people."],
    workingStyle: [
      "Regular design critiques with product and engineering.",
      "Shared Figma libraries for both products.",
      "Close hand-off and review with front-end engineers.",
    ],
    hiring: {
      steps: [
        "Portfolio review.",
        "Intro call with product and design.",
        "Design exercise: a wallet connection flow for first-time users.",
        "Final interviews and offer.",
      ],
      note: "Please include a portfolio link with case studies.",
    },
  }),

  // ───────────────────────── Operations & Investor Relations ─────────────────────────
  role({
    id: "investor-onboarding-specialist",
    title: "Investor Onboarding Specialist",
    departmentId: "operations",
    team: "Investor Relations",
    level: "Associate",
    postedAt: "2026-11-04",
    projects: "Onboarding for Terrastra buyers and Liquen Arena players",
    techFocus: "Wallets, Tezos, KYC, Onboarding",
    summary:
      "Help new users get started on Terrastra and Liquen Arena: account setup, wallet connection, their first purchase and their first match.",
    about: [
      "Users arrive at Terrastra and Liquen Arena from many places, and many have never used a wallet. The first few minutes decide whether they stay.",
      "Onboarding helps them set up an account, connect a wallet and complete their first purchase or match.",
    ],
    overview: "You will work directly with new users and pass what you learn on to product and design.",
    responsibilities: [
      "Guide new buyers and players through email accounts, wallet-based sign-in and their first transaction.",
      "Handle KYC steps for Real Estate token buyers with the compliance team.",
      "Write simple onboarding guides for wallets, tez and drops.",
      "Share recurring onboarding problems with product and design.",
      "Track onboarding completion with the growth team.",
    ],
    required: [
      "1–3 years in customer onboarding, support or account management.",
      "Clear, patient written communication.",
      "Organized follow-up across many users at once.",
    ],
    preferred: [
      "Hands-on use of Tezos or other crypto wallets.",
      "Support tools such as Zendesk or Intercom.",
      "Experience with KYC processes.",
    ],
    values: ["Patience with every question.", "Turning problems into product feedback.", "Clear, friendly language."],
    workingStyle: [
      "A shared inbox with clear response times.",
      "A weekly feedback summary for the product team.",
      "Coverage arranged across time zones.",
    ],
    hiring: {
      steps: [
        "Application review by the investor relations team.",
        "Intro call about your customer-facing experience.",
        "Exercise: write onboarding replies to sample user questions.",
        "Final call with leadership and your offer.",
      ],
      note: "Tell us about a customer you helped through a difficult setup.",
    },
  }),
  role({
    id: "transfer-agent-operations-associate",
    title: "Transfer Agent Operations Associate",
    departmentId: "operations",
    team: "Operations",
    level: "Associate",
    postedAt: "2026-11-02",
    projects: "Ownership records for Terrastra property tokens",
    techFocus: "Token registries, Tezos, Reconciliation, Real Estate tokens",
    summary:
      "Keep ownership records for the property tokens on Terrastra accurate, so the chain, our database and our partners' records always match.",
    about: [
      "When a property token changes hands on Terrastra, the change is recorded on Tezos. Our own records and our partners' records must reflect it accurately.",
      "Operations keeps those records in sync and handles holder requests.",
    ],
    overview: "You will maintain holder records and work with engineering and compliance on every exception.",
    responsibilities: [
      "Maintain holder records for the property tokens listed on Terrastra.",
      "Reconcile on-chain ownership with the application database and partner records.",
      "Process transfers, corrections and holder requests with engineering and compliance.",
      "Prepare regular holder reports.",
      "Document a procedure for each type of holder request.",
    ],
    required: [
      "1–3 years in transfer agent, fund administration or securities operations.",
      "Strong attention to detail and record keeping.",
      "Comfort with spreadsheets and structured data.",
    ],
    preferred: [
      "Experience with digital securities or token registries.",
      "Reading Tezos transactions in a block explorer.",
      "Knowledge of transfer restrictions on securities.",
    ],
    values: ["Records that are right the first time.", "Every change traceable.", "Calm handling of exceptions."],
    workingStyle: [
      "Daily reconciliation checks.",
      "An exception queue shared with engineering.",
      "Written procedures that the whole team follows.",
    ],
    hiring: {
      steps: [
        "Application review by operations.",
        "Intro call about your operations work.",
        "Exercise: reconcile sample holder records against on-chain data.",
        "Leadership call and offer.",
      ],
      note: "Mention any transfer agent or registry systems you have used.",
    },
  }),

  // ───────────────────────── Marketing & Growth ─────────────────────────
  role({
    id: "growth-marketing-manager",
    title: "Growth Marketing Manager",
    departmentId: "marketing",
    team: "Growth",
    level: "Mid–Senior",
    postedAt: "2026-11-03",
    projects: "Growth for Terrastra drops and Liquen Arena players",
    techFocus: "NFT drops, Gaming, Web3 community, Analytics",
    summary:
      "Grow the community of collectors, creators and players across Terrastra and Liquen Arena, from drops and tournaments to wallet sign-ups.",
    about: [
      "Terrastra grows through drops with long-term partners, while Liquen Arena grows through players who return for tournaments and ratings.",
      "Growth connects those two loops, so that a collector can become a player and a player can become a collector.",
    ],
    overview: "You will own acquisition and activation across both products and work with product on the sign-up funnel.",
    responsibilities: [
      "Plan and run campaigns for drops with long-term partners on Terrastra.",
      "Grow the Liquen Arena player base through tournaments, ratings, quests and referrals.",
      "Own the funnel from first visit to wallet connection and first transaction.",
      "Run experiments and report on acquisition, activation and retention.",
      "Manage the growth budget and channel mix.",
    ],
    required: [
      "4+ years in growth or performance marketing.",
      "Strong analytics and experimentation skills.",
      "Experience across paid, community and referral channels.",
    ],
    preferred: [
      "Marketing NFT, Web3 or gaming products.",
      "Community building on Discord and X.",
      "Lifecycle email and CRM tools.",
    ],
    values: [
      "Growth from real use, not hype.",
      "Experiments with clear success measures.",
      "Respect for the community.",
    ],
    workingStyle: [
      "A weekly growth review.",
      "A shared experiment log.",
      "Close work with the content team.",
    ],
    hiring: {
      steps: [
        "Application review by marketing.",
        "Intro call about campaigns you have led.",
        "Exercise: plan a launch for a new Liquen Arena game.",
        "Final interview and written offer.",
      ],
      note: "Share results from campaigns you owned.",
    },
  }),
  role({
    id: "content-strategist",
    title: "Content Strategist",
    departmentId: "marketing",
    team: "Content",
    level: "Mid",
    postedAt: "2026-10-30",
    projects: "Editorial strategy for Terrastra and Liquen Arena",
    techFocus: "Content, NFT, Gaming, Tezos, Web3",
    summary:
      "Plan content that explains our connected Tezos ecosystem: Terrastra drops, Real Estate and art editions, and Liquen Arena tournaments.",
    about: [
      "Our ecosystem includes property tokens, art editions, a marketplace and games. Each audience needs a different story, but together they should feel like one brand.",
      "Content strategy decides what we publish, where and why.",
    ],
    overview: "You will own the editorial plan and work with product, growth and partners.",
    responsibilities: [
      "Own the content calendar across the blog, newsletter and social channels.",
      "Tell the story of one ecosystem where property tokens, art, a marketplace and games share the same wallet.",
      "Write launch content for drops, partners and new games such as poker, cribbage and checkers.",
      "Work with product to explain Web3 features simply for people who are new to crypto.",
      "Measure which content performs and adjust the plan.",
    ],
    required: [
      "3+ years in content strategy or editorial roles.",
      "Excellent writing and editing.",
      "Experience running a content calendar.",
    ],
    preferred: ["Writing about NFTs, Web3 or games.", "SEO experience.", "Video or social content production."],
    values: ["One clear voice across every channel.", "Accuracy before excitement.", "Content that answers real questions."],
    workingStyle: [
      "A monthly editorial plan agreed with growth and product.",
      "Every piece reviewed by a subject expert before it is published.",
      "A shared calendar with partners for drop announcements.",
    ],
    hiring: {
      steps: [
        "Application and writing sample review.",
        "Intro call about your editorial work.",
        "Exercise: outline a content plan for a Terrastra partner drop.",
        "Meeting with leadership and an offer.",
      ],
      note: "Please share two or three pieces of published work.",
    },
  }),

  // ───────────────────────── Additional openings ─────────────────────────
  role({
    id: "part-time-smart-contract-auditor",
    title: "Smart Contract Auditor",
    departmentId: "engineering",
    team: "Security",
    level: "Senior",
    postedAt: "2026-11-28",
    projects: "Internal audits of Terrastra and Liquen Arena contracts",
    techFocus: "Smart contract security, SmartPy, LIGO, FA2, Tezos",
    summary:
      "Audit the Tezos contracts behind Terrastra and Liquen Arena before they reach mainnet: FA2 tokens, minting, listings, royalties and game items.",
    about: [
      "Contracts on Terrastra and Liquen Arena hold users' assets, and once deployed they are hard to change.",
      "Internal audit is our last check before a contract reaches mainnet.",
    ],
    overview: "You will review every significant contract change independently of the engineers who wrote it.",
    responsibilities: {
      Audits: [
        "Audit FA2, minting, marketplace listing and royalty contracts written in SmartPy or LIGO.",
        "Check edition management, metadata handling and the game item logic shared by both products.",
        "Write clear findings and verify fixes on testnets.",
      ],
      Prevention: [
        "Help engineers keep gas and storage costs low without trading away safety.",
        "Maintain an internal checklist of known issues and patterns.",
      ],
    },
    required: [
      "3+ years auditing or writing production smart contracts.",
      "Strong knowledge of common vulnerability classes and review methods.",
      "Clear written reporting.",
    ],
    preferred: [
      "Auditing SmartPy or LIGO code.",
      "Published audits or security research.",
      "Formal verification tools.",
    ],
    values: [
      "Independent judgment, stated clearly.",
      "Severity ratings that are honest, not inflated.",
      "Teaching as well as finding.",
    ],
    workingStyle: [
      "An audit scheduled for each contract release.",
      "Findings tracked until they are fixed and verified.",
      "Close contact with the protocol engineers.",
    ],
    hiring: {
      steps: [
        "Application review by the security team.",
        "Conversation about audits you have performed.",
        "Audit exercise on a sample FA2 contract, followed by a findings discussion.",
        "Leadership interview and offer letter.",
      ],
      note: "Please link to published audit reports if you have them.",
    },
  }),
  role({
    id: "part-time-qa-engineer",
    title: "QA Engineer, Platform",
    departmentId: "engineering",
    team: "Platform Engineering",
    level: "Mid",
    postedAt: "2026-11-27",
    projects: "Test coverage for Terrastra and Liquen Arena",
    techFocus: "Jest, Playwright, TypeScript, Tezos testnets, WebSockets",
    summary:
      "Make sure Terrastra and Liquen Arena work every time: marketplace flows, wallet transactions and real-time games across browsers and phones.",
    about: [
      "A failed purchase or a frozen game board costs us a user's trust. Both products change every week, across many browsers and phones.",
      "QA makes sure each release works before users see it, on testnet and on real devices.",
    ],
    overview: "You will own the test strategy for both products and build automation that engineers rely on.",
    responsibilities: {
      "Test automation": [
        "Build automated tests for marketplace flows, wallet signing and transaction status.",
        "Keep automated tests running in CI on every preview deployment.",
        "Maintain a device and browser matrix that reflects how our users play and buy.",
      ],
      "Release quality": [
        "Test real-time games, matchmaking and tournaments on mobile browsers.",
        "Run regression checks on testnet before every mainnet release.",
        "Report bugs with clear reproduction steps and follow them to resolution.",
      ],
    },
    required: [
      "3+ years in QA or test automation for web products.",
      "Experience with Jest, Playwright or similar tools.",
      "Solid JavaScript or TypeScript for writing tests.",
      "A methodical approach to exploratory testing.",
    ],
    preferred: [
      "Testing dApps on testnets.",
      "Testing real-time or multiplayer applications.",
      "Load testing tools such as k6.",
    ],
    values: [
      "Finding the bug before the user does.",
      "Tests fast enough that people actually run them.",
      "Quality as a shared responsibility.",
    ],
    workingStyle: [
      "Quality gates agreed with engineers for each release.",
      "Regular bug triage with product.",
      "Testing alongside development, not after it.",
    ],
    hiring: {
      steps: [
        "Application review by platform engineering.",
        "Intro call about how you test web products.",
        "Exercise: write automated tests for a sample wallet checkout flow.",
        "Conversation with leadership, then your offer.",
      ],
      note: "Links to test suites or tooling you have built are useful.",
    },
  }),
  role({
    id: "part-time-capital-markets-analyst",
    title: "Capital Markets Analyst",
    departmentId: "capital-markets",
    team: "Syndication",
    level: "Analyst",
    postedAt: "2026-11-26",
    projects: "Pricing and market data for Terrastra",
    techFocus: "Market data, Pricing, NFT drops, Real Estate tokens, Tezos",
    summary: "Analyze demand, pricing and live market data for drops and Real Estate listings on Terrastra.",
    about: [
      "Terrastra publishes live market data for every listing, and drops are priced in tez. Good pricing decisions need careful analysis of demand and the wider market.",
      "The capital markets team uses that analysis to plan drops and advise partners.",
    ],
    overview: "As the team's analyst, you will build the reports and models that senior colleagues and partners use.",
    responsibilities: [
      "Track sales, prices in tez and live market data across Terrastra listings.",
      "Model demand and pricing for upcoming drops and Real Estate items.",
      "Prepare reports for partners and the capital markets team.",
      "Work with the data team on the market price feeds behind dashboards.",
      "Compare tez and fiat pricing to show how currency moves affect demand.",
    ],
    required: [
      "1–2 years in capital markets, investment banking or data analysis.",
      "Strong Excel or SQL skills.",
      "Clear charts and summaries for readers who are not analysts.",
    ],
    preferred: ["Analyzing NFT or crypto market data.", "Real estate market knowledge.", "Python for analysis."],
    values: [
      "Analysis that leads to a decision.",
      "Showing the uncertainty rather than hiding it.",
      "Checking your own numbers twice.",
    ],
    workingStyle: [
      "A weekly market report for the team.",
      "A pricing review before each drop.",
      "All models kept in one shared place.",
    ],
    hiring: {
      steps: [
        "Application review by capital markets.",
        "Intro call about your analytical work.",
        "Exercise: analyze sample Terrastra sales data and recommend a drop price.",
        "Final interview and offer letter.",
      ],
      note: "Tell us which analysis tools you use most.",
    },
  }),
  role({
    id: "part-time-investor-relations-associate",
    title: "Investor Relations Associate",
    departmentId: "capital-markets",
    team: "Distribution",
    level: "Associate",
    postedAt: "2026-11-25",
    projects: "Holder and partner relations on Terrastra",
    techFocus: "Investor relations, Real Estate tokens, Tezos, Wallets",
    summary:
      "Be the point of contact for property-token holders and long-term partners on Terrastra, with clear updates on assets, drops and transactions.",
    about: [
      "Holders of property tokens on Terrastra expect regular, clear information about their assets, and long-term partners expect the same about their drops.",
      "Investor Relations provides that communication on behalf of the whole company.",
    ],
    overview: "You will be the first point of contact for holders and partners, supported by capital markets and operations.",
    responsibilities: [
      "Answer holder and partner questions about Real Estate items, drops and transactions.",
      "Prepare holder updates and partner reports.",
      "Keep CRM records current for buyers and partners.",
      "Explain clearly and honestly what each transaction does.",
      "Organize holder calls and updates around key events.",
    ],
    required: [
      "1–3 years in investor relations, client services or account management.",
      "Excellent written communication.",
      "Reliable follow-through on commitments to clients.",
    ],
    preferred: [
      "Real estate or digital-asset experience.",
      "Hands-on use of crypto wallets.",
      "CRM tools such as HubSpot.",
    ],
    values: [
      "Holders hear news from us first.",
      "Honest answers, including when the news is not good.",
      "Responsiveness as a habit.",
    ],
    workingStyle: [
      "A regular schedule of holder updates.",
      "Close coordination with operations on transaction questions.",
      "Shared templates reviewed by compliance.",
    ],
    hiring: {
      steps: [
        "Application review by the distribution team.",
        "Intro call about your client-facing work.",
        "Exercise: draft a holder update about a Real Estate item on Terrastra.",
        "Leadership conversation and an offer.",
      ],
      note: "Include an example of client or investor communication you wrote, if you can share one.",
    },
  }),
  role({
    id: "part-time-cre-research-analyst",
    title: "CRE Research Analyst",
    departmentId: "investment-advisory",
    team: "Underwriting",
    level: "Analyst",
    postedAt: "2026-11-24",
    projects: "Market research for Terrastra Real Estate listings",
    techFocus: "Real estate research, Market data, Real Estate tokens, Tezos",
    summary:
      "Research the commercial real estate markets behind Terrastra's Real Estate listings and turn the findings into clear listing data.",
    about: [
      "Buyers of Real Estate items on Terrastra want to understand the market around each property, not just the property itself.",
      "Research provides that context for listings and for the underwriting team.",
    ],
    overview: "You will research markets, write summaries and keep the property data behind listings accurate.",
    responsibilities: [
      "Research markets, comparables and trends for properties listed on Terrastra.",
      "Write the property and market summaries shown on Real Estate listings.",
      "Maintain the property data that feeds live market data and dashboards.",
      "Support the investment team on new listings.",
    ],
    required: [
      "1–2 years in commercial real estate research or analysis.",
      "Strong research and writing skills.",
      "Comfort working with large property datasets.",
    ],
    preferred: [
      "CoStar or similar real estate data tools.",
      "Interest in tokenized real estate and NFT marketplaces.",
      "GIS or mapping tools.",
    ],
    values: ["Sources cited for every claim.", "Context that helps buyers decide.", "Keeping data current."],
    workingStyle: [
      "Research briefs prepared ahead of each listing.",
      "Close collaboration with the investment analyst.",
      "A quarterly refresh of market data.",
    ],
    hiring: {
      steps: [
        "Application review by underwriting.",
        "Intro call about your research experience.",
        "Exercise: write a market summary for a sample property.",
        "Final call and offer in writing.",
      ],
      note: "A research sample, with confidential details removed, helps us understand your work.",
    },
  }),
  role({
    id: "part-time-spv-accountant",
    title: "SPV Accountant",
    departmentId: "finance",
    team: "Accounting",
    level: "Mid",
    postedAt: "2026-11-23",
    projects: "Property entity accounting for Terrastra Real Estate tokens",
    techFocus: "SPV accounting, Real Estate tokens, Tezos, Reconciliation",
    summary:
      "Account for the property entities behind the Real Estate tokens on Terrastra, and keep each entity's books in line with its token holders on Tezos.",
    about: [
      "Each Real Estate token on Terrastra is linked to a property held in its own entity, with its own books, income and expenses.",
      "SPV accounting keeps each entity's records accurate and consistent with the token holders recorded on Tezos.",
    ],
    overview: "You will own the books for a growing number of property entities and work with operations on holder records.",
    responsibilities: [
      "Keep the books for the property entities behind Real Estate tokens on Terrastra.",
      "Record income, expenses and any distributions for each entity.",
      "Reconcile entity records with on-chain token ownership.",
      "Prepare entity financial statements and reporting packages.",
    ],
    required: [
      "2–4 years in fund, SPV or real estate accounting.",
      "Strong reconciliation and reporting skills.",
      "Experience managing several entities at once.",
    ],
    preferred: [
      "Token or crypto accounting experience.",
      "A CPA or equivalent, or progress toward one.",
      "Property management reporting.",
    ],
    values: ["Each entity's books stand on their own.", "Clear audit trails.", "Deadlines met without shortcuts."],
    workingStyle: [
      "An entity-by-entity close schedule.",
      "Holder records checked with operations.",
      "Close work with the fund accountant.",
    ],
    hiring: {
      steps: [
        "Application review by the accounting team.",
        "Intro call about your entity accounting experience.",
        "Exercise: prepare a simple statement for a sample property entity.",
        "A final call with finance leadership, then a written offer.",
      ],
      note: "Let us know how many entities you have accounted for at once.",
    },
  }),
  role({
    id: "part-time-compliance-reviewer",
    title: "Compliance Reviewer",
    departmentId: "legal-compliance",
    team: "Compliance",
    level: "Mid",
    postedAt: "2026-11-22",
    projects: "Terrastra listing reviews and Liquen Arena tournament reviews",
    techFocus: "Compliance review, NFT marketplace, Gaming, Tezos",
    summary: "Review listings, drops, marketing and tournament rules across Terrastra and Liquen Arena before they go live.",
    about: [
      "We publish new listings, drops, campaigns and tournaments every week across Terrastra and Liquen Arena.",
      "Each of them needs a second pair of eyes before it goes live.",
    ],
    overview: "You will review content and rules against our policies and escalate anything uncertain to legal.",
    responsibilities: [
      "Review Real Estate and art listings, drop pages and marketing copy for Terrastra.",
      "Review tournament rules, prizes and promotions for Liquen Arena.",
      "Check that every flow is honest and clear about what a transaction does.",
      "Keep review records and flag issues to the legal team.",
    ],
    required: [
      "2+ years in compliance review or marketing compliance.",
      "Strong attention to detail and clear writing.",
      "Ability to apply policy consistently under time pressure.",
    ],
    preferred: [
      "Digital assets, gaming or fintech experience.",
      "Securities or consumer-protection knowledge.",
      "Experience reviewing promotions and contests.",
    ],
    values: ["Fast reviews that are still careful.", "Clear feedback writers can act on.", "Consistency across both products."],
    workingStyle: [
      "A review queue with agreed turnaround times.",
      "Weekly calibration with the compliance associate.",
      "Escalations to legal handled the same day.",
    ],
    hiring: {
      steps: [
        "Application review by compliance.",
        "Intro call about review work you have done.",
        "Exercise: review a sample tournament announcement and marketing post.",
        "Final conversation and offer.",
      ],
      note: "Tell us which types of content you have reviewed before.",
    },
  }),
  role({
    id: "part-time-ux-researcher",
    title: "UX Researcher",
    departmentId: "product-design",
    team: "Design",
    level: "Mid",
    postedAt: "2026-11-21",
    projects: "User research across Terrastra and Liquen Arena",
    techFocus: "UX research, Web3 UX, Wallets, Game UX",
    summary:
      "Learn how collectors and players really use Terrastra and Liquen Arena, especially people who are new to crypto, and turn it into clear product decisions.",
    about: [
      "Our users range from experienced collectors to people connecting a wallet for the first time to play chess.",
      "Research makes sure we understand both groups before we design for them.",
    ],
    overview: "You will plan and run research across both products and make sure the findings shape what we build.",
    responsibilities: [
      "Run interviews and usability tests on wallet connection, minting, buying and selling.",
      "Study how players use game screens, matchmaking and tournaments on mobile browsers.",
      "Share findings with product, design and engineering, and track what changes.",
      "Build a panel of collectors, creators and players for regular feedback.",
    ],
    required: [
      "3+ years in UX research.",
      "Experience with both qualitative and quantitative methods.",
      "Clear presentation of findings to mixed audiences.",
    ],
    preferred: [
      "Research on Web3, fintech or gaming products.",
      "Unmoderated testing tools.",
      "Survey design and analysis.",
    ],
    values: ["Evidence over opinion.", "Respect for research participants.", "Findings that lead to action."],
    workingStyle: [
      "A research plan agreed with product each quarter.",
      "Findings shared in short, regular readouts.",
      "Close work with the product designer.",
    ],
    hiring: {
      steps: [
        "Application and portfolio review.",
        "Intro call about studies you have run.",
        "Exercise: plan a study on first-time wallet connection.",
        "Final interviews and an offer.",
      ],
      note: "Please include case studies that show how your research changed a product.",
    },
  }),
  role({
    id: "part-time-investor-support-specialist",
    title: "Investor Support Specialist",
    departmentId: "operations",
    team: "Investor Relations",
    level: "Associate",
    postedAt: "2026-11-20",
    projects: "Support for Terrastra and Liquen Arena users",
    techFocus: "Wallets, Tezos, Payments, Game support",
    summary:
      "Help collectors, token holders and players across Terrastra and Liquen Arena with wallets, payments, transactions and accounts.",
    about: [
      "With live products and real assets, users need fast, accurate help when something is unclear or goes wrong.",
      "Support covers wallets, payments, transactions, accounts and games.",
    ],
    overview: "You will answer users directly and work with engineering when an issue needs a fix.",
    responsibilities: [
      "Answer support requests about wallets, payments, transactions and accounts.",
      "Explain transaction status (pending, confirmed, failed) and help users resolve issues.",
      "Help players with matches, tournaments, ratings and quests.",
      "Log recurring issues and share them with product and engineering.",
    ],
    required: [
      "1–3 years in customer support, ideally for fintech or games.",
      "Clear, patient written communication with users.",
      "Calm handling of urgent requests.",
    ],
    preferred: [
      "Personal experience using Tezos or other crypto wallets.",
      "Help desk tools.",
      "Experience supporting online games.",
    ],
    values: ["Accurate answers before fast ones.", "Owning a ticket until it is solved.", "Kindness with frustrated users."],
    workingStyle: [
      "Shifts covered across time zones.",
      "A shared knowledge base kept up to date.",
      "Escalation paths agreed with engineering.",
    ],
    hiring: {
      steps: [
        "Application review by the support team.",
        "Intro call about your support experience.",
        "Exercise: answer sample tickets about a delayed transaction and a disputed match.",
        "Final call and an offer letter.",
      ],
      note: "Tell us about a difficult support case you resolved.",
    },
  }),
  role({
    id: "part-time-content-writer",
    title: "Content Writer, Investor Education",
    departmentId: "marketing",
    team: "Content",
    level: "Mid",
    postedAt: "2026-11-19",
    projects: "Education and help content for Terrastra and Liquen Arena",
    techFocus: "Education content, NFT, Tezos, Wallets, Gaming",
    summary:
      "Write clear guides that teach people how Terrastra and Liquen Arena work: wallets, tez, NFTs, Real Estate tokens, drops and tournaments.",
    about: [
      "Many Terrastra and Liquen Arena users are learning about wallets, tez and NFTs as they go.",
      "Education content gives them answers before they need to ask.",
    ],
    overview: "You will write and maintain guides and help articles, working with product, support and compliance.",
    responsibilities: [
      "Write beginner guides on wallets, tez, NFTs and how the marketplace works.",
      "Explain Real Estate tokens and art editions in plain language.",
      "Write help articles for Liquen Arena games, tournaments, ratings and quests.",
      "Keep guides up to date as features ship.",
    ],
    required: [
      "2+ years writing educational or explainer content.",
      "Ability to explain technical ideas to non-experts.",
      "Careful fact-checking.",
    ],
    preferred: [
      "Writing about crypto, fintech or games.",
      "Help center tools.",
      "Basic image or diagram creation.",
    ],
    values: ["Plain language over jargon.", "Guides that stay accurate.", "Writing for the reader's first day."],
    workingStyle: [
      "Guides planned alongside each product release.",
      "Compliance review for financial topics.",
      "Support tickets used to choose what to write next.",
    ],
    hiring: {
      steps: [
        "Application and writing sample review by the content team.",
        "Intro call about explainers you have written.",
        "Exercise: write a short guide on connecting a wallet to Terrastra.",
        "Leadership call and an offer.",
      ],
      note: "Please share two explainers or guides you have written.",
    },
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
