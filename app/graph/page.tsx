import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { portfolio } from "@/data/portfolio";
import { getAbsoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Engineering Knowledge Graph",
  description:
    "Architectural map of Meet Shah's AI, backend, geospatial, and technical operations systems across shipped GitHub repos and internships.",
  alternates: {
    canonical: getAbsoluteUrl("/graph"),
  },
  openGraph: {
    type: "website",
    title: `Knowledge Graph · ${portfolio.name}`,
    description:
      "Architectural map of Meet Shah's engineering systems, repos, and technical operations.",
    url: getAbsoluteUrl("/graph"),
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Meet Shah Knowledge Graph" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Knowledge Graph · ${portfolio.name}`,
    description:
      "Architectural map of Meet Shah's engineering systems, repos, and technical operations.",
    images: ["/twitter-image"],
  },
};

const clusters = [
  {
    domain: "LLM & Verification",
    nodes: [
      { label: "FinVerify", detail: "Symbolic EDGAR verification + Ed25519", href: "https://github.com/meet0x/finverify" },
      { label: "OmniRoute (OSS)", detail: "2 merged PRs (#11598, #11609) + diagnostics", href: "https://github.com/cheaper-inference/OmniRoute/pull/11598" },
      { label: "MeetKit AI", detail: "50+ agent skill & REST orchestration", href: "https://github.com/meet0x/MeetKitAI" },
      { label: "VendOps Harness", detail: "Python execution harness + vendops-ui", href: "https://github.com/meet0x/VendOps-Agentic-Harness" },
    ],
  },
  {
    domain: "Data & ML Systems",
    nodes: [
      { label: "DRISHYA", detail: "Vectorized Pandas + Scikit-Learn", href: "https://github.com/meet0x/A-DRISHYA" },
      { label: "Kalpataru", detail: "MobileNetV2 + LSTM/XGBoost agri AI", href: "https://github.com/meet0x/kalpataru" },
    ],
  },
  {
    domain: "Mobile & Logistics",
    nodes: [
      { label: "Shinde Roadlines", detail: "Full Stack & ML · Parcel Mgmt System", href: "https://github.com/meet0x/App-Roadline" },
      { label: "Parcel Mgmt", detail: "1st Prize / 450+ · mobile + routing", href: "https://github.com/meet0x/delivery_app" },
      { label: "TechGigs LLP", detail: "Mobile Intern (-35% latency)", href: "" },
    ],
  },
  {
    domain: "Tech Ops & Strategy",
    nodes: [
      { label: "Zoolibots", detail: "ITC Ledger (GST reconciliation, planned) on 66 skills, 22 actions, MCP + Hono + Postgres", href: "https://github.com/meet0x/Zoolibots" },
      { label: "Vijayratna Ent.", detail: "AI Engineer (1 yr)", href: "" },
      { label: "Consulting & Ops", detail: "Strategy, Product, Finance, Risk, Sales", href: "" },
      { label: "VIT Pune / AISSMS", detail: "B.Tech IT · Diploma CS (94.12%)", href: "" },
    ],
  },
];

export default function KnowledgeGraphPage() {
  const graphJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: getAbsoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Knowledge Graph", item: getAbsoluteUrl("/graph") },
    ],
  };

  return (
    <>
      <TopBar />
      <main className="container-ledger pt-14 pb-20 sm:pt-20 sm:pb-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graphJsonLd) }}
        />
        <div className="mb-8">
          <nav
            aria-label="Breadcrumb"
            className="font-mono-meta mb-3 flex items-center gap-1.5 text-[12px]"
            style={{ color: "var(--text-muted)" }}
          >
            <Link href="/" className="muted-link">
              Home
            </Link>
            <span aria-hidden="true">›</span>
            <span style={{ color: "var(--text-primary)" }}>Knowledge Graph</span>
          </nav>
          <h1
            className="font-serif-display m-0 text-[32px] leading-[1.15]"
            style={{ color: "var(--text-primary)" }}
          >
            Knowledge Graph
          </h1>
          <p className="mt-3 max-w-[60ch] text-[15px]" style={{ color: "var(--text-secondary)" }}>
            Structural map linking {portfolio.name}&apos;s engineering domains and
            technical operations to shipped repositories, internships, and
            academic foundations.
          </p>
        </div>

        {/* Crisp monochrome architectural SVG blueprint */}
        <figure className="hairline-box mb-12 overflow-x-auto p-4 sm:p-6">
          <svg
            viewBox="0 0 672 260"
            className="h-auto w-full min-w-[540px]"
            role="img"
            aria-label="Architectural graph connecting Meet Shah to four engineering and operational domains"
          >
            <rect
              x="256"
              y="12"
              width="160"
              height="34"
              rx="2"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="1"
            />
            <text
              x="336"
              y="33"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="12"
              fontFamily="var(--font-mono), monospace"
            >
              MEET SHAH (VIT Pune)
            </text>

            <path
              d="M336 46 V72 M84 72 H588 M84 72 V96 M252 72 V96 M420 72 V96 M588 72 V96"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />

            {clusters.map((cluster, idx) => {
              const cx = 84 + idx * 168;
              return (
                <g key={cluster.domain}>
                  <rect
                    x={cx - 72}
                    y="96"
                    width="144"
                    height="30"
                    rx="2"
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                  />
                  <text
                    x={cx}
                    y="115"
                    textAnchor="middle"
                    fill="var(--text-primary)"
                    fontSize="10.5"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {cluster.domain}
                  </text>

                  {cluster.nodes.map((node, nIdx) => {
                    const ny = 148 + nIdx * 34;
                    return (
                      <g key={node.label}>
                        <line
                          x1={cx}
                          y1={nIdx === 0 ? 126 : ny - 10}
                          x2={cx}
                          y2={ny}
                          stroke="var(--border)"
                          strokeWidth="1"
                        />
                        <rect
                          x={cx - 66}
                          y={ny}
                          width="132"
                          height="24"
                          rx="2"
                          fill="none"
                          stroke="var(--border)"
                          strokeWidth="1"
                        />
                        <text
                          x={cx}
                          y={ny + 15.5}
                          textAnchor="middle"
                          fill="var(--text-secondary)"
                          fontSize="10"
                          fontFamily="var(--font-mono), monospace"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
          <figcaption
            className="font-mono-meta mt-3 text-[11.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            Fig. 01 — Orthogonal system map across 4 engineering & operations pillars.
          </figcaption>
        </figure>

        {/* Ledger Directory */}
        <div className="space-y-8">
          {clusters.map((cluster) => (
            <section key={cluster.domain} className="ledger-row">
              <h2
                className="font-mono-meta m-0 text-[12px] uppercase tracking-[0.06em]"
                style={{ color: "var(--text-muted)" }}
              >
                {cluster.domain}
              </h2>
              <div className="space-y-2.5">
                {cluster.nodes.map((node) => (
                  <div
                    key={node.label}
                    className="hairline-b flex flex-wrap items-baseline justify-between gap-2 pb-2"
                  >
                    <div>
                      {node.href ? (
                        <a
                          href={node.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-[15px] font-medium"
                        >
                          {node.label} ↗
                        </a>
                      ) : (
                        <span
                          className="text-[15px] font-medium"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {node.label}
                        </span>
                      )}
                    </div>
                    <span
                      className="font-mono-meta text-[12px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {node.detail}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
