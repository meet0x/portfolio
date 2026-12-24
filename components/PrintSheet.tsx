"use client";

import { useEffect, useRef } from "react";

const SRC = "/sheet/sheet.v1.html";
const PRINT_TITLE = "Meet Shah - AI Engineer";

/** Holds the one-page sheet shown by the print stylesheet. Never visible on screen. */
export function PrintSheet() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let started = false;
    let title = "";

    const load = async () => {
      if (started) return;
      started = true;
      try {
        const res = await fetch(SRC, { priority: "low" });
        if (!res.ok || !ref.current) return;
        ref.current.innerHTML = await res.text();
        await Promise.all([
          document.fonts.load("400 10px Sheet"),
          document.fonts.load("600 10px Sheet"),
        ]);
        document.documentElement.dataset.sheet = "ready";
      } catch {
        started = false;
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Control" || e.key === "Meta") void load();
    };
    const before = () => {
      title = document.title;
      document.title = PRINT_TITLE;
    };
    const after = () => {
      if (title) document.title = title;
    };

    const timer = window.setTimeout(load, 2500);
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  return <div ref={ref} className="print-sheet" aria-hidden="true" />;
}
