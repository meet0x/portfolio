import contributionsRaw from "@/data/contributions.json";

export interface ContributionDay {
  date: string;
  level: number;
  count: number;
}

export interface ContributionsSummary {
  totalContributions: number;
  activeDays: number;
  longestStreak: number;
  firstDate: string;
  lastDate: string;
  days: ContributionDay[];
}

export interface WorkEntry {
  period: string;
  monogram: string;
  company: string;
  companyUrl?: string;
  role: string;
  employmentType: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
  link?: { label: string; href: string };
}

export interface ProjectEntry {
  id: string;
  leftLabel: string;
  name: string;
  subtitle?: string;
  summary: string;
  bullets: string[];
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  year: number;
  highlight?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationEntry {
  period: string;
  institution: string;
  degree: string;
  score: string;
  note: string;
}

export interface CertificationEntry {
  year: number;
  name: string;
  issuer: string;
  url?: string;
}

export interface OpenSourceContribution {
  period: string;
  project: string;
  repo: string;
  repoUrl: string;
  homepageUrl?: string;
  role: string;
  summary: string;
  bullets: string[];
  prs: { label: string; href: string }[];
  stack: string[];
}

export const contributions: ContributionsSummary =
  contributionsRaw as ContributionsSummary;

export const portfolio = {
  name: "Meet Shah",
  fullName: "Meet Vidyut Shah",
  handle: "meet0x",
  status: "Building",
  locations: "Pune / Bangalore (HSR) / Remote",
  availability: "Open to Summer SWE, AI & Technical Ops Roles",
  roleLine: "AI Engineer & Full-Stack Software Engineer",
  email: "shahmeet644@gmail.com",
  phone: "+91 8080037798",
  locationFull: "Pune",
  calendlyUrl: "https://calendly.com/meet6338/15-min-meeting",
  avatarPath: "/pfpimage.jpg",

  bio: "AI Engineer and Full-Stack Software Engineer. B.Tech IT at VIT Pune (**9.42 CGPA**). I build LLM verification pipelines, multi-agent systems, mobile apps of every kind, and AI automation for business operations. I won **1st prize out of 450+ entries** at a state-level logistics competition and **2nd place** at the VIT Pune Hackspiration hackathon.",

  links: {
    website: { label: "meet0x.com", href: "https://meet0x.com" },
    github: { label: "/meet0x", href: "https://github.com/meet0x" },
    x: { label: "/Meet0x", href: "https://x.com/Meet0x" },
    linkedin: {
      label: "/meet0x",
      href: "https://www.linkedin.com/in/meet0x",
    },
    leetcode: { label: "leetcode", href: "https://leetcode.com/u/Meet0" },
    buymeacoffee: {
      label: "buymeacoffee",
      href: "https://buymeacoffee.com/shahmeet64k",
    },
  },

  pinnedRepos: [
    { name: "kalpataru", lang: "Python", href: "https://github.com/meet0x/kalpataru" },
    { name: "MeetKitAI", lang: "Python", href: "https://github.com/meet0x/MeetKitAI" },
    { name: "A-DRISHYA", lang: "Python", href: "https://github.com/meet0x/A-DRISHYA" },
    { name: "App-Roadline", lang: "Dart", href: "https://github.com/meet0x/App-Roadline" },
  ],

  about: [
    "I build software with AI agents in a pipeline. Builders write the code, an independent reviewer checks every change, and tests decide what ships.",
    "I think from first principles first. Then I use inversion and ask how the work could fail.",
  ],

  work: [
    {
      period: "Aug 2024 – Apr 2025",
      monogram: "SR",
      company: "SHINDE ROADLINES PRIVATE LIMITED",
      companyUrl:
        "https://tracxn.com/d/legal-entities/india/shinde-roadlines-private-limited/__2lUXPY1xYPdb8NuGgC49g_FTHdenoxRrMN-GDBKBgSw",
      role: "Full Stack Engineer & ML Engineer",
      employmentType: "",
      location: "",
      summary:
        "I built the Integrated Parcel Management System: a driver app, ML models and an analytics system for a goods transport company.",
      bullets: [
        "Won **1st prize among 450+ entries** at Technofest 2K25 (state level) and exhibited at **DIPEX 2025**.",
        "Worked on the ground with drivers to build a Flutter app that **20+ drivers** use for routes and operations.",
        "Brought trip fuel, tolls, wages and profit data into one place, then built **ML models** and the **analytics system** on top of it.",
      ],
      stack: ["Python", "Machine Learning", "Flutter", "Firebase"],
      link: {
        label: "App-Roadline ↗",
        href: "https://github.com/meet0x/App-Roadline",
      },
    },
    {
      period: "Jun – Jul 2024",
      monogram: "TG",
      company: "TechGigs LLP",
      companyUrl: "https://www.linkedin.com/company/techgigs/posts/",
      role: "Mobile Engineer Intern",
      employmentType: "",
      location: "Pune",
      summary:
        "I built the data layer and core modules of a Flutter app in a team.",
      bullets: [
        "Built the **REST API layer** that connects **17+ Flutter screens** to live backend data.",
        "Built the **authentication** and **chat** modules, plus **caching** that cuts repeat database reads.",
      ],
      stack: ["Flutter", "Dart", "Firebase", "Cloud Functions", "REST APIs"],
    },
    {
      period: "Apr 2023 – Mar 2024",
      monogram: "VE",
      company: "Vijayratna Enterprises",
      companyUrl: "https://www.vijayratna.com",
      role: "AI Engineer",
      employmentType: "",
      location: "Pune",
      summary:
        "I built Vijayratna Reset, printer reset software for Epson and Canon, and automated invoicing.",
      bullets: [
        "Built **Vijayratna Reset** for Epson and Canon printers. It became a **second revenue stream**.",
        "Connected printer hardware to the software: it **backs up printer memory** before a reset and **checks device state** after.",
        "Automated **manual invoicing** and **Tally-to-system handoffs** with Python/AI scripts and tracking tools across sales and CRM.",
      ],
      stack: ["JavaScript (Electron)", "Python", "C++", "C#"],
    },
  ] satisfies WorkEntry[],

  projects: [
    {
      id: "zoolibots",
      leftLabel: "AI Platform · 2026",
      name: "Zoolibots",
      subtitle: "Zoolibots ITC Ledger · GST credit reconciliation (Phase 1 plan approved)",
      summary:
        "A planned tool that matches GST input tax credit for CA firms. It is not launched.",
      bullets: [
        "It will match a GSTR-2B file to purchase records and give a reason for each line.",
        "It drafts supplier messages for **CA approval before anything sends**. It never files returns.",
      ],
      stack: [
        "TypeScript",
        "Bun",
        "Hono",
        "MCP SDK",
        "Vercel AI SDK",
        "PostgreSQL",
        "Zod",
      ],
      repoUrl: "https://github.com/meet0x/Zoolibots",
      year: 2026,
      highlight: "ITC Ledger · 66 skills · 22 actions · MCP",
    },
    {
      id: "nitivayu",
      leftLabel: "Governance · 2026",
      name: "Nitivayu — Crowdsourced Societal Challenge Pipeline",
      subtitle: "SIH26043 · Governance & Administration",
      summary:
        "A multi-agent AI pipeline that turns citizen complaints in many languages into research challenges for universities.",
      bullets: [
        "I built **4 durable workflows**: live triage, weekly grouping, monthly re-centering and **7-day deadline rerouting**.",
        "I built worker agents that extract data, sort topics, remove duplicates by meaning and route each case to a university.",
      ],
      stack: ["Temporal", "FastAPI", "PostgreSQL + pgvector", "React + Vite", "sentence-transformers"],
      repoUrl: "https://github.com/meet0x/Nitivayu",
      year: 2026,
      highlight: "Citizen complaint to research challenge",
    },
    {
      id: "integrated-parcel-transportation",
      leftLabel: "Logistics · 2025",
      name: "Integrated Parcel Transportation Management System",
      subtitle: "1st Prize / 450+ entries · exhibited at DIPEX 2025",
      summary:
        "Real-time parcel tracking, fleet data and route planning.",
      bullets: [
        "I built live driver and dispatch apps that sync fleet data.",
        "I brought trip fuel, tolls, wages and profit data together and built ML models on it.",
      ],
      stack: ["Flutter", "Firebase", "Python", "Route Optimization"],
      repoUrl: "https://github.com/meet0x/delivery_app",
      year: 2025,
      highlight: "1st prize out of 450+ entries at MM Polytechnic",
    },
    {
      id: "drishya-data-intelligence",
      leftLabel: "Data · 2026",
      name: "DRISHYA — Data Intelligence System",
      subtitle: "Analytics for Aadhaar-scale data",
      summary:
        "A data dashboard for large Aadhaar transaction datasets, with 8 modules.",
      bullets: [
        "I made the data steps faster and cut module render delays by **25%**.",
        "I added clustering and trend detection to an interactive analyst dashboard.",
      ],
      stack: ["Python", "Pandas", "Scikit-Learn", "Streamlit"],
      repoUrl: "https://github.com/meet0x/A-DRISHYA",
      year: 2026,
      highlight: "25% faster analytics rendering across 8 modules",
    },
    {
      id: "meetkit-ai",
      leftLabel: "Agents · 2026",
      name: "MeetKit AI",
      subtitle: "Agent skill framework",
      summary:
        "A framework that gives skills to 50+ autonomous agents and coordinates them.",
      bullets: [
        "I built async messaging and skill modules so agents run set tasks reliably.",
        "This made multi-agent pipelines faster to run and to change.",
      ],
      stack: ["Python", "Node.js", "TypeScript", "REST APIs", "Agentic AI"],
      repoUrl: "https://github.com/meet0x/MeetKitAI",
      year: 2026,
      highlight: "Coordinates 50+ autonomous agents",
    },
    {
      id: "vendops-agentic-harness",
      leftLabel: "Harness · 2026",
      name: "VendOps Agentic Harness",
      subtitle: "Agent runtime and operator console",
      summary:
        "A runtime for agent runs, with an operator console to inspect them.",
      bullets: [
        "I set tool limits, time limits and state handoffs so agent runs stay repeatable.",
        "I built an operator console that shows step traces and run data.",
      ],
      stack: ["Python", "TypeScript", "Agent Harness", "Telemetry UI"],
      repoUrl: "https://github.com/meet0x/VendOps-Agentic-Harness",
      year: 2026,
    },
    {
      id: "finverify",
      leftLabel: "Verification · 2026",
      name: "FinVerify",
      subtitle: "Proof-carrying financial LLM verification",
      summary:
        "Checks financial LLM outputs by re-running the math against SEC EDGAR filings.",
      bullets: [
        "It re-runs model-made financial ratios against SEC EDGAR data. It does not trust the model's arithmetic.",
        "It signs each checked claim with an **Ed25519** certificate that shows tampering.",
      ],
      stack: ["Python", "Symbolic Execution", "Ed25519", "SEC EDGAR"],
      repoUrl: "https://github.com/meet0x/finverify",
      year: 2026,
      highlight: "Signed proof certificates",
    },
    {
      id: "kalpataru",
      leftLabel: "ML / Agri · 2025",
      name: "Kalpataru — Agricultural AI Platform",
      subtitle: "Crop disease and market forecasting",
      summary:
        "Farm AI that detects leaf disease and forecasts market rates and irrigation needs.",
      bullets: [
        "It checks plant leaf photos for disease.",
        "It forecasts mandi market rates and irrigation timing from crop and weather data.",
      ],
      stack: ["Python", "MobileNetV2", "LSTM", "XGBoost", "Prophet"],
      repoUrl: "https://github.com/meet0x/kalpataru",
      year: 2025,
      highlight: "Leaf disease detection and price forecasts",
    },
    {
      id: "accu-paid",
      leftLabel: "Fintech · 2026",
      name: "Accu-Paid",
      subtitle: "Cited reconciliation agent",
      summary:
        "A payroll and vendor payment checker that needs cited proof before any payout.",
      bullets: [
        "It checks every rupee against cited invoice and ledger lines. A human must approve each payout.",
      ],
      stack: ["Python", "Agentic AI", "Document Reconciliation"],
      repoUrl: "https://github.com/meet0x/Accu-Paid",
      year: 2026,
    },
  ] satisfies ProjectEntry[],

  skills: [
    {
      category: "AI & LLM Systems",
      items: [
        "Large Language Models",
        "RAG Pipelines",
        "Agentic Architectures",
        "MCP SDK & Agent Harnesses",
        "Symbolic Verification (Ed25519)",
        "vLLM & SGLang",
        "Python Toolchain (uv · ruff · ty)",
        "AI Productivity & Automation",
      ],
    },
    {
      category: "Engineering & Cloud",
      items: [
        "Bun · Vite+ / Vite 8",
        "Oxlint · Oxfmt · tsrs / tsgo",
        "TypeScript & ElysiaJS / Hono",
        "Rust (axum / ntex + sqlx)",
        "SolidJS · HTMX · Next.js · Tailwind v4",
        "PostgreSQL · Dragonfly / Valkey",
        "DuckDB · ClickHouse · SQLite WAL",
        "Flutter & Dart · Firebase",
        "Turborepo · Bazelisk · Docker",
      ],
    },
    {
      category: "Data & ML",
      items: [
        "Pandas & NumPy",
        "Scikit-Learn & XGBoost",
        "TensorFlow & MobileNetV2",
        "LSTM & Prophet",
        "Streamlit",
        "Data Intelligence",
      ],
    },
    {
      category: "Operations & Strategy",
      items: [
        "Consulting",
        "Business Operations",
        "Business Development",
        "Strategy",
        "Product",
        "Startups",
        "Engineering Management",
        "Leadership",
        "Finance",
        "Risk",
        "Sales",
        "Marketing",
        "Customer Success",
        "E-Commerce",
      ],
    },
  ] satisfies SkillGroup[],

  operatingDomains: [
    "consulting",
    "engineering",
    "operations",
    "product",
    "strategy",
    "startups",
    "finance",
    "risk",
    "sales",
    "marketing",
    "customer-success",
    "ecommerce",
    "leadership",
  ],

  toolkit: [
    { label: "Software Factory", value: "Claude Code builds. Specs become plans. Subagents build in parallel. An independent reviewer checks each change. Tests decide what ships." },
    { label: "Agent Control", value: "Herdr, swarm orchestration, and Executor MCP as the one tool gateway. Custom skills and hooks. Isolated worktrees. Checks before done." },
    { label: "Thinking Frameworks", value: "First principles. Inversion: how could this fail? Second-order effects. Pre-mortems." },
    { label: "Stack", value: "TypeScript (Bun, Next.js, Hono) · Python (uv, ruff) · Rust · Flutter · Postgres · DuckDB · Cloudflare" },
  ],

  learning:
    "I taught myself from docs, source code, papers, Hugging Face, YouTube and X.",

  education: [
    {
      period: "2025 – Present",
      institution: "Vishwakarma Institute of Technology (VIT), Pune",
      degree: "B.Tech in Information Technology",
      score: "",
      note: "Lateral entry via Diploma; Hackspiration Hackathon 2nd place winner.",
    },
    {
      period: "2022 – 2025",
      institution: "AISSMS Polytechnic, Pune",
      degree: "Diploma in Computer Engineering",
      score: "94.12%",
      note: "Distinction. Core study of Java, C++, OS, DBMS and networking.",
    },
  ] satisfies EducationEntry[],

  certifications: [
    { year: 2026, name: "Fine-tuning LLM", issuer: "Hugging Face" },
    { year: 2026, name: "Getting Started with Deep Learning", issuer: "NVIDIA DLI" },
    {
      year: 2026,
      name: "Introduction to Transformer-Based NLP Applications",
      issuer: "NVIDIA DLI",
    },
    {
      year: 2026,
      name: "Walmart USA — Advanced Software Engineering Job Simulation",
      issuer: "Forage",
    },
    {
      year: 2026,
      name: "Citi — Technology Software Development Job Simulation",
      issuer: "Forage",
    },
    {
      year: 2026,
      name: "Mastercard — Cybersecurity Job Simulation",
      issuer: "Forage",
    },
    {
      year: 2026,
      name: "Tata — Data Visualisation Job Simulation",
      issuer: "Forage",
    },
    {
      year: 2025,
      name: "Google Gemini Certified Student",
      issuer: "Google for Education",
    },
    {
      year: 2024,
      name: "CS50x: Introduction to Computer Science",
      issuer: "Harvard University (edX)",
    },
  ] satisfies CertificationEntry[],

  awards: [
    "**1st Prize Winner** — State Level Project Competition at MM Polytechnic (**450+ entries**, logistics & ML)",
    "**2nd Place Winner** — Hackspiration Hackathon at VIT Pune (Algorand blockchain + AI decision workflows)",
    "**Exhibited** — DIPEX 2025, state-level project exhibition (Integrated Parcel Management System)",
  ],

  openSource: [
    {
      period: "Aug 2026 · v3.8.51",
      project: "OmniRoute",
      repo: "cheaper-inference/OmniRoute",
      repoUrl: "https://github.com/cheaper-inference/OmniRoute",
      homepageUrl: "https://omniroute.online",
      role: "Open-Source Contributor (2 Merged PRs · 2 Diagnostics)",
      summary:
        "I fixed routing and CI bugs in OmniRoute, an open-source AI gateway for 350+ providers and 1,200+ models.",
      bullets: [
        "**PR #11598 (merged):** I fixed model-tier routing. **5/5** tests pass.",
        "**PR #11609 (merged):** I fixed CI checks (**4/4** tests pass). I also diagnosed two cache and retry bugs (#11559, #11611).",
      ],
      prs: [
        {
          label: "PR #11598 ↗",
          href: "https://github.com/cheaper-inference/OmniRoute/pull/11598",
        },
        {
          label: "PR #11609 ↗",
          href: "https://github.com/cheaper-inference/OmniRoute/pull/11609",
        },
        {
          label: "Issues #11559/#11611 ↗",
          href: "https://github.com/cheaper-inference/OmniRoute/issues/11559",
        },
      ],
      stack: [
        "TypeScript",
        "AI Gateway",
        "AutoCombo Routing",
        "Stryker / CI",
        "SQLite Cache TTL",
        "OAuth Resilience",
      ],
    },
  ] satisfies OpenSourceContribution[],

  colophon: {
    motto: "",
  },

  seo: {
    title: "Meet Shah — AI Engineer & Full-Stack Software Engineer",
    description:
      "Meet Shah, AI Engineer and Full-Stack Software Engineer in Pune. I build modules and systems that compound: LLM verification, multi-agent systems and mobile apps.",
    keywords: [
      "Meet Shah",
      "Meet Shah AI",
      "Meet Shah AI Engineer",
      "Meet Vidyut Shah",
      "Meet6338-X",
      "meet0x",
      "meet0x.com",
      "AI Engineer Pune",
      "Software Engineer Pune",
      "AI Automation",
      "Full Stack Engineer ML Engineer",
      "Shinde Roadlines",
      "TechGigs LLP Flutter",
      "Vijayratna Enterprises",
      "VIT Pune B.Tech IT",
      "LLM Verification FinVerify",
      "MeetKitAI",
      "DRISHYA",
      "Business Operations Consulting Strategy",
      "OmniRoute Open Source Contributor",
      "System Design Google Search",
      "Amazon E-Commerce System Design",
      "Instagram Photo Feed Architecture",
      "Temporal Durable Execution",
      "Geospatial Proximity Search",
      "Real-Time Collaboration CRDT OT",
      "Zoolibots MCP AI Platform",
      "Next.js TypeScript Portfolio",
    ],
    twitterHandle: "@Meet0x",
  },
};
