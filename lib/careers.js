// Careers data: departments (sections) and job postings, plus small query helpers.
// Used by the careers hub (components/pages/CareersPage.jsx) and the job detail
// route (app/about/careers/[slug]/page.jsx). Plain data — safe to import on the
// server or in client components.

export const DEPARTMENTS = [
  {
    id: "engineering",
    label: "Engineering & Blockchain",
    blurb:
      "Build the tokenization engine, smart contracts and investor platform that put institutional real estate on compliant digital rails.",
  },
  {
    id: "capital-markets",
    label: "Capital Markets & Distribution",
    blurb:
      "Engage accredited investors and institutional sponsors across primary syndication, capital placement and digital equity structures.",
  },
  {
    id: "investment-advisory",
    label: "Investment Advisory",
    blurb:
      "Provide advisory oversight, portfolio review and underwriting for tokenized commercial real estate offerings.",
  },
  {
    id: "finance",
    label: "Finance & Accounting",
    blurb: "Own institutional financial modeling, fund accounting and reporting across issuing entities and SPV structures.",
  },
  {
    id: "legal-compliance",
    label: "Legal & Compliance",
    blurb: "Keep every offering inside the regulatory perimeter across securities, broker-dealer and RIA obligations.",
  },
  {
    id: "product-design",
    label: "Product & Design",
    blurb: "Shape the investor and sponsor experience from deal discovery through digital subscription and reporting.",
  },
  {
    id: "operations",
    label: "Operations & Investor Relations",
    blurb: "Run onboarding, transfer-agent operations and investor servicing for a growing base of digital securities.",
  },
  {
    id: "marketing",
    label: "Marketing & Growth",
    blurb: "Tell the RedSwan story to sponsors, investors and partners across content, brand and demand generation.",
  },
];

// Shared requirement snippets reused across postings.
const COMMON_ENG = "Comfortable in a small, high-ownership team shipping production software in a regulated environment.";

