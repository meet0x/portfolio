import { FilmPlayer } from "@/components/FilmPlayer";
import { buildFilmJsonLd } from "@/lib/film";

export function FilmSection() {
  return (
    <section aria-label="Film" className="pb-9 sm:pb-11">
      <div className="hairline-b mb-7 flex items-baseline justify-between gap-4 pb-2.5">
        <h2
          className="font-mono-meta m-0 text-[12px] font-medium uppercase tracking-[0.08em]"
          style={{ color: "var(--text-muted)" }}
        >
          Film
        </h2>
      </div>
      <FilmPlayer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFilmJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
