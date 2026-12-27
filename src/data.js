export const PAGES = [
  ['home', 'Home'],
  ['services', 'Services'],
  ['careers', 'Careers'],
  ['about', 'About'],
]

export const STATS = [
  ['140+', 'Clients Served'],
  ['500+', 'Contracts Shipped'],
  ['60+', 'AI Agents Live'],
  ['24/7', 'Support'],
]

export const CHART_BARS = [45, 70, 55, 90, 75, 100, 65]

export const FEATURES = [
  { icon: 'fa-shield-alt', title: 'Security by default', text: 'Every contract and AI agent is reviewed, tested and audited before it reaches production, with a live bug bounty after launch.' },
  { icon: 'fa-bolt', title: 'Fast, predictable delivery', text: 'Fixed-scope sprints and clear milestones take you from first idea to a live product in weeks, not quarters.' },
  { icon: 'fa-layer-group', title: 'Blockchain and AI under one roof', text: 'One team designs your chain, contracts and AI agents together, so every part fits and nothing gets lost between vendors.' },
  { icon: 'fa-code', title: 'Built to hand over', text: 'Clean code, documentation and training mean your team can run and extend everything we build.' },
]

export const ARCH = [
  {
    icon: 'fa-network-wired',
    title: 'Modular consensus',
    text: 'A pluggable BFT consensus layer with 180+ globally distributed validators and sub-second finality under adversarial conditions.',
  },
  {
    icon: 'fa-user-secret',
    title: 'ZK rollup layer',
    text: 'Validity proofs compress thousands of transactions into a single verifiable batch, cutting fees by up to 95%.',
  },
  {
    icon: 'fa-link',
    title: 'Native interoperability',
    text: 'Trust-minimised bridges and a canonical messaging protocol connect Chainvero to every major EVM and non-EVM chain.',
  },
]

export const ARCH_POINTS = [
  'Execution, settlement and data availability are separate, upgradeable modules.',
  'Every state transition is verified by a succinct zero-knowledge proof.',
  'Formal verification and continuous fuzzing on all core contracts.',
  'Open-source clients in Rust and Go, audited by three independent firms.',
]

export const CUBES = ['L1', 'ZK', 'EVM', 'DA', 'P2P', 'RPC', 'SDK', 'AA', 'IBC']

export const TEAM = [
  {
    name: 'Daniel Brooks',
    role: 'Co-founder & CEO',
    bio: 'Serial founder with two exits in fintech. Sets the vision and still reviews every launch plan.',
    icon: 'fa-user-tie',
  },
  {
    name: 'Marcus Reed',
    role: 'CTO & Co-founder',
    bio: 'Cryptography researcher turned engineer. Sets our technical direction across blockchain and AI.',
    icon: 'fa-user-secret',
  },
  {
    name: 'Elena Petrova',
    role: 'Chief Product Officer',
    bio: 'Built wallets and trading products used by millions. Obsessed with making self-custody feel effortless.',
    icon: 'fa-user-edit',
  },
  {
    name: 'Lukas Brandt',
    role: 'Head of Security',
    bio: 'Led smart contract audits across 120+ protocols. Zero critical incidents across client launches.',
    icon: 'fa-user-shield',
  },
  {
    name: 'Ethan Walker',
    role: 'VP Developer Relations',
    bio: 'Runs our grants programme and hackathons. Ships docs as seriously as code.',
    icon: 'fa-user-graduate',
  },
  {
    name: 'Oliver Hayes',
    role: 'Head of Blockchain Engineering',
    bio: 'Core contributor to two consensus clients. Leads our blockchain delivery teams.',
    icon: 'fa-user-cog',
  },
  {
    name: 'Sofia Lindqvist',
    role: 'Head of AI',
    bio: 'PhD in machine learning and applied cryptography. Leads our AI agents and verifiable-AI work.',
    icon: 'fa-user-check',
  },
  {
    name: 'Nikolai Volkov',
    role: 'Head of Infrastructure & SRE',
    bio: 'Keeps our node fleet and client platforms at five-nines. Has never met an alert he could not tune.',
    icon: 'fa-user-ninja',
  },
  {
    name: 'Adrian Cole',
    role: 'Head of Partnerships',
    bio: 'Connects Chainvero with exchanges, custodians and enterprise clients. Previously led partnerships at a leading fintech.',
    icon: 'fa-user-friends',
  },
  {
    name: 'Jonas Keller',
    role: 'Head of Design',
    bio: 'Leads brand and product design. Believes the best interface is the one you forget you are using.',
    icon: 'fa-user-edit',
  },
  {
    name: 'Matteo Rossi',
    role: 'General Counsel',
    bio: 'Navigates global digital-asset regulation so the team can ship fast and stay compliant.',
    icon: 'fa-user-clock',
  },
  {
    name: 'Viktor Novak',
    role: 'Staff Engineer',
    bio: 'Writes our core libraries and the test tools that try to break them. Prefers pull requests to meetings.',
    icon: 'fa-user-cog',
  },
  {
    name: 'Samuel Price',
    role: 'Head of Client Success',
    bio: 'Looks after 140+ client teams and every support thread. Hosts our monthly open calls.',
    icon: 'fa-user-friends',
  },
]