export const JOBS = [
  // ───────────────────────── Engineering & Blockchain (primary focus) ─────────────────────────
  {
    id: "senior-blockchain-engineer",
    title: "Senior Blockchain Engineer",
    departmentId: "engineering",
    team: "Protocol Engineering",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Full-Time",
    level: "Senior",
    featured: true,
    postedAt: "2026-11-24",
    summary:
      "Lead the design and delivery of RedSwan's tokenization stack, issuing compliant security tokens for commercial real estate across Hedera and Stellar and connecting them to our investor platform.",
    responsibilities: [
      "Architect and build the token issuance, cap-table and transfer-restriction layer for regulated real estate securities.",
      "Design on-chain and off-chain components that keep KYC/AML, accreditation and lock-up rules enforceable at the protocol level.",
      "Integrate custody, transfer-agent and compliance partners through well-tested APIs and webhooks.",
      "Set engineering standards for testing, review, observability and incident response across the blockchain team.",
      "Mentor engineers and translate regulatory requirements into technical designs with legal and compliance.",
    ],
    requirements: [
      "6+ years building production software, with 3+ years in blockchain / distributed-ledger systems.",
      "Deep experience with smart contracts and token standards (ERC-20/1400-style security tokens or equivalents on Hedera/Stellar).",
      "Strong grasp of cryptography, key management and secure transaction signing.",
      "Fluency in a backend language (Node.js/TypeScript, Go or Rust) and modern cloud infrastructure.",
      COMMON_ENG,
    ],
    niceToHave: [
      "Exposure to securities regulations (Reg D, Reg S, Reg A+) or tokenized RWAs.",
      "Experience with Hedera Token Service or Stellar asset issuance.",
    ],
  },
  {
    id: "smart-contract-engineer",
    title: "Smart Contract Engineer",
    departmentId: "engineering",
    team: "Protocol Engineering",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Mid–Senior",
    featured: true,
    postedAt: "2026-11-22",
    summary:
      "Write, audit and maintain the smart contracts that represent fractional ownership of institutional real estate, where a bug is a securities event and not just a bug.",
    responsibilities: [
      "Implement security-token contracts with transfer restrictions, allow-lists and compliance hooks.",
      "Build comprehensive unit, property-based and fork tests; drive toward 100% meaningful coverage.",
      "Coordinate third-party audits and remediate findings before mainnet deployment.",
      "Develop upgrade, pause and recovery mechanisms that satisfy institutional risk requirements.",
    ],
    requirements: [
      "3+ years writing production smart contracts (Solidity, or Rust/Soroban on Stellar).",
      "Track record of secure contract patterns and familiarity with common vulnerability classes.",
      "Experience with testing frameworks (Foundry, Hardhat) and static analysis tooling.",
      COMMON_ENG,
    ],
    niceToHave: ["Prior audit experience or published security research.", "Knowledge of ERC-1400 / ERC-3643 security-token standards."],
  },
  {
    id: "blockchain-protocol-engineer",
    title: "Blockchain Protocol Engineer",
    departmentId: "engineering",
    team: "Protocol Engineering",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Full-Time",
    level: "Mid–Senior",
    postedAt: "2026-11-18",
    summary:
      "Own our integrations with the Hedera and Stellar networks, the ledgers that settle RedSwan's digital real estate securities.",
    responsibilities: [
      "Build and maintain services that submit, monitor and reconcile on-chain transactions.",
      "Design resilient handling for network congestion, reorgs, fees and failed settlements.",
      "Expose clean internal APIs so product teams never touch raw ledger plumbing.",
      "Benchmark and tune throughput, latency and cost across networks.",
    ],
    requirements: [
      "3+ years backend engineering with real exposure to at least one L1/L2 network.",
      "Strong understanding of consensus, finality and transaction lifecycles.",
      "Proficiency with Node.js/TypeScript or Go and message queues.",
      COMMON_ENG,
    ],
    niceToHave: ["Hands-on Hedera or Stellar SDK experience.", "Experience running nodes or indexers."],
  },
  {
    id: "web3-frontend-engineer",
    title: "Web3 Frontend Engineer",
    departmentId: "engineering",
    team: "Platform Engineering",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Mid",
    postedAt: "2026-11-15",
    summary:
      "Build the investor-facing experience in Next.js and React: deal discovery, digital subscription, wallet connection and live cap-table views.",
    responsibilities: [
      "Develop responsive, accessible interfaces for browsing offerings and completing subscriptions.",
      "Integrate wallet connection and on-chain reads for token balances and transaction status.",
      "Partner with design to ship a polished, institutional-grade UI.",
      "Instrument the frontend for performance and conversion.",
    ],
    requirements: [
      "3+ years with React and a modern framework (Next.js preferred).",
      "Solid TypeScript, state management and REST/GraphQL integration.",
      "Experience wiring up wallet or web3 libraries to a frontend.",
      COMMON_ENG,
    ],
    niceToHave: ["Design-system experience.", "Familiarity with security-token or fintech UX."],
  },
  {
    id: "blockchain-security-engineer",
    title: "Blockchain Security Engineer",
    departmentId: "engineering",
    team: "Security",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Senior",
    postedAt: "2026-11-12",
    summary:
      "Own the security posture of a platform that custodies digital securities, from smart-contract review to key management and incident response.",
    responsibilities: [
      "Threat-model the token issuance, custody and transfer flows end to end.",
      "Review smart contracts and backend services for vulnerabilities before release.",
      "Design key-management, signing and access-control practices to institutional standards.",
      "Lead security incident response and coordinate external audits and pen tests.",
    ],
    requirements: [
      "5+ years in security engineering, with blockchain / smart-contract security experience.",
      "Deep knowledge of cryptographic primitives and secure key handling (HSM/MPC).",
      "Familiarity with common smart-contract and web application attack classes.",
      COMMON_ENG,
    ],
    niceToHave: ["Relevant certifications or audit background.", "Experience with SOC 2 / regulated environments."],
  },
  {
    id: "backend-engineer-tokenization",
    title: "Backend Engineer, Tokenization Platform",
    departmentId: "engineering",
    team: "Platform Engineering",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Full-Time",
    level: "Mid",
    postedAt: "2026-11-10",
    summary:
      "Build the APIs and services that connect investors, sponsors, compliance partners and the blockchain into one coherent platform.",
    responsibilities: [
      "Design and ship backend services for offerings, subscriptions, documents and reporting.",
      "Integrate KYC/AML, accreditation, payments and transfer-agent providers.",
      "Model data for cap tables, distributions and investor records with strong integrity guarantees.",
      "Write tests, metrics and runbooks for the services you own.",
    ],
    requirements: [
      "3+ years building backend services in Node.js/TypeScript, Go or Python.",
      "Strong relational data modeling and API design skills.",
      "Experience integrating third-party financial or compliance APIs.",
      COMMON_ENG,
    ],
    niceToHave: ["Fintech or regulated-industry background.", "Exposure to event-driven architectures."],
  },
  {
    id: "devops-infrastructure-engineer",
    title: "DevOps / Infrastructure Engineer",
    departmentId: "engineering",
    team: "Platform Engineering",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Mid–Senior",
    postedAt: "2026-11-08",
    summary:
      "Keep a financial-grade platform reliable, observable and secure. This is the infrastructure institutional investors trust with their capital.",
    responsibilities: [
      "Own CI/CD, infrastructure-as-code and cloud environments across staging and production.",
      "Build observability, alerting and on-call practices that catch issues before investors do.",
      "Harden infrastructure for compliance (SOC 2) and least-privilege access.",
      "Automate deployments for backend services and blockchain integrations.",
    ],
    requirements: [
      "3+ years in DevOps/SRE with a major cloud (AWS preferred) and IaC (Terraform).",
      "Strong Linux, networking and container/orchestration experience.",
      "Scripting fluency and a bias toward automation.",
      COMMON_ENG,
    ],
    niceToHave: ["Experience supporting regulated or financial systems.", "Blockchain node operations."],
  },
  {
    id: "blockchain-data-engineer",
    title: "Blockchain Data Engineer",
    departmentId: "engineering",
    team: "Data",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Mid",
    postedAt: "2026-11-05",
    summary:
      "Turn on-chain and off-chain activity into trustworthy data for cap tables, investor reporting and regulatory filings.",
    responsibilities: [
      "Build pipelines that index on-chain events and reconcile them with platform records.",
      "Model data for distributions, ownership history and compliance reporting.",
      "Ensure data quality, lineage and auditability end to end.",
      "Support analytics and reporting for finance, compliance and leadership.",
    ],
    requirements: [
      "3+ years in data engineering (SQL plus Python or Scala).",
      "Experience with pipeline/orchestration tooling and warehouses.",
      "Comfort reading blockchain data and building indexers.",
      COMMON_ENG,
    ],
    niceToHave: ["Experience with financial reconciliation.", "Familiarity with Hedera/Stellar data."],
  },

  // ───────────────────────── Capital Markets & Distribution ─────────────────────────
  {
    id: "broker-dealer-representative",
    title: "Broker Dealer Representative",
    departmentId: "capital-markets",
    team: "Distribution",
    location: "Houston, TX",
    workplace: "On-site",
    type: "Full-Time",
    level: "Mid–Senior",
    postedAt: "2026-11-20",
    summary:
      "Engage accredited investors and institutional sponsors across primary syndication, capital placement and digital equity structures.",
    responsibilities: [
      "Develop and manage relationships with accredited and institutional investors.",
      "Present tokenized real estate offerings and guide investors through the subscription process.",
      "Partner with sponsors on capital-raise strategy and placement.",
      "Maintain accurate records consistent with FINRA obligations.",
    ],
    requirements: [
      "Active FINRA Series 7 (or equivalent) registration.",
      "3+ years in capital markets, private placements or investment sales.",
      "Strong communication and relationship-management skills.",
      "Clean regulatory record.",
    ],
    niceToHave: ["Commercial real estate or digital-asset distribution experience.", "Series 63/65/66."],
  },
  {
    id: "capital-markets-associate",
    title: "Capital Markets Associate",
    departmentId: "capital-markets",
    team: "Syndication",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Full-Time",
    level: "Associate",
    postedAt: "2026-11-14",
    summary:
      "Support primary syndication and capital placement, from offering preparation through investor onboarding and close.",
    responsibilities: [
      "Prepare offering materials, data rooms and investor communications.",
      "Coordinate the subscription and closing process across investors and partners.",
      "Track pipeline, allocations and reporting for active raises.",
      "Support senior representatives on investor relationships.",
    ],
    requirements: [
      "1–3 years in capital markets, IB, private equity or CRE.",
      "Strong financial literacy and attention to detail.",
      "Excellent written and verbal communication.",
    ],
    niceToHave: ["FINRA registration (or willingness to obtain).", "Digital-asset familiarity."],
  },

  // ───────────────────────── Investment Advisory ─────────────────────────
  {
    id: "ria-representative",
    title: "RIA Representative",
    departmentId: "investment-advisory",
    team: "Advisory",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Senior",
    postedAt: "2026-11-19",
    summary:
      "Provide investment advisory oversight, client portfolio review and onboarding support for tokenized commercial real estate offerings.",
    responsibilities: [
      "Deliver advisory oversight and suitability review for prospective investors.",
      "Support onboarding and ongoing portfolio review.",
      "Partner with compliance to document advice and recommendations.",
      "Act in a fiduciary capacity consistent with RIA obligations.",
    ],
    requirements: [
      "Active FINRA Series 65 registration.",
      "Experience in investment advisory or wealth management.",
      "Strong understanding of suitability and fiduciary standards.",
    ],
    niceToHave: ["CRE or alternative-asset advisory experience.", "CFP / CFA."],
  },
  {
    id: "investment-analyst-cre",
    title: "Investment Analyst, CRE",
    departmentId: "investment-advisory",
    team: "Underwriting",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Full-Time",
    level: "Analyst",
    postedAt: "2026-11-11",
    summary:
      "Underwrite and diligence commercial real estate offerings before they reach the platform.",
    responsibilities: [
      "Build and review financial models for prospective offerings.",
      "Conduct market, sponsor and asset-level due diligence.",
      "Prepare investment memos and risk summaries.",
      "Support ongoing monitoring of live offerings.",
    ],
    requirements: [
      "1–3 years in CRE underwriting, acquisitions or REIT analysis.",
      "Strong Excel/financial modeling skills.",
      "Rigorous, detail-oriented analytical approach.",
    ],
    niceToHave: ["Argus experience.", "Interest in tokenized real assets."],
  },

  // ───────────────────────── Finance & Accounting ─────────────────────────
  {
    id: "senior-financial-officer",
    title: "Senior Financial Officer",
    departmentId: "finance",
    team: "Finance",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Executive",
    postedAt: "2026-11-17",
    summary:
      "Lead institutional financial modeling, accounting workflows and reporting across platform issuing entities and SPV structures.",
    responsibilities: [
      "Own financial reporting across issuing entities and SPVs.",
      "Lead modeling, budgeting and treasury oversight.",
      "Coordinate audits and tax across the platform's entities.",
      "Partner with leadership on capital and financial strategy.",
    ],
    requirements: [
      "Senior-level commercial real estate financial experience.",
      "Deep knowledge of fund/SPV accounting and reporting.",
      "CPA or equivalent qualification.",
    ],
    niceToHave: ["Experience with tokenized or fund structures.", "Prior CFO/controller role."],
  },
  {
    id: "fund-accountant",
    title: "Fund Accountant",
    departmentId: "finance",
    team: "Accounting",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Full-Time",
    level: "Mid",
    postedAt: "2026-11-09",
    summary: "Maintain the books for issuing entities and investor distributions with institutional accuracy.",
    responsibilities: [
      "Maintain general ledgers for SPVs and issuing entities.",
      "Process investor distributions and reconcile cap-table records.",
      "Support month-end close and audit preparation.",
      "Partner with the data team on automated reconciliations.",
    ],
    requirements: [
      "2+ years in fund or real estate accounting.",
      "Strong GAAP knowledge and reconciliation skills.",
      "Comfort with accounting systems and spreadsheets.",
    ],
    niceToHave: ["CPA track.", "Exposure to digital assets."],
  },

  // ───────────────────────── Legal & Compliance ─────────────────────────
  {
    id: "securities-compliance-associate",
    title: "Securities Compliance Associate",
    departmentId: "legal-compliance",
    team: "Compliance",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Full-Time",
    level: "Mid",
    postedAt: "2026-11-16",
    summary:
      "Keep every offering inside the regulatory perimeter across broker-dealer, RIA and securities obligations.",
    responsibilities: [
      "Support Reg D / Reg S / Reg A+ offering compliance workflows.",
      "Review marketing and investor communications for regulatory adherence.",
      "Maintain books, records and filings across the broker-dealer and RIA.",
      "Partner with engineering to encode compliance rules into the platform.",
    ],
    requirements: [
      "2+ years in securities compliance at a broker-dealer or RIA.",
      "Working knowledge of FINRA/SEC rules for private placements.",
      "Meticulous documentation and process discipline.",
    ],
    niceToHave: ["Digital-asset or tokenized-securities experience.", "Series 7/24."],
  },
  {
    id: "deputy-general-counsel",
    title: "Deputy General Counsel",
    departmentId: "legal-compliance",
    team: "Legal",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Senior",
    postedAt: "2026-11-07",
    summary: "Advise the business on securities, corporate and digital-asset matters across a regulated platform.",
    responsibilities: [
      "Advise on offering structures, disclosures and investor documents.",
      "Manage outside counsel and regulatory correspondence.",
      "Support corporate, contract and IP matters.",
      "Partner with compliance on policies and controls.",
    ],
    requirements: [
      "JD and active bar admission.",
      "5+ years in securities or corporate law, ideally in-house or at a top firm.",
      "Understanding of private placements and fund formation.",
    ],
    niceToHave: ["Digital-asset / blockchain regulatory experience.", "CRE transactional background."],
  },

  // ───────────────────────── Product & Design ─────────────────────────
  {
    id: "product-manager-tokenization",
    title: "Product Manager, Tokenization",
    departmentId: "product-design",
    team: "Product",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Senior",
    postedAt: "2026-11-13",
    summary:
      "Own the roadmap for how investors and sponsors experience tokenized real estate, from deal discovery to digital subscription and reporting.",
    responsibilities: [
      "Define and prioritize the product roadmap with engineering, compliance and capital markets.",
      "Translate regulatory and investor needs into clear specs.",
      "Run discovery with investors and sponsors and validate solutions.",
      "Measure outcomes and iterate on conversion and retention.",
    ],
    requirements: [
      "4+ years in product management, ideally fintech or regulated software.",
      "Strong analytical and communication skills.",
      "Ability to navigate ambiguity and regulatory constraints.",
    ],
    niceToHave: ["Digital-asset or CRE product experience.", "Technical background."],
  },
  {
    id: "product-designer",
    title: "Product Designer (UX/UI)",
    departmentId: "product-design",
    team: "Design",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Mid–Senior",
    postedAt: "2026-11-06",
    summary: "Design an institutional-grade experience that makes a complex financial product feel clear and trustworthy.",
    responsibilities: [
      "Design end-to-end flows for investors and sponsors.",
      "Build and maintain a cohesive design system.",
      "Prototype, test and refine with real users.",
      "Partner closely with frontend engineering on implementation.",
    ],
    requirements: [
      "4+ years in product design with a strong portfolio.",
      "Fluency in Figma and design-system practice.",
      "Experience designing data-dense, trustworthy interfaces.",
    ],
    niceToHave: ["Fintech or investment-platform design.", "Light frontend skills."],
  },

  // ───────────────────────── Operations & Investor Relations ─────────────────────────
  {
    id: "investor-onboarding-specialist",
    title: "Investor Onboarding Specialist",
    departmentId: "operations",
    team: "Investor Relations",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Full-Time",
    level: "Associate",
    postedAt: "2026-11-04",
    summary: "Guide accredited investors through KYC/AML, accreditation and digital subscription with a white-glove experience.",
    responsibilities: [
      "Own the investor onboarding journey end to end.",
      "Verify KYC/AML and accreditation in partnership with compliance.",
      "Resolve investor questions during subscription.",
      "Feed friction back to product and engineering.",
    ],
    requirements: [
      "1–3 years in onboarding, operations or client service at a financial firm.",
      "Exceptional attention to detail and empathy.",
      "Comfort with compliance-driven processes.",
    ],
    niceToHave: ["Experience with KYC/AML tooling.", "Digital-asset familiarity."],
  },
  {
    id: "transfer-agent-operations-associate",
    title: "Transfer Agent Operations Associate",
    departmentId: "operations",
    team: "Operations",
    location: "Houston, TX",
    workplace: "On-site",
    type: "Full-Time",
    level: "Associate",
    postedAt: "2026-11-02",
    summary: "Maintain accurate ownership records and process transfers for digital securities.",
    responsibilities: [
      "Maintain cap-table and ownership records across offerings.",
      "Process transfers, distributions and corporate actions.",
      "Reconcile on-chain and off-chain records with the data team.",
      "Support investor and regulatory reporting.",
    ],
    requirements: [
      "1–3 years in transfer-agent, fund or securities operations.",
      "Strong reconciliation and record-keeping discipline.",
      "Comfort with operational systems and spreadsheets.",
    ],
    niceToHave: ["Digital-securities experience.", "Knowledge of transfer-agent regulation."],
  },

  // ───────────────────────── Marketing & Growth ─────────────────────────
  {
    id: "growth-marketing-manager",
    title: "Growth Marketing Manager",
    departmentId: "marketing",
    team: "Growth",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Mid–Senior",
    postedAt: "2026-11-03",
    summary: "Build demand among accredited investors and sponsors through compliant, measurable marketing.",
    responsibilities: [
      "Own acquisition across channels, within regulatory guardrails.",
      "Run campaigns, landing pages and lifecycle programs.",
      "Partner with compliance to keep messaging compliant.",
      "Measure and optimize funnel performance.",
    ],
    requirements: [
      "4+ years in growth or performance marketing, ideally fintech.",
      "Strong analytical and channel-management skills.",
      "Experience marketing within regulatory constraints.",
    ],
    niceToHave: ["Investment-platform or CRE marketing.", "Marketing-automation expertise."],
  },
  {
    id: "content-strategist",
    title: "Content Strategist",
    departmentId: "marketing",
    team: "Content",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Full-Time",
    level: "Mid",
    postedAt: "2026-10-30",
    summary: "Explain tokenized real estate clearly and credibly to sophisticated investors and sponsors.",
    responsibilities: [
      "Own the content calendar across articles, guides and investor education.",
      "Translate complex securities and blockchain topics into clear writing.",
      "Partner with compliance on review and approval.",
      "Measure content impact on awareness and conversion.",
    ],
    requirements: [
      "3+ years in content or editorial, ideally finance or fintech.",
      "Excellent writing and editing.",
      "Ability to simplify complex, regulated subjects.",
    ],
    niceToHave: ["CRE or digital-asset knowledge.", "SEO experience."],
  },

  // ───────────────────────── Part-Time roles ─────────────────────────
  {
    id: "part-time-smart-contract-auditor",
    title: "Smart Contract Auditor (Part-Time)",
    departmentId: "engineering",
    team: "Security",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Senior",
    postedAt: "2026-11-28",
    summary:
      "Provide part-time security review of RedSwan's security-token contracts and related protocol changes before production deployment.",
    responsibilities: [
      "Review smart-contract changes for transfer restrictions, allow-lists and compliance hooks.",
      "Document findings and severity with clear remediation guidance for the protocol team.",
      "Support pre-audit readiness and coordinate with external audit firms as needed.",
      "Advise on secure upgrade, pause and recovery patterns for regulated digital securities.",
    ],
    requirements: [
      "4+ years in smart-contract development or security auditing.",
      "Deep familiarity with common Solidity vulnerability classes and secure patterns.",
      "Ability to deliver clear written findings on a flexible part-time schedule.",
      COMMON_ENG,
    ],
    niceToHave: ["Prior published audits or security research.", "Experience with ERC-1400 / ERC-3643."],
  },
  {
    id: "part-time-qa-engineer",
    title: "QA Engineer, Platform (Part-Time)",
    departmentId: "engineering",
    team: "Platform Engineering",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Mid",
    postedAt: "2026-11-27",
    summary:
      "Own part-time regression and release testing for investor onboarding, subscription and reporting flows on the tokenization platform.",
    responsibilities: [
      "Design and execute test plans for investor and sponsor product releases.",
      "Build and maintain automated checks for critical subscription and reporting paths.",
      "Log defects with clear reproduction steps and severity.",
      "Partner with engineering on release readiness for production cutovers.",
    ],
    requirements: [
      "2+ years in QA for web applications, ideally fintech or regulated software.",
      "Experience with manual and automated testing practices.",
      "Strong written communication and attention to detail.",
      COMMON_ENG,
    ],
    niceToHave: ["Playwright or Cypress experience.", "Familiarity with KYC/AML or brokerage workflows."],
  },
  {
    id: "part-time-capital-markets-analyst",
    title: "Capital Markets Analyst (Part-Time)",
    departmentId: "capital-markets",
    team: "Syndication",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Part-Time",
    level: "Analyst",
    postedAt: "2026-11-26",
    summary:
      "Support primary syndication on a part-time basis: offering materials, investor pipeline tracking and close coordination.",
    responsibilities: [
      "Assist with offering materials, data rooms and investor communications.",
      "Track pipeline, allocations and status for active capital raises.",
      "Coordinate subscription logistics with investors and internal partners.",
      "Support senior representatives during roadshows and closes.",
    ],
    requirements: [
      "1–3 years in capital markets, investment banking, private equity or CRE.",
      "Strong financial literacy and organizational skills.",
      "Availability for a consistent part-time schedule during active raises.",
    ],
    niceToHave: ["FINRA registration (or willingness to obtain).", "Digital-asset familiarity."],
  },
  {
    id: "part-time-investor-relations-associate",
    title: "Investor Relations Associate (Part-Time)",
    departmentId: "capital-markets",
    team: "Distribution",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Associate",
    postedAt: "2026-11-25",
    summary:
      "Provide part-time support for accredited-investor outreach, follow-ups and relationship hygiene across active offerings.",
    responsibilities: [
      "Maintain CRM records and follow-up cadences for prospective investors.",
      "Coordinate introductory calls and materials distribution with the distribution team.",
      "Prepare concise status updates on pipeline and investor engagement.",
      "Support compliant outbound communications under FINRA/marketing review.",
    ],
    requirements: [
      "1–3 years in investor relations, sales support or client service in financial services.",
      "Excellent written and verbal communication.",
      "Comfort working within compliance-reviewed messaging.",
    ],
    niceToHave: ["CRM experience (Salesforce or similar).", "CRE or alternatives background."],
  },
  {
    id: "part-time-cre-research-analyst",
    title: "CRE Research Analyst (Part-Time)",
    departmentId: "investment-advisory",
    team: "Underwriting",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Analyst",
    postedAt: "2026-11-24",
    summary:
      "Deliver part-time market and asset research that informs underwriting for tokenized commercial real estate offerings.",
    responsibilities: [
      "Compile market comps, rent trends and absorption data for target markets.",
      "Support sponsor and asset-level diligence packages.",
      "Draft research briefs for investment memos and risk summaries.",
      "Maintain reusable research templates and data sources.",
    ],
    requirements: [
      "1–3 years in CRE research, brokerage research or acquisitions support.",
      "Strong Excel skills and comfort with market data providers.",
      "Clear, concise writing for investment audiences.",
    ],
    niceToHave: ["Argus familiarity.", "Interest in tokenized real assets."],
  },
  {
    id: "part-time-spv-accountant",
    title: "SPV Accountant (Part-Time)",
    departmentId: "finance",
    team: "Accounting",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Part-Time",
    level: "Mid",
    postedAt: "2026-11-23",
    summary:
      "Maintain part-time accounting support for issuing entities and SPVs, including reconciliations and close preparation.",
    responsibilities: [
      "Assist with general-ledger maintenance for selected SPVs and issuing entities.",
      "Reconcile investor distributions against cap-table records.",
      "Support month-end close checklists and audit workpapers.",
      "Flag discrepancies and partner with operations on resolution.",
    ],
    requirements: [
      "2+ years in fund, real estate or multi-entity accounting.",
      "Solid GAAP knowledge and reconciliation discipline.",
      "Ability to work independently on a part-time close calendar.",
    ],
    niceToHave: ["CPA track.", "Exposure to digital assets or transfer-agent records."],
  },
  {
    id: "part-time-compliance-reviewer",
    title: "Compliance Reviewer (Part-Time)",
    departmentId: "legal-compliance",
    team: "Compliance",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Mid",
    postedAt: "2026-11-22",
    summary:
      "Review marketing and investor communications on a part-time basis to keep offerings inside broker-dealer and RIA guardrails.",
    responsibilities: [
      "Review marketing copy, decks and emails for regulatory adherence.",
      "Track review status and maintain books-and-records evidence.",
      "Flag risk language and propose compliant alternatives.",
      "Partner with marketing and capital markets on turnaround SLAs.",
    ],
    requirements: [
      "2+ years in securities compliance at a broker-dealer, RIA or issuer.",
      "Working knowledge of FINRA/SEC rules for private placements and advertising.",
      "Meticulous documentation habits and reliable part-time availability.",
    ],
    niceToHave: ["Digital-asset or tokenized-securities experience.", "Series 7/24."],
  },
  {
    id: "part-time-ux-researcher",
    title: "UX Researcher (Part-Time)",
    departmentId: "product-design",
    team: "Design",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Mid",
    postedAt: "2026-11-21",
    summary:
      "Run part-time research with investors and sponsors to improve discovery, subscription and reporting experiences.",
    responsibilities: [
      "Plan and conduct interviews, usability tests and surveys with target users.",
      "Synthesize findings into actionable insights for product and design.",
      "Maintain a lightweight research repository and insight library.",
      "Partner with compliance when research involves regulated messaging or disclosures.",
    ],
    requirements: [
      "3+ years in UX research, preferably fintech or complex B2B products.",
      "Strong facilitation, synthesis and storytelling skills.",
      "Comfort scheduling and delivering research on a part-time cadence.",
    ],
    niceToHave: ["Investment-platform or CRE experience.", "Quantitative research methods."],
  },
  {
    id: "part-time-investor-support-specialist",
    title: "Investor Support Specialist (Part-Time)",
    departmentId: "operations",
    team: "Investor Relations",
    location: "Houston, TX",
    workplace: "Hybrid",
    type: "Part-Time",
    level: "Associate",
    postedAt: "2026-11-20",
    summary:
      "Provide part-time white-glove support for accredited investors during KYC, accreditation and digital subscription.",
    responsibilities: [
      "Answer investor questions during onboarding and subscription.",
      "Coordinate document collection and status updates with compliance.",
      "Escalate friction points to product and operations.",
      "Maintain accurate notes and follow-ups in operational systems.",
    ],
    requirements: [
      "1–3 years in client service, operations or onboarding at a financial firm.",
      "Exceptional empathy, clarity and attention to detail.",
      "Comfort with compliance-driven processes on a part-time schedule.",
    ],
    niceToHave: ["Experience with KYC/AML tooling.", "Digital-asset familiarity."],
  },
  {
    id: "part-time-content-writer",
    title: "Content Writer, Investor Education (Part-Time)",
    departmentId: "marketing",
    team: "Content",
    location: "Remote (US)",
    workplace: "Remote",
    type: "Part-Time",
    level: "Mid",
    postedAt: "2026-11-19",
    summary:
      "Write part-time educational content that explains tokenized commercial real estate clearly to sophisticated investors and sponsors.",
    responsibilities: [
      "Draft articles, guides and explainers for the investor education program.",
      "Translate securities and blockchain topics into clear, credible prose.",
      "Incorporate compliance feedback and maintain an approved content backlog.",
      "Support SEO structure and editorial consistency across pieces.",
    ],
    requirements: [
      "3+ years in content or editorial, ideally finance or fintech.",
      "Excellent writing and editing with a professional tone.",
      "Ability to deliver reliably on a part-time editorial calendar.",
    ],
    niceToHave: ["CRE or digital-asset knowledge.", "SEO experience."],
  },
];

export const BENEFITS = [
  {
    title: "Equity & upside",
    body: "Meaningful ownership in a company rebuilding a trillion-dollar asset class on digital rails.",
  },
  {
    title: "Remote-friendly",
    body: "Work remotely across the US or from our Houston office. Most roles are remote or hybrid by design.",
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
    a: "Most engineering, advisory and corporate roles are remote within the US or hybrid. A few client-facing and operations roles are based in our Houston, TX office. Each posting lists its workplace.",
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
    departments: DEPARTMENTS.length,
    locations: locations.size,
  };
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
      job.location,
      job.workplace,
      job.type,
      job.level,
      job.summary,
      departmentLabel(job.departmentId),
      ...(job.responsibilities || []),
      ...(job.requirements || []),
      ...(job.niceToHave || []),
    ]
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
