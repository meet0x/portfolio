import { ImageResponse } from "next/og";
import { contributions, portfolio } from "@/data/portfolio";

export const runtime = "nodejs";
export const alt = `${portfolio.name} — ${portfolio.roleLine}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const statusLine = portfolio.locationFull;
  const subtitleLine = `${portfolio.roleLine}. I build modules and systems that compound.`;
  const statsLine = `${contributions.totalContributions} contributions · ${contributions.activeDays} active days · ${contributions.longestStreak}d streak`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#FAF9F6",
          color: "#161615",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid rgba(22, 22, 21, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(22, 22, 21, 0.14)",
            paddingBottom: "20px",
            fontSize: "20px",
            color: "#767670",
          }}
        >
          <div style={{ display: "flex" }}>{portfolio.links.website.label}</div>
          <div style={{ display: "flex" }}>{statusLine}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "72px",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#161615",
            }}
          >
            {portfolio.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              lineHeight: 1.45,
              color: "#3F3F3C",
              maxWidth: "960px",
            }}
          >
            {subtitleLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(22, 22, 21, 0.14)",
            paddingTop: "20px",
            fontSize: "20px",
            color: "#767670",
          }}
        >
          <div style={{ display: "flex" }}>{statsLine}</div>
          <div style={{ display: "flex" }}>{portfolio.links.github.label}</div>
        </div>
      </div>
    ),
    size
  );
}