export const ACHIEVEMENTS = [
  { icon: 'fa-trophy', title: 'Best Blockchain Development Agency', text: 'Recognised for outstanding delivery and client satisfaction across blockchain and AI projects.', meta: ['2026', 'Web3 Builders Awards'] },
  { icon: 'fa-shield-alt', title: 'Triple-audited delivery', text: 'Our contract library and delivery process passed independent audits from three leading firms with zero critical findings.', meta: ['2025', 'Security'] },
  { icon: 'fa-robot', title: '60+ AI agents in production', text: 'Customer, operations and compliance agents running every day for our clients.', meta: ['2026', 'AI'] },
  { icon: 'fa-handshake', title: '140+ clients', text: 'Teams across finance, gaming, logistics and healthcare trust us to build and run their systems.', meta: ['2026', 'Clients'] },
  { icon: 'fa-file-contract', title: '500+ contracts shipped', text: 'Audited smart contracts securing billions in value across client projects.', meta: ['2026', 'Delivery'] },
  { icon: 'fa-certificate', title: 'ISO 27001 certified', text: 'Our information security practices are independently certified.', meta: ['2025', 'Compliance'] },
]

export const JOBS = [
  {
    "title": "Senior Blockchain Engineer (Rust)",
    "place": "Remote · Global",
    "type": "Full-time",
    "team": "Blockchain Engineering",
    "summary": "Build the blockchain systems we deliver to clients: custom chains, rollups and node software, written in Rust and held to a very high bar for correctness.",
    "resp": [
      "Design and implement blockchain features across consensus, p2p networking and state sync",
      "Profile and optimise hot paths to keep client systems fast at peak load",
      "Write property-based tests and fuzzers for critical components",
      "Review designs and code from teammates and external contributors"
    ],
    "req": [
      "5+ years of professional systems programming, 3+ in Rust",
      "Strong grasp of distributed systems and Byzantine fault tolerance",
      "Experience with async Rust (Tokio) and low-level performance tuning",
      "Clear written communication in a remote, async team"
    ],
    "nice": [
      "Contributions to an open-source blockchain client",
      "Familiarity with BFT consensus papers such as HotStuff or Tendermint"
    ]
  },
  {
    "title": "Smart Contract Developer (Solidity)",
    "place": "Remote · Global",
    "type": "Full-time",
    "team": "Smart Contracts",
    "summary": "Build and ship the audited smart contracts our clients rely on, from token and DeFi contracts to enterprise workflows.",
    "resp": [
      "Write gas-efficient, upgradeable Solidity contracts with comprehensive test suites",
      "Design contract architecture with security and composability in mind",
      "Work with auditors to scope, review and remediate findings",
      "Maintain reference implementations and documentation for client developers"
    ],
    "req": [
      "3+ years writing production Solidity contracts",
      "Deep knowledge of the EVM, common vulnerability classes and gas optimisation",
      "Proficiency with Foundry or Hardhat and fuzz or invariant testing",
      "Experience with proxy and upgrade patterns"
    ],
    "nice": [
      "Experience with formal verification tools",
      "A public track record in audit contests or bug bounties"
    ]
  },
  {
    "title": "AI Agent Engineer (LLM)",
    "place": "Remote · Global",
    "type": "Full-time",
    "team": "AI",
    "summary": "Design, build and evaluate the AI agents we deliver to clients, from customer support assistants to on-chain automation.",
    "resp": [
      "Build LLM agents with tool use, retrieval and guardrails",
      "Create evaluation suites that measure accuracy, cost and safety",
      "Connect agents to client systems, APIs and smart contracts",
      "Monitor agents in production and keep improving them"
    ],
    "req": [
      "3+ years of software engineering in Python or TypeScript",
      "Hands-on experience shipping LLM applications (retrieval, tool calling, evaluation)",
      "Good judgement on prompt design, latency and cost trade-offs",
      "Clear written communication in a remote, async team"
    ],
    "nice": [
      "Experience with agent frameworks or model fine-tuning",
      "Familiarity with blockchain data or smart contracts"
    ]
  },
  {
    "title": "Frontend Developer, Client Platforms (React)",
    "place": "Remote · Global",
    "type": "Full-time",
    "team": "Frontend",
    "summary": "Craft the interfaces our clients' customers use to manage assets, data and AI assistants: fast, accessible and easy to trust.",
    "resp": [
      "Build and maintain React and TypeScript applications for wallets, dashboards and AI assistants",
      "Integrate wallets and on-chain data using wagmi, viem or similar libraries",
      "Own performance, accessibility and responsive behaviour across devices",
      "Partner with design to turn prototypes into polished, tested UI"
    ],
    "req": [
      "3+ years building production React applications in TypeScript",
      "Solid understanding of state management, testing and web performance",
      "Experience integrating Web3 wallets and reading on-chain data",
      "An eye for detail and strong UI instincts"
    ],
    "nice": [
      "Experience with account abstraction or passkey onboarding",
      "Contributions to a design system or component library"
    ]
  },
  {
    "title": "Backend Engineer (Node.js / TypeScript)",
    "place": "Remote · Americas",
    "type": "Full-time",
    "team": "Backend",
    "summary": "Build the APIs, indexers and AI services that sit between blockchains, models and the apps we build for clients, serving millions of requests a day.",
    "resp": [
      "Design and operate Node.js and TypeScript services, REST and GraphQL APIs",
      "Build indexers that turn on-chain events into fast, queryable data",
      "Improve reliability with caching, queues, rate limiting and observability",
      "Write clear API documentation and integration tests"
    ],
    "req": [
      "4+ years of backend development with Node.js and TypeScript",
      "Experience with PostgreSQL and a message queue such as Kafka or RabbitMQ",
      "Understanding of API design, security and scaling patterns",
      "Comfort working on call with a shared on-call rotation"
    ],
    "nice": [
      "Experience with The Graph, subgraphs or custom indexers",
      "Familiarity with Kubernetes and cloud infrastructure"
    ]
  },
  {
    "title": "Blockchain Infrastructure Engineer",
    "place": "Remote · EU / US",
    "type": "Full-time",
    "team": "Infrastructure",
    "summary": "Run and scale the node, validator and RPC infrastructure we operate for clients, keeping it fast and always available.",
    "resp": [
      "Deploy and operate validator, full and archive nodes across regions",
      "Build the managed RPC layer, load balancing and failover",
      "Automate provisioning and upgrades with infrastructure as code",
      "Monitor system health and lead incident response"
    ],
    "req": [
      "3+ years running blockchain nodes or comparable distributed systems",
      "Strong Linux, networking and containerisation skills (Docker, Kubernetes)",
      "Experience with Terraform or similar tooling",
      "Good judgement under pressure during incidents"
    ],
    "nice": [
      "Operated validators on a proof-of-stake network",
      "Experience with bare-metal or multi-cloud deployments"
    ]
  },
  {
    "title": "DevOps / Site Reliability Engineer",
    "place": "Remote · Global",
    "type": "Full-time",
    "team": "Infrastructure",
    "summary": "Own the reliability, delivery pipelines and observability for everything we ship, from internal tools to client-facing services.",
    "resp": [
      "Build and maintain CI/CD pipelines for contracts, clients and web apps",
      "Define SLOs and build dashboards, alerting and runbooks",
      "Harden infrastructure and secrets management with the security team",
      "Drive blameless post-mortems and follow up on fixes"
    ],
    "req": [
      "3+ years in DevOps or SRE roles",
      "Experience with Kubernetes, Terraform and a major cloud provider",
      "Proficiency in Python, Go or Bash for automation",
      "Strong monitoring skills with Prometheus, Grafana or similar"
    ],
    "nice": [
      "Experience supporting blockchain infrastructure",
      "Familiarity with chaos engineering and load testing"
    ]
  },
  {
    "title": "Smart Contract Security Engineer",
    "place": "Remote · EU / US",
    "type": "Full-time",
    "team": "Security",
    "summary": "Find vulnerabilities before attackers do. You will review code, build security tooling and shape how Chainvero approaches secure development.",
    "resp": [
      "Perform manual reviews of smart contracts and protocol code",
      "Build fuzzing, static analysis and invariant testing into our CI",
      "Run threat-modelling sessions with engineering teams",
      "Coordinate external audits and our bug bounty programme"
    ],
    "req": [
      "3+ years in smart contract security or auditing",
      "Deep knowledge of EVM internals and known exploit patterns",
      "Experience with Slither, Echidna, Foundry or similar tools",
      "Ability to explain risk clearly to engineers and leadership"
    ],
    "nice": [
      "Top placements in competitive audit contests",
      "Experience responding to a live on-chain incident"
    ]
  },
  {
    "title": "SDK & Developer Tools Engineer",
    "place": "Remote · Global",
    "type": "Full-time",
    "team": "Developer Tools",
    "summary": "Make Chainvero the fastest agency to build with by creating the SDKs, templates and local tooling our teams and clients reach for every day.",
    "resp": [
      "Design and maintain TypeScript and Rust SDKs with great ergonomics",
      "Build a local devnet, CLI and testing utilities",
      "Write examples, templates and documentation alongside the code",
      "Gather feedback from the developer community and prioritise fixes"
    ],
    "req": [
      "3+ years building developer tools, libraries or SDKs",
      "Strong TypeScript skills and ideally some Rust",
      "Empathy for developers and an obsession with clean APIs",
      "Experience with semantic versioning and release automation"
    ],
    "nice": [
      "Maintained a popular open-source library",
      "Experience with code generation or language tooling"
    ]
  },
  {
    "title": "Full-Stack Web3 Developer",
    "place": "Remote · Americas",
    "type": "Contract",
    "team": "Product Engineering",
    "summary": "Join a small product team for a 6-month contract building end-to-end features across smart contracts, APIs and the React front end.",
    "resp": [
      "Ship features end to end: contract, backend and user interface",
      "Integrate on-chain data and wallet flows into customer-facing apps",
      "Write tests and documentation for everything you build",
      "Collaborate daily with product and design in short iterations"
    ],
    "req": [
      "4+ years of full-stack development with React and Node.js",
      "Working knowledge of Solidity and the EVM",
      "Comfort moving quickly in a small team with minimal process",
      "Availability for a 6-month engagement with possible extension"
    ],
    "nice": [
      "Experience with Next.js and PostgreSQL",
      "Prior Web3 product launches"
    ]
  }
]

