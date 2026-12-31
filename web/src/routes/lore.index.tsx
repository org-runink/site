import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowUpRight, BookOpen, Download, FileText, ImageDown, PlaySquare } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { formatLoreDate, loreListQuery } from "@/lib/lore";
import { WALLPAPERS, readableSize } from "@/data/wallpapers";

export const Route = createFileRoute("/lore/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Lore — Articles and whitepapers | RUNINK" },
      {
        name: "description",
        content:
          "RUNINK articles and whitepapers on freight claims, cold chain, customs, data governance and accountable AI in logistics.",
      },
      { property: "og:title", content: "Lore — RUNINK articles and whitepapers" },
      {
        property: "og:description",
        content:
          "Practical notes and long-form papers on the operational problems behind logistics losses.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://runink.org/lore" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/lore" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(loreListQuery()),
  errorComponent: ({ error }) => (
    <SubPage crumb="Lore" badge="Knowledge" badgeTone="olive">
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-20">
        <h1 className="font-display font-bold text-4xl text-ink">Lore</h1>
        <p className="mt-4 text-ink-muted">
          {error instanceof Error ? error.message : "Lore is unavailable right now."}
        </p>
      </section>
    </SubPage>
  ),
  notFoundComponent: () => (
    <SubPage crumb="Lore" badge="Knowledge" badgeTone="olive">
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-20">
        <h1 className="font-display font-bold text-4xl text-ink">Not found</h1>
      </section>
    </SubPage>
  ),
  component: Lore,
});

