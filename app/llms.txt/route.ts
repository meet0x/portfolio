import { NextResponse } from "next/server";
import { portfolio } from "@/data/portfolio";
import { getAllBlogPosts } from "@/lib/blog";
import { getAbsoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllBlogPosts();

  const lines = [
    `# ${portfolio.name}`,
    "",
    `> ${portfolio.bio.replaceAll("**", "")}`,
    "",
    "## Primary Documents",
    `- [Full Portfolio Markdown](${getAbsoluteUrl("/index.md")}): Structured profile, work, technical operations, projects, open source, and credentials.`,
    `- [Full Corpus for LLMs](${getAbsoluteUrl("/llms-full.txt")}): Portfolio plus complete text and Mermaid specs of all ${posts.length} articles.`,
    `- [Human Portfolio](${getAbsoluteUrl("/")}): Editorial technical ledger.`,
    `- [About & FAQ](${getAbsoluteUrl("/about")}): Engineering philosophy, certifications, and FAQ.`,
    `- [Author Profile](${getAbsoluteUrl("/authors/meet-shah")}): Verified author E-E-A-T profile.`,
    `- [Contact](${getAbsoluteUrl("/contact")}): Hiring channels and 15-minute Calendly booking.`,
    `- [Blog & System Design](${getAbsoluteUrl("/blog")}): Distributed system design essays and build logs.`,
    `- [RSS Feed](${getAbsoluteUrl("/rss.xml")}): XML feed for blog posts.`,
    `- [Knowledge Graph](${getAbsoluteUrl("/graph")}): System and business domain topology.`,
    "",
    "## Blog Posts (Raw Markdown)",
    ...posts.map(
      (p) =>
        `- [${p.title}](${getAbsoluteUrl(`/blog/${p.slug}.md`)}): ${p.abstract}`
    ),
    "",
    "## Contact",
    `- Email: ${portfolio.email}`,
    `- Book 15m Call: ${portfolio.calendlyUrl}`,
    `- GitHub: ${portfolio.links.github.href}`,
    `- LinkedIn: ${portfolio.links.linkedin.href}`,
    `- X: ${portfolio.links.x.href}`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
