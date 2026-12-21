import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ActivityHeatmap } from "@/components/ActivityHeatmap";
import {
  CodeIcon,
  CompanyMark,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  XIcon,
} from "@/components/EditorialIcons";
import { FactoryLine } from "@/components/FactoryLine";
import { CursorCrosshair } from "@/components/CursorCrosshair";
import { FilmSection } from "@/components/FilmSection";
import { TrackingRail } from "@/components/TrackingRail";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroDrawer } from "@/components/HeroDrawer";
import { HighlightText } from "@/components/HighlightText";
import { PortfolioShell } from "@/components/PortfolioShell";
import { portfolio } from "@/data/portfolio";
import { getGitHubContributions } from "@/lib/github";
import { renderPortfolioMarkdown } from "@/lib/markdown";
import { getAbsoluteUrl } from "@/lib/site";

export const revalidate = 3600;

const FEATURED_PROJECTS = [
  "finverify",
  "zoolibots",
  "nitivayu",
  "integrated-parcel-transportation",
  "meetkit-ai",
];

export const metadata: Metadata = {
  alternates: {
    canonical: getAbsoluteUrl("/"),
  },
};

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatMonthYear(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${SHORT_MONTHS[(m ?? 1) - 1] ?? ""} ${y}`;
}

function SectionHeader({
  title,
  actionLabel,
  actionHref,
}: {
  title: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="hairline-b mb-7 flex items-baseline justify-between gap-4 pb-2.5">
      <h2
        className="font-mono-meta m-0 text-[12px] font-medium uppercase tracking-[0.08em]"
        style={{ color: "var(--text-muted)" }}
      >
        {title}
      </h2>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="font-mono-meta muted-link text-[12px]"
          style={{ color: "var(--text-muted)" }}
        >
          {actionLabel} ↗
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const [contributions, markdown] = await Promise.all([
    getGitHubContributions(portfolio.handle),
    Promise.resolve(renderPortfolioMarkdown()),
  ]);
  const featuredProjects = FEATURED_PROJECTS.map((id) =>
    portfolio.projects.find((p) => p.id === id),
  ).filter((p): p is (typeof portfolio.projects)[number] => Boolean(p));
  const moreProjects = portfolio.projects.filter(
    (p) => !FEATURED_PROJECTS.includes(p.id),
  );
  const renderProject = (proj: (typeof portfolio.projects)[number]) => (
    <article key={proj.id} className="ledger-row">
                <div
                  className="font-mono-meta text-[12.5px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {proj.leftLabel}
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3
                      className="m-0 text-[16px] font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {proj.name}
                    </h3>
                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-meta muted-link text-[12px]"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>

                  {proj.subtitle && (
                    <div
                      className="font-mono-meta mt-0.5 text-[12px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {proj.subtitle}
                    </div>
                  )}

                  {proj.highlight && (
                    <div className="mt-1.5">
                      <span className="ledger-pill font-mono-meta inline-block rounded-[2px] px-2 py-[1px] text-[11px]">
                        {proj.highlight}
                      </span>
                    </div>
                  )}

                  <p
                    className="mt-2 mb-2.5 text-[15px] leading-[1.6]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <HighlightText text={proj.summary} />
                  </p>

                  <ul
                    className="m-0 list-none space-y-1.5 p-0 text-[14.5px] leading-[1.6]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {proj.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          className="font-mono-meta select-none"
                          style={{ color: "var(--text-muted)" }}
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>
                          <HighlightText text={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
  );
  const activityRange = `${formatMonthYear(contributions.firstDate)} to ${formatMonthYear(contributions.lastDate)}`;

  return (
    <PortfolioShell markdown={markdown}>
      <main className="container-ledger pt-10 pb-16 sm:pt-16 sm:pb-24">
        <TrackingRail />
        <ScrollReveal />
        <CursorCrosshair />
        {/* 2. Hero / Identity Block */}
        <section aria-labelledby="hero-name" className="pb-9 sm:pb-11">
          <div className="flex items-start justify-between gap-4 sm:gap-6">
            <div className="min-w-0 flex-1">
              <div
                className="font-mono-meta mb-3 flex items-start gap-2 text-[11.5px] leading-[1.5] sm:mb-4 sm:items-center sm:text-[12px]"
                style={{ color: "var(--text-muted)" }}
              >
                <span
                  className="mt-[6px] inline-block h-[6px] w-[6px] shrink-0 rounded-full sm:mt-0"
                  style={{ backgroundColor: "var(--dot)" }}
                  aria-hidden="true"
                />
                <span>
                  {portfolio.status} · {portfolio.locations}
                </span>
              </div>

              <h1
                id="hero-name"
                className="font-serif-display m-0 text-[32px] leading-[1.12] sm:text-[42px]"
                style={{ color: "var(--text-primary)" }}
              >
                {portfolio.name}
              </h1>
            </div>

            <Image
              src={portfolio.avatarPath}
              alt={portfolio.name}
              width={76}
              height={76}
              priority
              className="h-14 w-14 shrink-0 rounded-full object-cover sm:h-[76px] sm:w-[76px]"
              style={{
                border: "1px solid var(--border-strong)",
              }}
            />
          </div>

          <p
            className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] sm:text-[15.5px]"
            style={{ color: "var(--text-secondary)" }}
          >
            <HighlightText text={portfolio.bio} />
          </p>

          <HeroDrawer />

          <div
            className="font-mono-meta mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            <a
              href={portfolio.links.website.href}
              target="_blank"
              rel="noopener noreferrer"
              className="muted-link inline-flex items-center gap-1.5"
            >
              <GlobeIcon />
              <span>{portfolio.links.website.label}</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={portfolio.links.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="muted-link inline-flex items-center gap-1.5"
            >
              <GitHubIcon />
              <span>{portfolio.links.github.label}</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={portfolio.links.x.href}
              target="_blank"
              rel="noopener noreferrer"
              className="muted-link inline-flex items-center gap-1.5"
            >
              <XIcon />
              <span>{portfolio.links.x.label}</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={portfolio.links.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="muted-link inline-flex items-center gap-1.5"
            >
              <LinkedInIcon />
              <span>{portfolio.links.linkedin.label}</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={portfolio.links.leetcode.href}
              target="_blank"
              rel="noopener noreferrer"
              className="muted-link inline-flex items-center gap-1.5"
            >
              <CodeIcon />
              <span>{portfolio.links.leetcode.label}</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${portfolio.email}`}
              className="muted-link inline-flex items-center gap-1.5"
            >
              <MailIcon />
              <span>{portfolio.email}</span>
            </a>
          </div>
        </section>

        {/* 4. Activity */}
        <section aria-label="GitHub Activity" className="pb-9 sm:pb-11">
          <SectionHeader
            title="Activity"
            actionLabel="Knowledge graph"
            actionHref="/graph"
          />

          <div
            className="font-mono-meta flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            <div>
              <span style={{ color: "var(--text-primary)" }}>
                {contributions.totalContributions.toLocaleString("en-US")} contributions
              </span>{" "}
              · {contributions.activeDays} active days ·{" "}
              {contributions.longestStreak}d longest streak ·{" "}
              <a
                href={portfolio.links.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="muted-link"
              >
                @{portfolio.handle} ↗
              </a>
            </div>
            <div>{activityRange}</div>
          </div>

          <ActivityHeatmap days={contributions.days} />

          <div
            className="font-mono-meta mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            <span>Pinned:</span>
            {portfolio.pinnedRepos.map((repo, idx) => (
              <span key={repo.name} className="inline-flex items-center gap-2">
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="muted-link"
                >
                  {repo.name} ↗
                </a>
                {idx < portfolio.pinnedRepos.length - 1 && (
                  <span aria-hidden="true">·</span>
                )}
              </span>
            ))}
          </div>
        </section>

        <FilmSection />

        {/* 3. About */}
        <section aria-label="About" className="pb-9 sm:pb-11">
          <SectionHeader title="About" />
          <div
            className="flex flex-col gap-4 text-[15.5px] leading-[1.68]"
            style={{ color: "var(--text-secondary)" }}
          >
            {portfolio.about.map((paragraph, idx) => (
              <p key={idx} className="m-0">
                <HighlightText text={paragraph} />
              </p>
            ))}
          </div>
        </section>

        <FactoryLine />

        {/* 5. Work & Technical Operations */}
        <section aria-label="Work Experience" className="pb-9 sm:pb-11">
          <SectionHeader title="Work" />
          <div className="space-y-9">
            {portfolio.work.map((job) => (
              <article key={`${job.company}-${job.period}`} className="ledger-row">
                <div
                  className="font-mono-meta text-[12.5px] sm:whitespace-nowrap"
                  style={{ color: "var(--text-muted)" }}
                >
                  {job.period}
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CompanyMark code={job.monogram} />
                      <h3
                        className="m-0 text-[16px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {job.companyUrl ? (
                          <a
                            href={job.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link"
                          >
                            {job.company} ↗
                          </a>
                        ) : (
                          job.company
                        )}
                      </h3>
                    </div>
                    {job.link && (
                      <a
                        href={job.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-meta muted-link text-[12px]"
                      >
                        {job.link.label}
                      </a>
                    )}
                  </div>

                  <div
                    className="font-mono-meta mt-1 text-[12px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {[job.role, job.employmentType, job.location].filter(Boolean).join(" · ")}
                  </div>

                  <p
                    className="mt-2 mb-2.5 text-[15px] leading-[1.6]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <HighlightText text={job.summary} />
                  </p>

                  <ul
                    className="m-0 list-none space-y-1.5 p-0 text-[14.5px] leading-[1.6]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          className="font-mono-meta select-none"
                          style={{ color: "var(--text-muted)" }}
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>
                          <HighlightText text={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Projects & Systems */}
        <section aria-label="Selected Projects" className="pb-9 sm:pb-11">
          <SectionHeader title="Projects" />
          <div className="space-y-10">
            {featuredProjects.map(renderProject)}
          </div>
          {moreProjects.length > 0 && (
            <details className="mt-8">
              <summary
                className="font-mono-meta cursor-pointer text-[12.5px]"
                style={{ color: "var(--text-muted)" }}
              >
                More projects ({moreProjects.length})
              </summary>
              <div className="mt-8 space-y-10">{moreProjects.map(renderProject)}</div>
            </details>
          )}
        </section>

        {/* Education & Self-Learning */}
        <section aria-label="Education and Self-Learning" className="pb-9 sm:pb-11">
          <SectionHeader title="Education" />
          <div className="space-y-2">
            {portfolio.education.map((edu) => (
              <div key={edu.institution} className="ledger-row">
                <div className="font-mono-meta text-[12.5px]" style={{ color: "var(--text-muted)" }}>
                  {edu.period}
                </div>
                <div className="text-[14.5px]" style={{ color: "var(--text-secondary)" }}>
                  <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                    {edu.institution}
                  </span>{" "}
                  — {edu.degree}
                  {edu.score ? ` · ${edu.score}` : ""}
                </div>
              </div>
            ))}
            <div className="ledger-row pt-2">
              <div className="font-mono-meta text-[12.5px]" style={{ color: "var(--text-muted)" }}>
                Awards
              </div>
              <div className="text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                <HighlightText text={portfolio.awards.slice(0, 2).join(" · ")} />
              </div>
            </div>
            <div className="ledger-row pt-2">
              <div className="font-mono-meta text-[12.5px]" style={{ color: "var(--text-muted)" }}>
                Learned on the web
              </div>
              <div className="font-mono-meta text-[12px] leading-[1.75]" style={{ color: "var(--text-secondary)" }}>
                {portfolio.learning}
              </div>
            </div>
          </div>
        </section>

        {/* 9. Open Source */}
        <section aria-label="Open Source Contributions" className="pb-9 sm:pb-11">
          <SectionHeader title="Open Source" />
          <div className="space-y-8">
            {portfolio.openSource.map((contrib) => (
              <article key={contrib.repo} className="ledger-row">
                <div
                  className="font-mono-meta text-[12.5px] sm:whitespace-nowrap"
                  style={{ color: "var(--text-muted)" }}
                >
                  {contrib.period}
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CompanyMark code="OR" />
                      <h3
                        className="m-0 text-[16px] font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        <a
                          href={contrib.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link"
                        >
                          {contrib.project}
                        </a>
                      </h3>
                      <span
                        className="font-mono-meta text-[12px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {contrib.repo} · {contrib.role}
                      </span>
                    </div>

                    <div className="font-mono-meta flex flex-wrap items-center gap-x-2.5 text-[11.5px]">
                      {contrib.prs.map((pr) => (
                        <a
                          key={pr.href}
                          href={pr.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="muted-link"
                        >
                          {pr.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  <p
                    className="mt-2 mb-2.5 text-[15px] leading-[1.6]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {contrib.summary}
                  </p>

                  <ul
                    className="m-0 list-none space-y-1.5 p-0 text-[14.5px] leading-[1.6]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {contrib.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          className="font-mono-meta select-none"
                          style={{ color: "var(--text-muted)" }}
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>
                          <HighlightText text={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 10. Footer */}
        <footer className="hairline-t pt-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div
              className="font-mono-meta text-[12.5px]"
              style={{ color: "var(--text-primary)" }}
            >
              © 2026 {portfolio.name}
            </div>
            <div
              className="font-mono-meta flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px]"
              style={{ color: "var(--text-muted)" }}
            >
              <Link href="/about" className="muted-link">
                about
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/authors/meet-shah" className="muted-link">
                author
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/contact" className="muted-link">
                contact
              </Link>
              <span aria-hidden="true">·</span>
              <a
                href={portfolio.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="muted-link"
              >
                book 15m ↗
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={portfolio.links.buymeacoffee.href}
                target="_blank"
                rel="noopener noreferrer"
                className="muted-link"
              >
                {portfolio.links.buymeacoffee.label} ↗
              </a>
            </div>
          </div>
        </footer>
      </main>
    </PortfolioShell>
  );
}
