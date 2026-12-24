import { expect, test } from "bun:test";
import { contributions, portfolio } from "../data/portfolio";
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  parseMarkdownBlocks,
} from "../lib/blog";
import {
  buildLocalPitchReply,
  buildRecruiterSystemPrompt,
  detectVisitorRole,
} from "../lib/chat-engine";
import { parseGitHubContributionsHtml } from "../lib/github";
import { renderPortfolioMarkdown } from "../lib/markdown";

test("contributions summary matches daily entries", () => {
  const sum = contributions.days.reduce((acc, day) => acc + day.count, 0);
  expect(sum).toBe(contributions.totalContributions);
  expect(contributions.days.length).toBeGreaterThanOrEqual(365);
});

test("work history includes all three experiences and operating domains", () => {
  const companies = portfolio.work.map((w) => w.company);
  expect(companies).toEqual([
    "SHINDE ROADLINES PRIVATE LIMITED",
    "TechGigs LLP",
    "Vijayratna Enterprises",
  ]);
  expect(portfolio.operatingDomains).toContain("consulting");
  expect(portfolio.operatingDomains).toContain("strategy");
  expect(portfolio.operatingDomains).toContain("operations");
});

test("agent markdown includes every project, work entry, open source, and blog post", () => {
  const md = renderPortfolioMarkdown();
  expect(md).toContain(`# ${portfolio.name}`);

  for (const job of portfolio.work) {
    expect(md).toContain(job.company);
    expect(md).toContain(job.role);
  }

  for (const proj of portfolio.projects) {
    expect(md).toContain(proj.name);
  }

  for (const post of getAllBlogPosts()) {
    expect(md).toContain(post.title);
    expect(md).toContain(`/blog/${post.slug}.md`);
  }

  for (const contrib of portfolio.openSource) {
    expect(md).toContain(contrib.project);
    expect(md).toContain(contrib.repo);
  }
});

test("content/blog markdown files parse frontmatter and mermaid diagrams", () => {
  const posts = getAllBlogPosts();
  expect(posts.length).toBeGreaterThanOrEqual(6);

  const slugs = new Set(posts.map((p) => p.slug));
  expect(slugs.size).toBe(posts.length);

  for (const post of posts) {
    expect(post.rawMarkdown.startsWith("---\n")).toBe(true);
    const blocks = parseMarkdownBlocks(post.body);
    const mermaidCount = blocks.filter((b) => b.type === "mermaid").length;
    expect(mermaidCount).toBeGreaterThanOrEqual(1);
  }

  const systemDesignSlugs = [
    "designing-google-search",
    "designing-amazon-ecommerce",
    "designing-instagram-photo-feed",
    "designing-temporal-durable-execution",
    "designing-proximity-search-geospatial",
    "designing-realtime-collaboration",
  ];

  for (const slug of systemDesignSlugs) {
    const post = getBlogPostBySlug(slug);
    expect(post).toBeDefined();
    const blocks = parseMarkdownBlocks(post!.body);
    expect(blocks.filter((b) => b.type === "mermaid").length).toBeGreaterThanOrEqual(3);
    expect(blocks.filter((b) => b.type === "table").length).toBeGreaterThanOrEqual(2);
  }
});

test("chat engine detects visitor role and tailors pitch", () => {
  expect(detectVisitorRole("Hi I am a recruiter hiring for SWE intern")).toBe(
    "recruiter"
  );
  expect(detectVisitorRole("Tell me about Vijayratna business operations")).toBe(
    "founder"
  );
  expect(detectVisitorRole("How does FinVerify API architecture work?")).toBe(
    "engineer"
  );

  const opsPitch = buildLocalPitchReply("Explain Vijayratna consulting ops", "founder");
  expect(opsPitch).toContain("Vijayratna Enterprises");

  const multiProject = buildLocalPitchReply(
    "Walk through Zoolibots, FinVerify, DRISHYA & Shinde Roadlines",
    "engineer"
  );
  expect(multiProject).toContain("Zoolibots");
  expect(multiProject).toContain("FinVerify");
  expect(multiProject).toContain("DRISHYA");
  expect(multiProject).toContain("Shinde Roadlines");

  const aiSwePitch = buildLocalPitchReply(
    "Why hire Meet for an AI / SWE role?",
    "recruiter"
  );
  expect(aiSwePitch).toContain("FinVerify");
  expect(aiSwePitch).toContain("TechGigs");
  expect(aiSwePitch).toContain("calendly.com/meet6338");

  const recruiterPrompt = buildRecruiterSystemPrompt("recruiter");
  expect(recruiterPrompt).toContain("VIT Pune");
  expect(recruiterPrompt).toContain("Vijayratna Enterprises");
});