export const FOOTER_COLS = [
  ['Services', ['Blockchain engineering', 'Smart contracts', 'AI agents', 'Infrastructure']],
  ['Company', ['About', 'Team', 'Culture', 'Clients', 'Achievements', 'Careers']],
  ['Resources', ['Case studies', 'Insights', 'Contact us']],
]

export const SOCIALS = ['fa-twitter', 'fa-discord', 'fa-github', 'fa-telegram']

/* ---------- Culture ---------- */
export const VALUES = [
  {
    icon: 'fa-lock-open',
    title: 'Open by default',
    text: 'We show clients our half-finished work, our mistakes and our post-mortems, not just the highlight reel. Trust is built in the messy middle, not the polished demo.',
  },
  {
    icon: 'fa-shield-alt',
    title: 'Security first',
    text: 'Somewhere behind every contract and agent we build is a person trusting us with money or data they cannot afford to lose. We slow down for that, every time, no exceptions.',
  },
  {
    icon: 'fa-rocket',
    title: 'Ship, then iterate',
    text: 'We would rather ship something small and real on Friday than something perfect that never leaves the slide deck. We learn in production, with guardrails, and we tell you what we learned.',
  },
  {
    icon: 'fa-hands-helping',
    title: 'Own it together',
    text: 'When something breaks at 2am, nobody asks whose team it was. We show up for each other the same way we show up for clients, and we celebrate wins as one team, not as departments.',
  },
  {
    icon: 'fa-graduation-cap',
    title: 'Always learning',
    text: 'The field changes monthly. We fund courses, conferences and dedicated research time.',
  },
  {
    icon: 'fa-globe',
    title: 'Global & inclusive',
    text: 'Builders from 30+ countries. We write things down so every timezone can contribute.',
  },
]

