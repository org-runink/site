import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { BookOpen, FileText, Youtube, ArrowUpRight } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { RuninkLauncher } from "@/components/assistant/RuninkChatbot";
import { loreListQuery, formatLoreDate } from "@/lib/lore";

export const Route = createFileRoute("/lore/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Lore — Articles and whitepapers | RUNINK" },
      { name: "description", content: "RUNINK articles and whitepapers on freight claims, cold chain, customs, data governance and accountable AI in logistics." },
      { property: "og:title", content: "Lore — RUNINK articles and whitepapers" },
      { property: "og:description", content: "Practical notes and long-form papers on the operational problems behind logistics losses." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://runink.org/lore" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/lore" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(loreListQuery()),
  errorComponent: ({ error }) => (
    <SubPage><section className="sub-hero"><h1>Lore</h1><p className="sub-copy">{error instanceof Error ? error.message : "Lore is unavailable right now."}</p></section></SubPage>
  ),
  notFoundComponent: () => <SubPage><section className="sub-hero"><h1>Not found</h1></section></SubPage>,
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
    <>
    <SubPage>
      <section className="sub-hero">
        <p className="eyebrow">RUNINK knowledge</p>
        <h1>Lore</h1>
        <p className="sub-lead">The operational problems behind logistics losses, written down: {posts.length + papers.length === 0 ? "The publications are not available on this page yet." : `${posts.length} articles and ${papers.length} whitepapers.`}</p>
      </section>

      <section className="sub-section" aria-labelledby="lore-whitepapers">
        <FileText className="mb-4 text-primary" size={32} aria-hidden="true" />
        <h2 id="lore-whitepapers">Whitepapers</h2>
        <div className="lore-grid lore-grid--papers">
          {papers.map((p) => (
            <Link key={p.slug} to="/lore/$slug" params={{ slug: p.slug }} className="lore-card lore-card--paper">
              <span className="lore-meta">Whitepaper{p.categories[0] ? ` · ${p.categories[0]}` : ""}</span>
              <h3>{p.title}</h3>
              {p.subtitle ? <p className="lore-quote">“{p.subtitle}”</p> : null}
              <p>{p.description}</p>
              <span className="lore-more">Read the paper <ArrowUpRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sub-section" aria-labelledby="lore-blogs">
        <BookOpen className="mb-4 text-primary" size={32} aria-hidden="true" />
        <h2 id="lore-blogs">Articles</h2>
        <div className="lore-filters" role="group" aria-label="Filter articles by topic">
          <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)}>All ({posts.length})</button>
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="lore-grid">
          {shown.map((p) => (
            <Link key={p.slug} to="/lore/$slug" params={{ slug: p.slug }} className="lore-card">
              <span className="lore-meta">{formatLoreDate(p.published_at)}{p.categories[0] ? ` · ${p.categories[0]}` : ""}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="sub-section" aria-labelledby="lore-videos">
        <Youtube className="mb-4 text-primary" size={32} aria-hidden="true" />
        <h2 id="lore-videos">YouTube</h2>
        <p className="sub-copy">RUNINK videos will appear here once published.</p>
      </section>
    </SubPage>
    <RuninkLauncher />
    </>
  );
}
