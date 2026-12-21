"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";

type DrawerKey = "skills" | "toolkit" | null;

export function HeroDrawer() {
  const [open, setOpen] = useState<DrawerKey>(null);

  const toggle = (key: Exclude<DrawerKey, null>) => {
    setOpen((prev) => (prev === key ? null : key));
  };

  return (
    <div className="mt-4">
      <div className="font-mono-meta flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px]">
        <button
          type="button"
          onClick={() => toggle("skills")}
          aria-expanded={open === "skills"}
          className="cursor-pointer border-0 bg-transparent p-0 transition-colors duration-200"
          style={{
            color: open === "skills" ? "var(--text-primary)" : "var(--text-muted)",
            textDecoration: "underline",
            textDecorationColor:
              open === "skills" ? "var(--text-primary)" : "var(--border-strong)",
            textUnderlineOffset: "3px",
          }}
        >
          · skills
        </button>

        <span style={{ color: "var(--text-muted)" }} aria-hidden="true">
          ·
        </span>

        <button
          type="button"
          onClick={() => toggle("toolkit")}
          aria-expanded={open === "toolkit"}
          className="cursor-pointer border-0 bg-transparent p-0 transition-colors duration-200"
          style={{
            color: open === "toolkit" ? "var(--text-primary)" : "var(--text-muted)",
            textDecoration: "underline",
            textDecorationColor:
              open === "toolkit" ? "var(--text-primary)" : "var(--border-strong)",
            textUnderlineOffset: "3px",
          }}
        >
          toolkit
        </button>

        <span style={{ color: "var(--text-muted)" }} aria-hidden="true">
          ·
        </span>

        <a
          href={portfolio.calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="muted-link"
          style={{
            color: "var(--text-muted)",
            textDecorationColor: "var(--border-strong)",
          }}
        >
          book 15m call ↗
        </a>
      </div>

      {open === "skills" && (
        <div
          className="hairline-box mt-4 p-4 sm:p-5"
          role="region"
          aria-label="Skills, Education, and Credentials"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em]" style={{ color: "var(--text-muted)" }}>
              Capabilities & Credentials
            </span>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="font-mono-meta cursor-pointer border-0 bg-transparent p-0 text-[11px]"
              style={{ color: "var(--text-muted)" }}
            >
              close [esc]
            </button>
          </div>

          <div className="space-y-2.5 text-[13.5px]">
            {portfolio.skills.map((group) => (
              <div key={group.category} className="ledger-row">
                <div className="font-mono-meta text-[12px]" style={{ color: "var(--text-muted)" }}>
                  {group.category}
                </div>
                <div className="font-mono-meta text-[12px]" style={{ color: "var(--text-secondary)" }}>
                  {group.items.join(" · ")}
                </div>
              </div>
            ))}
          </div>

          <div className="hairline-t mt-4 pt-3 space-y-2">
            {portfolio.education.map((edu) => (
              <div key={edu.institution} className="ledger-row">
                <div className="font-mono-meta text-[12px]" style={{ color: "var(--text-muted)" }}>
                  {edu.period}
                </div>
                <div className="text-[13px]">
                  <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                    {edu.institution}
                  </span>{" "}
                  <span className="font-mono-meta text-[12px]" style={{ color: "var(--text-muted)" }}>
                    — {edu.degree}{edu.score ? ` · ${edu.score}` : ""}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="hairline-t mt-3 pt-3">
            <div className="font-mono-meta mb-1.5 text-[11px]" style={{ color: "var(--text-muted)" }}>
              Selected Simulations & Certifications
            </div>
            <div className="font-mono-meta text-[11.5px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {portfolio.certifications
                .map((c) => `${c.name} (${c.issuer}, ${c.year})`)
                .join(" · ")}
            </div>
          </div>
        </div>
      )}

      {open === "toolkit" && (
        <div
          className="hairline-box mt-4 p-4 sm:p-5"
          role="region"
          aria-label="Engineering Toolkit"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em]" style={{ color: "var(--text-muted)" }}>
              Primary Stack & Tooling
            </span>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="font-mono-meta cursor-pointer border-0 bg-transparent p-0 text-[11px]"
              style={{ color: "var(--text-muted)" }}
            >
              close
            </button>
          </div>
          <div className="space-y-2">
            {portfolio.toolkit.map((item) => (
              <div key={item.label} className="ledger-row">
                <div className="font-mono-meta text-[12px]" style={{ color: "var(--text-muted)" }}>
                  {item.label}
                </div>
                <div className="font-mono-meta text-[12px]" style={{ color: "var(--text-secondary)" }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