export const PERKS = [
  ['fa-laptop-house', 'Remote-first', 'Work from anywhere with flexible hours and a home-office stipend.'],
  ['fa-heartbeat', 'Health & wellbeing', 'Comprehensive health cover and a monthly wellness allowance.'],
  ['fa-coins', 'Equity', 'Meaningful ownership in the company you help build.'],
  ['fa-plane', 'Team retreats', 'Twice a year we meet in person somewhere new.'],
  ['fa-book-open', 'Learning budget', '$3,000 a year for books, courses and conferences.'],
  ['fa-baby', 'Family leave', '20 weeks of paid parental leave for every parent.'],
]

export const CULTURE_STATS = [
  ['32', 'Countries represented'],
  ['4 days', 'Avg. time to first PR'],
  ['94%', 'Team satisfaction'],
  ['2x', 'Yearly team retreats'],
]

/* ---------- Clients ---------- */
export const CLIENT_STATS = [
  ['140+', 'Clients served'],
  ['$2.4B+', 'Value secured by our contracts'],
  ['98%', 'Client retention'],
  ['24/7', 'Dedicated support'],
]

export const CLIENTS = [
  ['fa-landmark', 'Helio Finance'],
  ['fa-gamepad', 'Orbit Games'],
  ['fa-exchange-alt', 'Lumen Exchange'],
  ['fa-leaf', 'Verdant DAO'],
  ['fa-id-card', 'Sigil Identity'],
  ['fa-store', 'Parcel Market'],
  ['fa-music', 'Echo Studios'],
  ['fa-cloud', 'Stratus Cloud'],
  ['fa-chart-line', 'Vector Capital'],
  ['fa-truck', 'Tessera Logistics'],
  ['fa-heartbeat', 'Pulse Health'],
  ['fa-graduation-cap', 'Atlas Academy'],
]

