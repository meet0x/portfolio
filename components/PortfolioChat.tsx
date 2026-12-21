"use client";

import { useEffect, useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";
import type { VisitorRole } from "@/lib/chat-engine";

interface UiMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const ROLE_OPTIONS: { id: Exclude<VisitorRole, null>; label: string }[] = [
  { id: "recruiter", label: "Recruiter" },
  { id: "engineer", label: "Engineer" },
  { id: "founder", label: "Founder / Ops" },
];

const QUICK_PROMPTS = [
  "Why hire Meet for an AI / SWE role?",
  "Pitch Meet for Technical Ops & Consulting",
  "Walk through FinVerify, DRISHYA & Shinde Roadlines",
  "Share availability and book a call",
];

function renderInlineFormatted(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="ledger-highlight">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link"
        >
          {linkMatch[1]} ↗
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function RichReply({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-1.5 text-[13.5px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith("- ") || trimmed.startsWith("• ")) {
          return (
            <div key={i} className="flex gap-2">
              <span className="font-mono-meta select-none" style={{ color: "var(--text-muted)" }} aria-hidden="true">
                —
              </span>
              <span>{renderInlineFormatted(trimmed.slice(2))}</span>
            </div>
          );
        }
        return (
          <p key={i} className="m-0">
            {renderInlineFormatted(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

export function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [visitorRole, setVisitorRole] = useState<VisitorRole>(null);
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendMessage = async (text: string, roleOverride?: VisitorRole) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: UiMessage = {
      id: `${Date.now()}-u`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          visitorRole: roleOverride ?? visitorRole,
        }),
      });

      if (!res.ok) {
        throw new Error(`Chat HTTP ${res.status}`);
      }

      const data = (await res.json()) as {
        message?: string;
        detectedRole?: VisitorRole;
      };

      if (data.detectedRole && !visitorRole) {
        setVisitorRole(data.detectedRole);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-a`,
          role: "assistant",
          content:
            data.message ||
            `Reach ${portfolio.name} directly at ${portfolio.email} or book a [15-min call](${portfolio.calendlyUrl}).`,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-e`,
          role: "assistant",
          content: `Connection interrupted. You can still email **${portfolio.email}** or book a [15-min call](${portfolio.calendlyUrl}).`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const selectVisitorRole = (role: Exclude<VisitorRole, null>) => {
    setVisitorRole(role);
    if (messages.length > 0) {
      return;
    }
    const seedPrompt: Record<Exclude<VisitorRole, null>, string> = {
      recruiter: "I'm a recruiter evaluating Meet—give me the high-impact pitch and metrics.",
      engineer: "I'm an engineer—walk me through Meet's strongest system architecture work.",
      founder: "I'm a founder/ops lead—how does Meet combine engineering with business operations?",
    };
    void sendMessage(seedPrompt[role], role);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open AI recruiter pitch assistant"
          className="hairline-box font-mono-meta flex cursor-pointer items-center gap-2.5 px-3.5 py-2 text-[12px] transition-colors duration-200"
          style={{
            backgroundColor: "var(--bg)",
            color: "var(--text-primary)",
            borderColor: "var(--border-strong)",
          }}
        >
          <span
            className="inline-block h-[6px] w-[6px] rounded-full"
            style={{ backgroundColor: "var(--dot)" }}
            aria-hidden="true"
          />
          <span>Ask AI · Pitch Meet</span>
        </button>
      ) : (
        <section
          role="dialog"
          aria-label="Meet Shah AI Assistant"
          className="hairline-box flex w-[calc(100vw-32px)] max-w-[400px] flex-col"
          style={{
            backgroundColor: "var(--bg)",
            borderColor: "var(--border-strong)",
            height: "min(540px, 78dvh)",
          }}
        >
          {/* Header */}
          <div className="hairline-b flex items-center justify-between gap-2 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-[6px] w-[6px] rounded-full"
                style={{ backgroundColor: "var(--dot)" }}
                aria-hidden="true"
              />
              <span
                className="font-mono-meta text-[12px] font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {portfolio.name} · AI Brief
              </span>
            </div>

            <div className="font-mono-meta flex items-center gap-3 text-[11px]">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setVisitorRole(null);
                  }}
                  className="cursor-pointer border-0 bg-transparent p-0"
                  style={{ color: "var(--text-muted)" }}
                >
                  reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="cursor-pointer border-0 bg-transparent p-0"
                style={{ color: "var(--text-muted)" }}
              >
                close [esc]
              </button>
            </div>
          </div>

          {/* Visitor role bar + quick hiring links */}
          <div
            className="hairline-b font-mono-meta flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <span>mode:</span>
              {ROLE_OPTIONS.map((opt) => {
                const active = visitorRole === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectVisitorRole(opt.id)}
                    className="hairline-box cursor-pointer px-2 py-0.5 transition-colors duration-150"
                    style={{
                      backgroundColor: active ? "var(--hover)" : "transparent",
                      color: active ? "var(--text-primary)" : "var(--text-muted)",
                      borderColor: active ? "var(--border-strong)" : "var(--border)",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={portfolio.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="muted-link"
              >
                15m call ↗
              </a>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto px-3.5 py-3.5">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <p
                  className="m-0 text-[13.5px] leading-[1.6]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Paste a role, job requirement, or question—I&apos;ll pitch{" "}
                  <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                    {portfolio.name}
                  </span>{" "}
                  with exact systems, metrics, and links tailored to what you&apos;re hiring for.
                </p>

                <div className="space-y-1.5 pt-1">
                  <div
                    className="font-mono-meta text-[11px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Quick pitches:
                  </div>
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="hairline-box font-mono-meta block w-full cursor-pointer bg-transparent px-2.5 py-1.5 text-left text-[11.5px] transition-colors duration-150"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      → {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="space-y-1">
                  <div
                    className="font-mono-meta text-[10.5px] uppercase tracking-[0.06em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {msg.role === "user" ? "You" : "Meet · AI"}
                  </div>
                  {msg.role === "user" ? (
                    <p
                      className="m-0 text-[13.5px] leading-[1.55]"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {msg.content}
                    </p>
                  ) : (
                    <RichReply content={msg.content} />
                  )}
                </div>
              ))
            )}

            {loading && (
              <div
                className="font-mono-meta text-[11.5px]"
                style={{ color: "var(--text-muted)" }}
              >
                drafting brief…
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="hairline-t flex items-center gap-2 px-3 py-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Meet or paste a role..."
              aria-label="Ask about Meet or paste a role"
              className="min-w-0 flex-1 border-0 bg-transparent text-[13.5px] outline-none"
              style={{ color: "var(--text-primary)" }}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="hairline-box font-mono-meta cursor-pointer bg-transparent px-2.5 py-1 text-[11.5px] disabled:cursor-not-allowed disabled:opacity-40"
              style={{
                color: "var(--text-primary)",
                borderColor: "var(--border-strong)",
              }}
            >
              send ↗
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
