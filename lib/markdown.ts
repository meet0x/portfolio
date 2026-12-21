import { contributions, portfolio } from "@/data/portfolio";
import { getAllBlogPosts } from "@/lib/blog";

export function renderPortfolioMarkdown(): string {
  const lines: string[] = [
    "---",
    `name: "${portfolio.fullName}"`,
    `handle: "${portfolio.handle}"`,
    `role: "${portfolio.roleLine}"`,
    `location: "${portfolio.locationFull}"`,
    `status: "${portfolio.status} · ${portfolio.locations}"`,
    `availability: "${portfolio.availability}"`,
    `website: "${portfolio.links.website.href}"`,
    `github: "${portfolio.links.github.href}"`,
    `linkedin: "${portfolio.links.linkedin.href}"`,
    `x: "${portfolio.links.x.href}"`,
    `email: "${portfolio.email}"`,
    `book_call: "${portfolio.calendlyUrl}"`,
    "---",
    "",
    `# ${portfolio.name}`,
    "",
    `> ${portfolio.bio}`,
    "",
    `Website: ${portfolio.links.website.href} | GitHub: ${portfolio.links.github.href} | X: ${portfolio.links.x.href} | LinkedIn: ${portfolio.links.linkedin.href} | LeetCode: ${portfolio.links.leetcode.href} | Book 15m: ${portfolio.calendlyUrl} | Email: mailto:${portfolio.email}`,
    "",
    "## About",
    "",
    ...portfolio.about.flatMap((p) => [p, ""]),
    "## GitHub Activity",
    "",
    `- **Contributions (${contributions.firstDate} to ${contributions.lastDate}):** ${contributions.totalContributions.toLocaleString("en-US")}`,
    `- **Active days:** ${contributions.activeDays}`,
    `- **Longest streak:** ${contributions.longestStreak} days`,
    "",
    "## Experience",
    "",
  ];

  for (const job of portfolio.work) {
    lines.push(
      `### ${job.company} — ${job.role} (${[job.period, job.employmentType, job.location].filter(Boolean).join(" · ")})`
    );
    lines.push("");
    lines.push(job.summary);
    lines.push("");
    for (const b of job.bullets) {
      lines.push(`- ${b}`);
    }
    lines.push(`- Stack: ${job.stack.join(" · ")}`);
    lines.push("");
  }

  lines.push("## Projects & Systems");
  lines.push("");

  for (const proj of portfolio.projects) {
    const repoPart = proj.repoUrl ? ` — [Repository](${proj.repoUrl})` : "";
    lines.push(`### ${proj.name} (${proj.leftLabel})${repoPart}`);
    lines.push("");
    lines.push(proj.summary);
    lines.push("");
    for (const b of proj.bullets) {
      lines.push(`- ${b}`);
    }
    lines.push(`- Stack: ${proj.stack.join(" · ")}`);
    lines.push("");
  }

  lines.push("## Skills & Operating Domains");
  lines.push("");
  for (const group of portfolio.skills) {
    lines.push(`- **${group.category}:** ${group.items.join(" · ")}`);
  }
  lines.push(
    `- **Business & Consulting Domains:** ${portfolio.operatingDomains.join(" · ")}`
  );
  lines.push("");

  lines.push("## Open Source Contributions");
  lines.push("");
  for (const contrib of portfolio.openSource) {
    lines.push(
      `### ${contrib.project} (${contrib.repo} · ${contrib.period}) — [Repository](${contrib.repoUrl})`
    );
    lines.push("");
    lines.push(contrib.summary);
    lines.push("");
    for (const b of contrib.bullets) {
      lines.push(`- ${b}`);
    }
    lines.push(`- Stack: ${contrib.stack.join(" · ")}`);
    lines.push("");
  }

  lines.push("## Blog & System Design");
  lines.push("");
  for (const post of getAllBlogPosts()) {
    lines.push(
      `- **${post.date} (${post.readingTime}) — [${post.title}](${portfolio.links.website.href}/blog/${post.slug})** ([raw .md](${portfolio.links.website.href}/blog/${post.slug}.md)): ${post.abstract}`
    );
  }
  lines.push("");

  lines.push("## Education");
  lines.push("");
  for (const edu of portfolio.education) {
    lines.push(
      `- **${edu.institution}** — ${edu.degree} (${edu.period})${edu.score ? ` · ${edu.score}` : ""}. ${edu.note}`
    );
  }
  lines.push("");

  lines.push("## Honors & Certifications");
  lines.push("");
  for (const award of portfolio.awards) {
    lines.push(`- ${award}`);
  }
  for (const cert of portfolio.certifications) {
    lines.push(`- ${cert.year} · ${cert.name} (${cert.issuer})`);
  }
  lines.push("");
  lines.push("---");
  if (portfolio.colophon.motto) lines.push(`_${portfolio.colophon.motto}_`);

  return lines.join("\n");
}
