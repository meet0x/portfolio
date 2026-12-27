import type { Metadata } from "next";
import Link from "next/link";
import { HighlightText } from "@/components/HighlightText";
import { TopBar } from "@/components/TopBar";
import { portfolio } from "@/data/portfolio";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Credentials",
  description:
    "Background, way of working, education at VIT Pune and 9 certifications of AI and full-stack engineer Meet Shah.",
  alternates: {
    canonical: getAbsoluteUrl("/about"),
  },
  openGraph: {
    type: "profile",
    title: `About · ${portfolio.name}`,
    description:
      "Background, education at VIT Pune and certifications of Meet Shah.",
    url: getAbsoluteUrl("/about"),
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `About ${portfolio.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `About · ${portfolio.name}`,
    description:
      "Background, education at VIT Pune and certifications of Meet Shah.",
    images: ["/twitter-image"],
  },
};

const faqs = [
  {
    q: "Who is Meet Shah as an AI Engineer?",
    a: "Meet Shah is an AI Engineer and Full-Stack Software Engineer. He studies B.Tech IT at VIT Pune. He builds LLM verification (FinVerify), multi-agent systems (MeetKit AI, VendOps), MCP workflows (Zoolibots) and open-source AI gateway fixes (OmniRoute).",
  },
  {
    q: "What roles is Meet Shah currently looking for?",
    a: "Meet is open to summer internships and early-career roles in AI, backend, full-stack, data and technical operations. Work can be on-site or hybrid in Bangalore (HSR) or Pune, or remote.",
  },
  {
    q: "What has Meet shipped in production or open source?",
    a: "At Shinde Roadlines he built the Integrated Parcel Management System: a Flutter app used by 20+ drivers, plus ML models and analytics on trip data. At TechGigs LLP he built the REST API layer for 17+ Flutter screens and the auth and chat modules. At Vijayratna Enterprises he built Vijayratna Reset, printer reset software that became a second revenue stream. He has 2 merged PRs (#11598, #11609) in OmniRoute.",
  },
  {
    q: "How can recruiters or teams schedule an intro call?",
    a: "Book a 15-minute call with his Calendly link. Or email shahmeet644@gmail.com.",
  },
];

export default function AboutPage() {
  const siteUrl = getSiteUrl();
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        url: getAbsoluteUrl("/about"),
        name: `About ${portfolio.name}`,
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "About", item: getAbsoluteUrl("/about") },
        ],
      },
    ],
  };

  return (
    <>
      <TopBar />
      <main className="container-ledger pt-10 pb-16 sm:pt-16 sm:pb-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
        />

        <nav
          aria-label="Breadcrumb"
          className="font-mono-meta mb-6 flex items-center gap-1.5 text-[12px]"
          style={{ color: "var(--text-muted)" }}
        >
          <Link href="/" className="muted-link">
            Home
          </Link>
          <span aria-hidden="true">›</span>
          <span style={{ color: "var(--text-primary)" }}>About</span>
        </nav>

        <h1
          className="font-serif-display m-0 text-[32px] leading-[1.15] sm:text-[38px]"
          style={{ color: "var(--text-primary)" }}
        >
          About {portfolio.name}
        </h1>

        <div className="mt-6 space-y-4 text-[15.5px] leading-[1.7]" style={{ color: "var(--text-secondary)" }}>
          {portfolio.about.map((p, i) => (
            <p key={i} className="m-0">
              <HighlightText text={p} />
            </p>
          ))}
        </div>

        <section aria-label="Certifications" className="mt-14">
          <h2
            className="font-mono-meta hairline-b mb-6 pb-2 text-[12px] font-medium uppercase tracking-[0.08em]"
            style={{ color: "var(--text-muted)" }}
          >
            Certifications &amp; Simulations
          </h2>
          <div className="space-y-3">
            {portfolio.certifications.map((cert) => (
              <div key={cert.name} className="ledger-row">
                <span className="font-mono-meta text-[12px]" style={{ color: "var(--text-muted)" }}>
                  {cert.year}
                </span>
                <div className="text-[14.5px]">
                  <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                    {cert.name}
                  </span>{" "}
                  <span className="font-mono-meta text-[12px]" style={{ color: "var(--text-muted)" }}>
                    — {cert.issuer}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Frequently Asked Questions" className="mt-14">
          <h2
            className="font-mono-meta hairline-b mb-6 pb-2 text-[12px] font-medium uppercase tracking-[0.08em]"
            style={{ color: "var(--text-muted)" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((item) => (
              <div key={item.q}>
                <h3 className="m-0 text-[16px] font-medium" style={{ color: "var(--text-primary)" }}>
                  {item.q}
                </h3>
                <p className="mt-1.5 mb-0 text-[14.5px] leading-[1.65]" style={{ color: "var(--text-secondary)" }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="hairline-t font-mono-meta mt-14 flex flex-wrap items-center gap-4 pt-6 text-[12px]">
          <Link href="/" className="editorial-link">
            Portfolio Index
          </Link>
          <Link href="/authors/meet-shah" className="editorial-link">
            Author Profile
          </Link>
          <Link href="/blog" className="editorial-link">
            System Design Blog
          </Link>
          <Link href="/contact" className="editorial-link">
            Contact
          </Link>
        </footer>
      </main>
    </>
  );
}