export const CASE_STUDIES = [
  { client: 'Helio Finance', sector: 'DeFi · Lending', metric: '12x', label: 'faster settlement', text: 'Built their lending markets on a modern chain and cut settlement from minutes to under a second.' },
  { client: 'Orbit Games', sector: 'Gaming · AI', metric: '95%', label: 'lower fees', text: 'Moved in-game asset trading to a low-fee rollup and added an AI game-master agent that keeps players engaged.' },
  { client: 'Sigil Identity', sector: 'Identity · Privacy', metric: '1.2M', label: 'verified users', text: 'Launched privacy-preserving credentials with zero-knowledge proofs and an AI assistant for onboarding.' },
]

export const TESTIMONIALS = [
  { quote: 'Chainvero delivered the security and speed we needed to move real treasury funds on-chain. The team treated our launch like their own.', name: 'Jordan Ellis', role: 'CTO, Helio Finance' },
  { quote: 'They shipped our AI support agent and the contracts behind it in six weeks, without a single security scare.', name: 'Mira Castellanos', role: 'Head of Engineering, Orbit Games' },
  { quote: 'Support responds in minutes, not days. For a company handling millions of identities, that responsiveness is everything.', name: 'Daniel Osei', role: 'Founder, Sigil Identity' },
]

/* ---------- Team photo & life at Chainvero ----------
   Drop real photos into /public/images using the file names below.
   Until a file exists, a styled placeholder is shown automatically. */
