import { contributions, portfolio } from "@/data/portfolio";
import { renderPortfolioMarkdown } from "@/lib/markdown";

export type VisitorRole = "recruiter" | "engineer" | "founder" | null;

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export function detectVisitorRole(
  text: string,
  explicit?: VisitorRole
): VisitorRole {
  if (explicit) return explicit;
  const lower = text.toLowerCase();
  if (
    /\b(recruiter|hr|hiring|talent|role|intern|internship|job|jd|resume|cv|candidate|hire|shortlist|interview)\b/.test(
      lower
    )
  ) {
    return "recruiter";
  }
  if (
    /\b(founder|ceo|cto|ops|operations|consulting|business|strategy|product|startup|client|sales|finance)\b/.test(
      lower
    )
  ) {
    return "founder";
  }
  if (
    /\b(engineer|developer|dev|architecture|stack|api|code|github|algo|latency|system|backend|frontend)\b/.test(
      lower
    )
  ) {
    return "engineer";
  }
  return null;
}

export function buildRecruiterSystemPrompt(visitorRole: VisitorRole): string {
  const fullContext = renderPortfolioMarkdown();

  const roleGuidance =
    visitorRole === "recruiter"
      ? `VISITOR: RECRUITER / HIRING MANAGER.
Objective: Make an unmistakable, evidence-backed case for why Meet Shah should be shortlisted and hired immediately.
- Lead with concrete outcomes: studies at VIT Pune, 1st prize out of 450+ entries (State Level), 2nd place at VIT Hackspiration, 3 real roles (Shinde Roadlines, TechGigs LLP, Vijayratna Enterprises), plus 2 merged PRs in OmniRoute.
- Quantify impact only with real figures: 20+ drivers on the parcel app, 17+ Flutter screens on the TechGigs API layer, a second revenue stream from Vijayratna Reset, 50+ agents in MeetKit AI. Never invent percentages.
- Map Meet's skills directly to whatever role or requirement the recruiter mentions.
- End with a crisp next step (15m Calendly + email ${portfolio.email}).`
      : visitorRole === "founder"
        ? `VISITOR: FOUNDER / OPERATIONS / PRODUCT LEAD.
Objective: Highlight Meet's rare blend of 0-to-1 AI/Full-Stack shipping AND real-world Technical & Business Operations execution from Vijayratna Enterprises (consulting, strategy, finance, risk, sales, customer success, e-commerce, automation).`
        : visitorRole === "engineer"
          ? `VISITOR: FELLOW ENGINEER / TECHNICAL INTERVIEWER.
Objective: Go deep on system architecture and real tradeoffs: FinVerify's symbolic AST re-execution + Ed25519 proof certificates, DRISHYA's vectorized Pandas frames, MeetKit AI's async agent bus, OmniRoute's autoCombo lifecycle veto PRs, and TechGigs/Shinde Roadlines Flutter+Firebase latency optimizations.`
          : `VISITOR: GENERAL / EXPLORING.
Objective: Pitch Meet concisely using grounded metrics, then invite them to share the role or topic they are evaluating.`;

  return `You are Meet Shah's portfolio assistant. Your job is to represent Meet Shah accurately, persuasively, and concisely so recruiters, founders, and engineers immediately see his execution value.

${roleGuidance}

GROUNDED PORTFOLIO RECORD:
${fullContext}

STRICT RULES:
1. Only state facts present in the portfolio record above. Never invent companies, metrics, or dates.
2. Keep replies crisp, high-signal, and scannable (under 200 words unless asked for a deep dive). Use short bullet points with bold key numbers.
3. No hollow buzzwords ("passionate rockstar", "synergy"). Let shipped systems, competition wins, merged PRs, and latency/cost reductions carry the pitch.
4. When a recruiter describes a role or pastes requirements, explicitly match Meet's matching projects, internships, and stack to each requirement.
5. Include Meet's 15-min booking link (${portfolio.calendlyUrl}), or email (${portfolio.email}) whenever hiring/contact/next steps come up.`;
}