function Lore() {
  const { data } = useSuspenseQuery(loreListQuery());
  const papers = data.filter((e) => e.kind === "whitepaper");
  const posts = data.filter((e) => e.kind === "blog");
  const categories = Array.from(new Set(posts.flatMap((p) => p.categories))).sort();
  const [cat, setCat] = useState<string | null>(null);
  const shown = cat ? posts.filter((p) => p.categories.includes(cat)) : posts;

  return (
    <SubPage crumb="Lore" badge="Knowledge" badgeTone="olive">
      {/* Hero */}
      <section className="relative border-b border-hair grid-backdrop overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-olive/20 via-transparent to-ground pointer-events-none" />
        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive/65 border border-olive-bright/25 font-mono text-xs text-ink mb-5">
              <span className="w-2 h-2 rounded-full bg-olive-bright" />
              RUNINK knowledge
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
              Lore
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              The operational problems behind logistics losses, written down:{" "}
              {posts.length + papers.length === 0
                ? "The publications are not available on this page yet."
                : `${posts.length} articles and ${papers.length} whitepapers on freight claims, cold chain, customs, data governance, and accountable AI.`}
            </p>
          </div>
        </div>
      </section>

      {/* Whitepapers */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair bg-surface/35"
        aria-labelledby="lore-whitepapers"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-10 h-10 rounded-xl bg-amber/65 border border-amber-bright/25 flex items-center justify-center text-ink">
              <FileText size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-amber-bright">
                Long-form papers
              </p>
              <h2
                id="lore-whitepapers"
                className="font-display font-bold text-2xl sm:text-3xl text-ink"
              >
                Whitepapers
              </h2>
            </div>
          </div>

          {papers.length === 0 ? (
            <div className="rounded-2xl bg-surface border border-hair p-6 text-sm text-ink-muted">
              No whitepapers are published on this page yet. Check back soon or{" "}
              <Link
                to="/contact"
                search={{ intent: "information" }}
                className="text-amber-bright underline underline-offset-4 hover:text-ink"
              >
                ask for a briefing
              </Link>
              .
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {papers.map((p) => (
                <Link
                  key={p.slug}
                  to="/lore/$slug"
                  params={{ slug: p.slug }}
                  className="rounded-2xl bg-surface border border-hair hover:border-amber-bright/40 transition-colors p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber via-copper to-olive" />
                  <div>
                    <div className="font-mono text-[11px] text-amber-bright mb-2">
                      Whitepaper{p.categories[0] ? ` · ${p.categories[0]}` : ""}
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink leading-snug">
                      {p.title}
                    </h3>
                    {p.subtitle ? (
                      <p className="mt-3 text-sm italic text-ink-muted border-l-2 border-amber-bright/40 pl-3">
                        “{p.subtitle}”
                      </p>
                    ) : null}
                    {p.description ? (
                      <p className="mt-3 text-sm text-ink-muted leading-relaxed">{p.description}</p>
                    ) : null}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink">
                    <span>Read the paper</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Articles */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair"
        aria-labelledby="lore-blogs"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-olive/65 border border-olive-bright/25 flex items-center justify-center text-ink">
                <BookOpen size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-olive-bright">
                  Field notes
                </p>
                <h2
                  id="lore-blogs"
                  className="font-display font-bold text-2xl sm:text-3xl text-ink"
                >
                  Articles
                </h2>
              </div>
            </div>

            {categories.length > 0 && (
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter articles by topic"
              >
                <button
                  type="button"
                  aria-pressed={cat === null}
                  onClick={() => setCat(null)}
                  className={`px-3 py-1.5 rounded-lg font-semibold text-xs cursor-pointer ${
                    cat === null
                      ? "bg-olive text-ink border border-olive-bright/25"
                      : "bg-surface border border-hair text-ink-muted hover:text-ink"
                  }`}
                >
                  All ({posts.length})
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={cat === c}
                    onClick={() => setCat(c)}
                    className={`px-3 py-1.5 rounded-lg font-semibold text-xs cursor-pointer ${
                      cat === c
                        ? "bg-olive text-ink border border-olive-bright/25"
                        : "bg-surface border border-hair text-ink-muted hover:text-ink"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {shown.length === 0 ? (
            <div className="rounded-2xl bg-surface border border-hair p-6 text-sm text-ink-muted">
              No articles are published on this page yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {shown.map((p) => (
                <Link
                  key={p.slug}
                  to="/lore/$slug"
                  params={{ slug: p.slug }}
                  className="rounded-2xl bg-surface border border-hair hover:border-olive-bright/40 transition-colors p-6 flex flex-col gap-3"
                >
                  <span className="font-mono text-xs text-olive-bright">
                    {formatLoreDate(p.published_at)}
                    {p.categories[0] ? ` · ${p.categories[0]}` : ""}
                  </span>
                  <h3 className="font-display font-bold text-xl text-ink">{p.title}</h3>
                  {p.description ? (
                    <p className="text-sm text-ink-muted leading-relaxed">{p.description}</p>
                  ) : null}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Wallpapers */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair"
        aria-labelledby="lore-wallpapers"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-10 h-10 rounded-xl bg-olive/65 border border-olive-bright/25 flex items-center justify-center text-ink">
              <ImageDown size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-olive-bright">
                For your desk
              </p>
              <h2
                id="lore-wallpapers"
                className="font-display font-bold text-2xl sm:text-3xl text-ink"
              >
                Wallpapers
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WALLPAPERS.map((w) => (
              <figure
                key={w.id}
                className="rounded-2xl bg-surface border border-hair overflow-hidden flex flex-col"
              >
                <img
                  src={w.preview.url}
                  alt={w.title}
                  width={960}
                  height={544}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block border-b border-hair"
                />
                <figcaption className="p-5 flex flex-col gap-3 flex-1">
                  <div>
                    <h3 className="font-display font-bold text-lg text-ink">{w.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">{w.blurb}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {w.width} × {w.height} · JPEG · {readableSize(w.file.size)}
                    </span>
                    <a
                      href={w.file.url}
                      download
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-olive hover:bg-olive/90 border border-olive-bright/25 text-ink font-semibold text-sm transition-colors"
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-surface/40" aria-labelledby="lore-videos">
        <div className="max-w-[1360px] mx-auto">
          <div className="rounded-2xl bg-surface border border-hair p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-amber/65 border border-amber-bright/25 flex items-center justify-center text-ink shrink-0">
                <PlaySquare size={21} aria-hidden="true" />
              </span>
              <div>
                <h2 id="lore-videos" className="font-display font-bold text-xl text-ink">
                  YouTube
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  RUNINK videos will appear here once published.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              search={{ intent: "demo" }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-olive hover:bg-olive/90 border border-olive-bright/25 text-ink font-semibold text-xs sm:text-sm transition-colors self-start sm:self-auto"
            >
              <span>Ask for a walkthrough</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SubPage>
  );
}