export const TEAM_PHOTO = {
  file: '/images/team-photo.jpg',
  pos: '50% 16%',
  alt: 'The Chainvero Labs leadership team gathered around a table',
  caption: 'The Chainvero team · Offsite 2026',
}

export const LIFE = [
  { file: '/images/life-1.jpg', scene: 'retreat', title: 'Team offsite', caption: 'Twice a year the whole crew meets in person', icon: 'fa-mountain', hue: 168, size: 'wide', pos: '50% 20%' },
  { file: '/images/life-2.jpg', scene: 'demo', title: 'Demo day', caption: 'Shipping in public, together', icon: 'fa-microphone', hue: 268, size: 'tall', pos: '54% 40%' },
  { file: '/images/life-3.jpg', scene: 'launch', title: 'Winter retreat', caption: 'Our annual retreat, snow included', icon: 'fa-snowflake', hue: 200, size: '', pos: '50% 30%' },
  { file: '/images/life-4.jpg', scene: 'meetup', title: 'Coffee chats', caption: 'Where the best ideas start', icon: 'fa-coffee', hue: 32, size: '', pos: '50% 35%' },
  { file: '/images/life-5.jpg', scene: 'home', title: 'Summer offsite', caption: 'Sprint planning by the sea', icon: 'fa-umbrella-beach', hue: 150, size: '', pos: '50% 30%' },
  { file: '/images/life-6.jpg', scene: 'giving', title: 'Autumn hack week', caption: 'Harvest-season hackathon, laptops optional', icon: 'fa-leaf', hue: 120, size: '', pos: '50% 28%' },
]

/* ---------- Hero dashboard ---------- */
/* ---------- Home page sections ---------- */
export const HERO_CHIPS = [
  ['fa-shield-alt', 'Audited by 3 firms'],
  ['fa-robot', 'AI agents in production'],
  ['fa-link', 'Blockchain experts'],
  ['fa-headset', '24/7 support'],
]

export const HOW = [
  ['01', 'fa-comments', 'Discover', 'We learn your goals, data and constraints in a short workshop, then agree scope, timeline and budget.'],
  ['02', 'fa-pencil-ruler', 'Design', 'Architecture for your chain, contracts and AI agents, with clear milestones and security reviews planned in.'],
  ['03', 'fa-code', 'Build', 'Two-week sprints with working demos, automated tests and independent audits before launch.'],
  ['04', 'fa-chart-line', 'Run', 'We host, monitor and improve your system after launch, with 24/7 support and regular reviews.'],
]

export const PRODUCTS = [
  ['fa-robot', 'Agent Kit', 'Ready-made AI agent templates for support, operations and reporting.'],
  ['fa-file-contract', 'Contract Library', 'Audited, reusable Solidity and Rust contracts for tokens, payments and access control.'],
  ['fa-cloud', 'Node Cloud', 'Managed RPC, archive and validator nodes with autoscaling and failover.'],
  ['fa-database', 'Data Hub', 'Pipelines that combine on-chain and business data for analytics and AI.'],
  ['fa-clipboard-check', 'Verify', 'Tamper-proof audit trails for AI decisions and business records.'],
  ['fa-graduation-cap', 'Academy', 'Workshops that train your team to run and extend what we build.'],
]

