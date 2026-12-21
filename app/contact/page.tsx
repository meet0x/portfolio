import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { portfolio } from "@/data/portfolio";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Hiring",
  description:
    "Contact Meet Shah for AI engineering, backend, full-stack, or technical operations roles. Direct email and 15-minute Calendly booking.",
  alternates: {
    canonical: getAbsoluteUrl("/contact"),
  },
  openGraph: {
    type: "website",
    title: `Contact · ${portfolio.name}`,
    description:
      "Reach Meet Shah directly via email, Calendly, GitHub, or LinkedIn.",
    url: getAbsoluteUrl("/contact"),
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Contact ${portfolio.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact · ${portfolio.name}`,
    description:
      "Reach Meet Shah directly via email, Calendly, GitHub, or LinkedIn.",
    images: ["/twitter-image"],
  },
};

export default function ContactPage() {
  const siteUrl = getSiteUrl();
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        url: getAbsoluteUrl("/contact"),
        name: `Contact ${portfolio.name}`,
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Contact", item: getAbsoluteUrl("/contact") },
        ],
      },
    ],
  };

  const channels = [
    { label: "Email", value: portfolio.email, href: `mailto:${portfolio.email}` },
    { label: "15m Call", value: "Schedule via Calendly", href: portfolio.calendlyUrl },
    { label: "GitHub", value: portfolio.links.github.label, href: portfolio.links.github.href },
    { label: "LinkedIn", value: portfolio.links.linkedin.label, href: portfolio.links.linkedin.href },
    { label: "X", value: portfolio.links.x.label, href: portfolio.links.x.href },
  ];

  return (
    <>
      <TopBar />
      <main className="container-ledger pt-10 pb-16 sm:pt-16 sm:pb-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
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
          <span style={{ color: "var(--text-primary)" }}>Contact</span>
        </nav>

        <h1
          className="font-serif-display m-0 text-[32px] leading-[1.15] sm:text-[38px]"
          style={{ color: "var(--text-primary)" }}
        >
          Contact {portfolio.name}
        </h1>
        <p className="mt-3 max-w-[58ch] text-[15.5px] leading-[1.65]" style={{ color: "var(--text-secondary)" }}>
          {portfolio.availability} Based in {portfolio.locationFull}; available for on-site, hybrid, or remote work in Pune and Bangalore (HSR).
        </p>

        <div className="hairline-t mt-8 space-y-4 pt-6">
          {channels.map((ch) => (
            <div key={ch.label} className="ledger-row">
              <div className="font-mono-meta text-[12.5px]" style={{ color: "var(--text-muted)" }}>
                {ch.label}
              </div>
              <div>
                <a
                  href={ch.href}
                  target={ch.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={ch.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="editorial-link text-[15px]"
                >
                  {ch.value} ↗
                </a>
              </div>
            </div>
          ))}
        </div>

        <footer className="hairline-t font-mono-meta mt-14 flex flex-wrap items-center gap-4 pt-6 text-[12px]">
          <Link href="/" className="editorial-link">
            Portfolio Index
          </Link>
          <Link href="/about" className="editorial-link">
            About &amp; Credentials
          </Link>
          <Link href="/blog" className="editorial-link">
            Blog
          </Link>
        </footer>
      </main>
    </>
  );
}