test("CGPA appears once, in the bio only", () => {
  expect(portfolio.bio.split("9.42 CGPA").length - 1).toBe(1);
  const rest = JSON.stringify([portfolio.about, portfolio.work, portfolio.projects]);
  expect(rest).not.toContain("9.42");
  expect(rest).not.toContain("CGPA");
});

test("github contributions parser computes totals and streaks accurately", () => {
  const cells = Array.from({ length: 365 }, (_, i) => {
    const date = new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10);
    const active = i >= 10 && i < 15;
    const count = active ? 2 : 0;
    const level = active ? 1 : 0;
    return `<td data-date="${date}" id="c-${i}" data-level="${level}"></td><tool-tip for="c-${i}">${count} contributions on ${date}.</tool-tip>`;
  }).join("");

  const parsed = parseGitHubContributionsHtml(
    `<h2>10 contributions in the last year</h2>${cells}`
  );
  expect(parsed).not.toBeNull();
  expect(parsed?.totalContributions).toBe(10);
  expect(parsed?.activeDays).toBe(5);
  expect(parsed?.longestStreak).toBe(5);
});

test("chat shows CGPA only when the visitor asks for it", () => {
  const edu = buildLocalPitchReply("education at vit", "recruiter");
  expect(edu).not.toContain("9.42");
  const asked = buildLocalPitchReply("what is your cgpa", "recruiter");
  expect(asked).toContain("9.42");
});

test("removed capacity tool redirects home, film files are cached", async () => {
  const nextConfig = (await import("../next.config")).default;
  const redirects = await nextConfig.redirects!();
  const legacy = redirects.find((r) => r.has?.some((h) => h.type === "host" && h.value === "meet.is-a.dev"));
  expect(legacy?.destination).toBe("https://meet0x.com/:path*");
  expect(legacy?.permanent).toBe(true);
  const hit = redirects.find((r) => r.source === "/tools/capacity-calculator");
  expect(hit?.destination).toBe("/");
  expect(hit?.permanent).toBe(true);
  const headers = await nextConfig.headers!();
  const film = headers.find((h) => h.source === "/film/(.*)");
  expect(film?.headers.some((x) => x.key === "Cache-Control" && /immutable/.test(x.value))).toBe(true);
});

test("site uses the meet0x.com domain and new social handles", async () => {
  const { getSiteUrl } = await import("../lib/site");
  if (!process.env.NEXT_PUBLIC_SITE_URL) expect(getSiteUrl()).toBe("https://meet0x.com");
  expect(portfolio.links.website.href).toBe("https://meet0x.com");
  expect(portfolio.links.github.href).toBe("https://github.com/meet0x");
  expect(portfolio.links.x.href).toBe("https://x.com/Meet0x");
  expect(portfolio.links.leetcode.href).toBe("https://leetcode.com/u/Meet0");
  expect(portfolio.links.linkedin.href).toBe("https://www.linkedin.com/in/meet0x");
  const all = JSON.stringify(portfolio);
  expect(all).not.toContain("Meet_644");
  expect(all).not.toContain("meet-shah-co");
  expect(all).not.toContain("github.com/Meet6338-X");
});

test("no resume link anywhere", async () => {
  const { readFileSync } = await import("node:fs");
  expect(Object.keys(portfolio)).not.toContain("resumeUrl");
  for (const f of ["components/HeroDrawer.tsx", "components/PortfolioChat.tsx", "app/contact/page.tsx", "lib/chat-engine.ts", "lib/markdown.ts"]) {
    expect(readFileSync(f, "utf8")).not.toMatch(/resumeUrl|drive\.google\.com/);
  }
});