export const USE_CASES = [
  { key: 'finance', label: 'Finance', icon: 'fa-coins', title: 'Payments and markets that settle in a blink',
    text: 'Stablecoin payments, lending and trading platforms with instant settlement, plus AI that flags fraud and risk.',
    points: ['Instant stablecoin settlement', 'Fraud and risk scoring with AI', 'Audited contracts and monitoring'], metric: '0.3s', metricLabel: 'to final settlement' },
  { key: 'supply', label: 'Supply chain', icon: 'fa-truck', title: 'Records every partner can trust',
    text: 'Shared ledgers track goods and documents end to end, while AI reads paperwork and spots delays early.',
    points: ['Tamper-proof shipment history', 'AI document reading', 'Automatic exception alerts'], metric: '-62%', metricLabel: 'reconciliation time' },
  { key: 'support', label: 'Customer service', icon: 'fa-headset', title: 'Agents that answer in seconds',
    text: 'AI agents handle common requests day and night, hand complex cases to your team and learn from every conversation.',
    points: ['Answers grounded in your documents', 'Smooth hand-off to humans', 'Works in chat, email and voice'], metric: '70%', metricLabel: 'requests resolved automatically' },
  { key: 'compliance', label: 'Compliance', icon: 'fa-clipboard-check', title: 'Prove what happened, every time',
    text: 'On-chain audit trails and AI-assisted checks make reporting faster and give regulators a record they can verify.',
    points: ['Immutable audit trails', 'AI-assisted review and reporting', 'Selective data disclosure'], metric: '3x', metricLabel: 'faster reporting' },
  { key: 'data', label: 'Data and analytics', icon: 'fa-chart-pie', title: 'Insight from on-chain and business data',
    text: 'We combine blockchain, finance and operational data into dashboards and assistants your team can question in plain language.',
    points: ['One view of all your data', 'Plain-language questions with sources', 'Private, secure deployment'], metric: '1.2M', metricLabel: 'queries answered monthly' },
]

export const COMPARE_HEAD = ['', 'Chainvero', 'In-house team', 'Freelancers']
export const COMPARE_ROWS = [
  ['Time to start', '2 weeks', '3 to 6 months hiring', 'Varies'],
  ['Blockchain and AI skills', 'Both, in one team', 'Hard to find and hire', 'Usually one'],
  ['Security reviews', 'Built in, independently audited', 'Depends on the team', 'Rarely'],
  ['After-launch support', '24/7 monitoring and support', 'Your team on call', 'Not included'],
  ['Cost model', 'Fixed scope or dedicated team', 'Full salaries and overhead', 'Hourly and unpredictable'],
]

export const ROADMAP = [
  { when: 'Q4 2025', title: 'Blockchain practice at scale', text: '100 client projects delivered and three audits complete.', status: 'done' },
  { when: 'Q2 2026', title: 'AI agent practice', text: 'Agent Kit launched, with 60+ agents now in production.', status: 'done' },
  { when: 'Q4 2026', title: 'Verifiable AI toolkit', text: 'Tamper-proof audit trails for AI decisions.', status: 'active' },
  { when: 'Q1 2027', title: 'Singapore office', text: 'A regional hub for clients across Asia-Pacific.', status: 'next' },
  { when: 'Q3 2027', title: 'Open-source agent framework', text: 'Share our agent templates and testing tools with the community.', status: 'next' },
]

export const NEWS = [
  { tag: 'Release', date: 'Oct 14, 2026', title: 'Agent Kit 2.0: AI agents with built-in audit trails', text: 'Our biggest toolkit update lets every agent log its decisions on-chain.' },
  { tag: 'Client', date: 'Oct 2, 2026', title: 'Helio Finance goes live on a modern chain', text: 'How we cut their settlement time from minutes to under a second.' },
  { tag: 'Security', date: 'Sep 18, 2026', title: 'Third independent audit finds zero critical issues', text: 'Read the full report and how we responded to every finding.' },
]

export const FAQ = [
  ['What is Chainvero Labs?', 'Chainvero Labs is a blockchain and AI agency. We design, build and run secure blockchain platforms and AI agents for businesses, from first prototype to production.'],
  ['What kinds of projects do you take on?', 'Custom blockchain platforms, smart contracts, AI agents and assistants, data pipelines and managed infrastructure. Many projects combine blockchain and AI.'],
  ['How do projects work and what do they cost?', 'We start with a short discovery workshop, then agree a fixed scope or a dedicated team. You see working software every two weeks.'],
  ['How do you keep projects secure?', 'Every contract and agent is reviewed, tested and independently audited before launch. We also monitor systems 24/7 and run a live bug bounty.'],
  ['Do you support us after launch?', 'Yes. We host, monitor and improve your system, with 24/7 support and regular reviews. We can also train your team to take over.'],
  ['How do we get started?', 'Use the contact button to tell us about your project. We reply within one business day and can start within two weeks.'],
]

/* ---------- About page ---------- */
export const ABOUT_FACTS = [
  ['2023', 'Founded'],
  ['32', 'Countries'],
  ['13', 'Leaders'],
  ['140+', 'Clients'],
]