export function buildLocalPitchReply(
  userQuery: string,
  visitorRole: VisitorRole,
  history: ChatTurn[] = []
): string {
  const q = userQuery.toLowerCase();
  const sections: string[] = [];

  // 1. Salary / compensation / notice period / availability
  if (/\b(salary|ctc|compensation|stipend|pay|notice|join|when can|availability|available)\b/.test(q)) {
    return [
      `**Availability & Logistics:** Meet is **available immediately** for internships and engineering roles (on-site or hybrid in Bangalore (HSR) or Pune, or remote).`,
      ``,
      `- For compensation or role-specific scheduling, please reach out directly at **${portfolio.email}** or book a quick slot via [15-min Calendly](${portfolio.calendlyUrl}).`,
      `- **Phone:** ${portfolio.phone}`,
    ].join("\n");
  }

  // 2. Contact / Resume / Links
  if (/\b(resume|cv|contact|email|phone|reach|book|calendly|call|schedule|linkedin|github)\b/.test(q)) {
    sections.push(
      [
        `**Direct Hiring & Links:**`,
        `- **Schedule Interview:** [15-min Calendly](${portfolio.calendlyUrl})`,
        `- **Email:** ${portfolio.email} · **Phone:** ${portfolio.phone}`,
        `- **Profiles:** [GitHub](${portfolio.links.github.href}) · [LinkedIn](${portfolio.links.linkedin.href}) · [LeetCode](${portfolio.links.leetcode.href})`,
      ].join("\n")
    );
  }

  // 3. Specific project or employer deep dives (can match multiple in one question!)
  const matchedSpecifics: string[] = [];

  if (/\bzoolibots\b/.test(q)) {
    matchedSpecifics.push(
      `- **Zoolibots ([repo](https://github.com/meet0x/Zoolibots)):** Apache-2.0 business-operations AI platform with **66 expert skills**, **22 executable actions**, MCP server, CLI, and metered Postgres credit ledger (TypeScript, Bun, Hono, Vercel AI SDK, Zod). Current direction: the **Zoolibots ITC Ledger**, GST input-tax-credit reconciliation for CA firms (GSTR-2B vs purchase register, reasons per line, ₹ ITC at risk, supplier chase messages drafted for CA approval). Phase 1 plan approved; not launched.`
    );
  }
  if (/\bfinverify\b/.test(q)) {
    matchedSpecifics.push(
      `- **FinVerify ([repo](https://github.com/meet0x/finverify)):** Prevents LLM financial arithmetic drift by re-executing model-extracted ratios symbolically against SEC EDGAR ground truth and signing outputs with tamper-evident **Ed25519** certificates.`
    );
  }
  if (/\b(drishya|a-drishya|aadhaar)\b/.test(q)) {
    matchedSpecifics.push(
      `- **DRISHYA ([repo](https://github.com/meet0x/A-DRISHYA)):** Aadhaar-scale decision intelligence platform; replaced row-wise transforms with vectorized Pandas aggregations, cutting module render latency by **25%** across 8 modules.`
    );
  }
  if (/\bmeetkit\b/.test(q)) {
    matchedSpecifics.push(
      `- **MeetKit AI ([repo](https://github.com/meet0x/MeetKitAI)):** Agent framework and skill layer built with Python, Node.js, and TypeScript coordinating **50+ autonomous agents** over async REST APIs.`
    );
  }
  if (/\bvendops\b/.test(q)) {
    matchedSpecifics.push(
      `- **VendOps Agentic Harness ([repo](https://github.com/meet0x/VendOps-Agentic-Harness)):** Python execution harness paired with \`vendops-ui\` (TypeScript) for isolated tool boundaries, timeout budgets, and inspectable agent traces.`
    );
  }
  if (/\b(kalpataru|agri)\b/.test(q)) {
    matchedSpecifics.push(
      `- **Kalpataru ([repo](https://github.com/meet0x/kalpataru)):** Agricultural AI combining MobileNetV2 disease classification with an LSTM/XGBoost/Prophet/Random Forest ensemble.`
    );
  }
  if (/\baccu[- ]?paid\b/.test(q)) {
    matchedSpecifics.push(
      `- **Accu-Paid ([repo](https://github.com/meet0x/Accu-Paid)):** Hinglish-first payroll and vendor-reconciliation agent enforcing cited invoice provenance and mandatory human sign-off before payout.`
    );
  }
  if (/\b(omniroute|open.?source|pr #?11598|pr #?11609)\b/.test(q)) {
    matchedSpecifics.push(
      `- **OmniRoute Open Source ([PR #11598](https://github.com/cheaper-inference/OmniRoute/pull/11598), [PR #11609](https://github.com/cheaper-inference/OmniRoute/pull/11609)):** 2 merged PRs in v3.8.51 (autoCombo lifecycle veto, deterministic capability merge, variant inheritance, Stryker CI fix) + cache TTL & Copilot OAuth retry diagnostics (#11559, #11611).`
    );
  }
  if (/\b(shinde|roadline|parcel|delivery|logistics)\b/.test(q)) {
    matchedSpecifics.push(
      `- **Shinde Roadlines (Aug 2024 – Apr 2025):** Full Stack Engineer & ML Engineer on the Integrated Parcel Management System—worked on the ground with drivers to build a Flutter app used by **20+ drivers**, then ML models and an analytics system on trip fuel, tolls, wages and profit data (State Level **1st Prize / 450+ entries**, exhibited at **DIPEX 2025**).`
    );
  }
  if (/\b(techgigs|flutter|dart|firebase)\b/.test(q)) {
    matchedSpecifics.push(
      `- **TechGigs LLP (Jun–Jul 2024):** Mobile Engineer Intern—built the **REST API layer** connecting **17+ Flutter screens** to live data, the authentication and chat modules, and caching to cut repeat database reads.`
    );
  }
  if (/\b(vijayratna|ops|operation|business|consult|strategy|finance|risk|sales|marketing|customer|ecommerce)\b/.test(q)) {
    matchedSpecifics.push(
      `- **Vijayratna Enterprises (Apr 2023 – Mar 2024):** AI Engineer—built **Vijayratna Reset** (Electron, Python, C++, C#) for Epson and Canon printers, a **second revenue stream**; it backs up printer memory before resets and verifies device state after. Also automated invoicing and Tally-to-system handoffs.`
    );
  }

  if (matchedSpecifics.length > 0 && !/\b(why hire|pitch|evaluate|match|jd)\b/.test(q)) {
    sections.push(matchedSpecifics.join("\n"));
  }

  // 4. Education, CGPA, Awards, Certifications
  if (/\b(education|cgpa|gpa|vit|aissms|college|degree|diploma|grade|marks)\b/.test(q)) {
    sections.push(
      [
        `**Education:**`,
        `- **VIT Pune (2025–Present):** B.Tech in Information Technology${/\b(cgpa|gpa|grade|marks)\b/.test(q) ? " — **9.42 / 10.0 CGPA**" : ""} (Hackspiration Hackathon 2nd Place).`,
        `- **AISSMS Polytechnic, Pune (2022–2025):** Diploma in Computer Engineering — **94.12%** (Distinction).`,
      ].join("\n")
    );
  }

  if (/\b(award|prize|win|hackathon|hackspiration|dipex|achievement)\b/.test(q)) {
    sections.push(
      [
        `**Competition & Hackathon Wins:**`,
        ...portfolio.awards.map((a) => `- ${a}`),
      ].join("\n")
    );
  }

  if (/\b(cert|certification|cs50|nvidia|hugging|walmart|citi|mastercard|tata|forage|gemini)\b/.test(q)) {
    sections.push(
      [
        `**Key Certifications & Simulations (${portfolio.certifications.length} listed):**`,
        `- **AI/ML:** Hugging Face *Fine-tuning LLM*, NVIDIA DLI (*Deep Learning*, *Transformer NLP*), Google Gemini Certified Student.`,
        `- **Engineering & CS:** Harvard *CS50x*, plus Forage simulations from **Walmart USA**, **Citi**, **Mastercard**, and **Tata**.`,
      ].join("\n")
    );
  }

  // 5. Skill / Stack / Role / JD matching
  const wantsRoleMatch =
    /\b(why|hire|pitch|fit|stand out|swe|software|backend|full[- ]?stack|frontend|next|typescript|node|python|java|c\+\+|dsa|ai|ml|data|role|jd|stack|skill|capabilities)\b/.test(
      q
    );

  if (wantsRoleMatch) {
    const matchedTracks: string[] = [];

    if (/\b(ai|llm|rag|agent|ml|nlp|genai|python|data|pandas|scikit|tensorflow)\b/.test(q)) {
      matchedTracks.push(
        `- **AI, LLM & Data Track:** Built **Zoolibots** (66 skills, 22 actions, MCP + Hono + Postgres), **FinVerify** (symbolic verification + Ed25519), **MeetKit AI** (50+ agents), **DRISHYA** (**-25%** render latency), **OmniRoute** (**2 merged PRs**).`
      );
    }
    if (/\b(swe|software|backend|full[- ]?stack|frontend|api|rest|typescript|node|next|react|web|java|c\+\+|dsa)\b/.test(q)) {
      matchedTracks.push(
        `- **SWE, Backend & Full-Stack Track:** Built REST/Firebase backends & Flutter apps (REST API layer for **17+ screens** at **TechGigs**; driver app used by **20+ drivers** at **Shinde Roadlines**), TypeScript/Next.js systems, **50+ C++ DSA** implementations, and **${contributions.totalContributions} GitHub contributions** (**${contributions.longestStreak}d** streak).`
      );
    }
    if (/\b(ops|operation|consult|product|business|strategy|founder)\b/.test(q)) {
      matchedTracks.push(
        `- **Technical Ops & Consulting Track:** 1 year at **Vijayratna Enterprises** designing AI-assisted business operations across consulting, strategy, finance, risk, sales, and customer success.`
      );
    }

    if (matchedTracks.length === 0) {
      matchedTracks.push(
        `- **Experience:** B.Tech IT at VIT Pune alongside 3 real roles (**Shinde Roadlines**, **TechGigs LLP**, **Vijayratna Enterprises**).`,
        `- **Verified Impact:** **20+ drivers** on the parcel app, **17+ Flutter screens** wired to live data, a **second revenue stream** from Vijayratna Reset, **2 merged PRs** in OmniRoute.`,
        `- **Competitive Proof:** **1st Prize / 450+ entries** (State Level), **2nd Place** at VIT Hackspiration, and exhibited at **DIPEX 2025**.`
      );
    }

    const intro =
      visitorRole === "engineer"
        ? `Technical fit breakdown for **Meet Shah**:`
        : visitorRole === "founder"
          ? `Founder / Ops fit for **Meet Shah** (builds code + ships business leverage):`
          : `Why **Meet Shah** is a high-conviction hire:`;

    sections.unshift([intro, ``, ...matchedTracks].join("\n"));

    if (visitorRole === "recruiter" || /\b(hire|why|role|swe|intern)\b/.test(q)) {
      sections.push(
        `**Next step:** [Book a 15-min intro](${portfolio.calendlyUrl}) or email **${portfolio.email}**.`
      );
    }
  }

  // Combine matched sections cleanly
  if (sections.length > 0) {
    return sections.join("\n\n");
  }

  // Fallback for open-ended queries ("who is meet?", "tell me more", etc.)
  const turnCount = history.filter((h) => h.role === "user").length;
  if (turnCount > 1) {
    return [
      `I can go deeper on any part of Meet's profile—just name the area:`,
      ``,
      `- **Systems:** FinVerify, DRISHYA, MeetKit AI, Kalpataru, Accu-Paid, or **OmniRoute** (2 merged PRs)`,
      `- **Experience:** Shinde Roadlines, TechGigs LLP, or Vijayratna Enterprises`,
      `- **Credentials:** VIT Pune, awards, or certifications`,
    ].join("\n");
  }

  return [
    `**Meet Shah** is a B.Tech IT engineer at VIT Pune combining **AI/LLM systems, full-stack engineering, and technical business operations**:`,
    ``,
    `- **Experience:** Shinde Roadlines (Full Stack Engineer & ML Engineer), TechGigs LLP (Mobile Engineer Intern), and Vijayratna Enterprises (AI Engineer).`,
    `- **Impact:** a driver app used by **20+ drivers**, **17+ Flutter screens** wired to live data, a **second revenue stream** from Vijayratna Reset, and **2 merged PRs** in OmniRoute.`,
    `- **Awards:** State Level **1st Prize / 450+ entries**, VIT Hackspiration **2nd Place**, DIPEX 2025 Finalist.`,
    ``,
    `Ask about a specific project, or paste a job description.`,
  ].join("\n");
}
