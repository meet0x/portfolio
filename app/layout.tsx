import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { PrintSheet } from "@/components/PrintSheet";
import { PortfolioChat } from "@/components/PortfolioChat";
import { portfolio } from "@/data/portfolio";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/site";
import { buildHomeStructuredData } from "@/lib/structured-data";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0B2A4A" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: portfolio.seo.title,
    template: `%s · ${portfolio.name}`,
  },
  description: portfolio.seo.description,
  keywords: portfolio.seo.keywords,
  authors: [{ name: portfolio.fullName, url: siteUrl }],
  creator: portfolio.name,
  publisher: portfolio.name,
  category: "technology",
  alternates: {
    types: {
      "text/markdown": `${siteUrl}/index.md`,
      "application/rss+xml": `${siteUrl}/rss.xml`,
    },
  },
  openGraph: {
    type: "profile",
    firstName: "Meet",
    lastName: "Shah",
    username: portfolio.handle,
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    url: siteUrl,
    siteName: portfolio.name,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: portfolio.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    creator: portfolio.seo.twitterHandle,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "google2acdef4193ce9691.html",
  },
  other: {
    "llms-txt": getAbsoluteUrl("/llms.txt"),
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = (saved === 'cyanotype' || saved === 'light') ? saved : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = buildHomeStructuredData();

  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="alternate"
          type="text/markdown"
          title="Markdown representation for LLM agents"
          href="/index.md"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Meet Shah — Blog RSS"
          href="/rss.xml"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <div className="site-shell">{children}</div>
        <PortfolioChat />
        <PrintSheet />
      </body>
    </html>
  );
}