export const ABOUT_PILLARS = [
  ['fa-bullseye', 'Our mission', 'Help businesses run on secure blockchain and practical AI.'],
  ['fa-eye', 'Our vision', 'Automated systems that people can trust, because they can verify them.'],
  ['fa-compass', 'Our approach', 'Ship in public, verify everything, and share credit. Small steps that anyone can audit.'],
]

export const ABOUT_STORY = [
  'Chainvero Labs is a blockchain and AI agency, founded in 2023 by protocol engineers, cryptographers and machine-learning specialists.',
  'We design, build and run blockchain platforms and AI agents for more than 140 teams, from first prototype to production. Our remote-first team works across 32 countries.',
]

/* Placeholder company details: replace with your real address, phone and email. */
export const COMPANY = {
  name: 'Chainvero Labs',
  address: ['Dammstrasse 16', '6300 Zug', 'Switzerland'],
  phone: '+41 79 555 01 29',
  email: 'info@chainverolabs.com',
  hours: 'Mon to Fri, 9:00 to 18:00 (CET)',
}

/* Services (blockchain + AI agency). Used by the Home grid and the Services page. */
export const SERVICE_LIST = [
  {
    art: 'chain', icon: 'fa-project-diagram', title: 'Blockchain engineering',
    text: 'Custom chains, rollups and on-chain products, built end to end.',
    stat: '40+ chains shipped',
    long: 'We design and build the blockchain layer of your product: custom layer-1 and rollup protocols, bridges, wallets and the APIs around them. You get one accountable team from architecture to mainnet launch.',
    points: ['Protocol and rollup design', 'Wallets, bridges and payments', 'Mainnet launch and support'],
  },
  {
    art: 'contracts', icon: 'fa-file-contract', title: 'Smart contracts and security',
    text: 'Audited Solidity and Rust contracts for tokens, DeFi and enterprise.',
    stat: '500+ contracts',
    long: 'Our engineers write, test and verify smart contracts, then put them through independent audits and a live bug bounty. Security is checked at every step, not added at the end.',
    points: ['Solidity and Rust development', 'Formal verification and audits', 'Incident response and monitoring'],
  },
  {
    art: 'infra', icon: 'fa-cloud', title: 'Blockchain infrastructure',
    text: 'Managed RPC, archive and validator nodes with global failover.',
    stat: '99.99% uptime',
    long: 'We run the nodes so you do not have to. Dedicated RPC, archive and validator infrastructure with autoscaling, global failover and round-the-clock monitoring keeps your product online.',
    points: ['Dedicated RPC and archive nodes', 'Validator operations', '24/7 monitoring and alerts'],
  },
  {
    art: 'agents', icon: 'fa-robot', title: 'AI agents and automation',
    text: 'Agents that handle support, operations and reporting around the clock.',
    stat: 'Live in weeks',
    long: 'We build AI agents that take on real work: answering customers, processing requests, checking compliance and writing reports. Each agent is connected to your tools, tested on your data and supervised by your team.',
    points: ['Customer and operations agents', 'Workflow automation', 'Human review where it matters'],
  },
  {
    art: 'rag', icon: 'fa-brain', title: 'LLM and data solutions',
    text: 'Search, assistants and analytics grounded in your own data.',
    stat: 'Answers with sources',
    long: 'We turn your documents, databases and on-chain data into assistants and dashboards people can trust. Retrieval-based design means answers point back to their sources, so your team can check them.',
    points: ['Retrieval-based assistants', 'Analytics and risk scoring', 'Private and secure deployment'],
  },
  {
    art: 'bridge', icon: 'fa-link', title: 'AI and blockchain together',
    text: 'Verifiable AI, on-chain agents and tamper-proof records.',
    stat: 'Our specialty',
    long: 'Where the two meet, we build systems that are both smart and accountable: agents that can pay and sign on-chain, models whose decisions are logged immutably, and data with a verifiable history.',
    points: ['On-chain agents and payments', 'Auditable AI decisions', 'Verifiable data pipelines'],
  },
]

/* URL slug for a service project page: /project/<slug> */
export const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const serviceBySlug = (slug) => SERVICE_LIST.findIndex((s) => slugify(s.title) === slug)
