import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { formatLoreDate, loreEntryQuery } from "@/lib/lore";

export const Route = createFileRoute("/lore/$slug")({
  staticData: { sitemap: true },
  loader: async ({ context, params }) => {
    const entry = await context.queryClient.ensureQueryData(loreEntryQuery(params.slug));
    if (!entry) throw notFound();
    return {
      title: entry.title,
      description: entry.description,
      kind: entry.kind,
      publishedAt: entry.published_at,
    };
  },
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | RUNINK Lore` },
          { name: "description", content: loaderData.description ?? "" },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.description ?? "" },
          { property: "og:type", content: "article" },
          { property: "og:url", content: `https://runink.org/lore/${params.slug}` },
          ...(loaderData.publishedAt
            ? [{ property: "article:published_time", content: loaderData.publishedAt }]
            : []),
        ]
      : [{ title: "Lore | RUNINK" }, { name: "robots", content: "noindex" }],
    links: loaderData ? [{ rel: "canonical", href: `https://runink.org/lore/${params.slug}` }] : [],
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: loaderData.title,
              ...(loaderData.description ? { description: loaderData.description } : {}),
              ...(loaderData.publishedAt ? { datePublished: loaderData.publishedAt } : {}),
              url: `https://runink.org/lore/${params.slug}`,
              author: { "@type": "Organization", name: "Runink" },
              publisher: { "@type": "Organization", name: "Runink", url: "https://runink.org" },
            }),
          },
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Lore", item: "https://runink.org/lore" },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: loaderData.title,
                  item: `https://runink.org/lore/${params.slug}`,
                },
              ],
            }),
          },
        ]
      : [],
  }),
  errorComponent: ({ error }) => (
    <SubPage crumb="Lore · Article" backTo="/lore" backLabel="All of Lore" badge="Lore Reader">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <h1 className="font-display font-bold text-3xl text-ink">Lore</h1>
        <p className="mt-4 text-ink-muted">
          {error instanceof Error ? error.message : "Unavailable right now."}
        </p>
      </section>
    </SubPage>
  ),
  notFoundComponent: () => (
    <SubPage crumb="Lore · Article" backTo="/lore" backLabel="All of Lore" badge="Lore Reader">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <h1 className="font-display font-bold text-3xl text-ink">Publication not found</h1>
        <Link
          to="/lore"
          className="mt-4 inline-flex items-center gap-1.5 text-amber-bright underline underline-offset-4"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Lore</span>
        </Link>
      </section>
    </SubPage>
  ),
  component: LoreArticle,
});

function LoreArticle() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(loreEntryQuery(slug));
  if (!data) return null;

  return (
    <SubPage crumb="Lore · Article" backTo="/lore" backLabel="All of Lore" badge="Lore Reader">
      <article className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/lore"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink transition-colors mb-6"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All of Lore</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-2.5 py-1 rounded-full bg-amber/65 border border-amber-bright/25 font-mono text-xs text-ink">
              {data.kind === "whitepaper" ? "Whitepaper" : "Article"}
            </span>
            {data.published_at && (
              <span className="font-mono text-xs text-olive-bright">
                {formatLoreDate(data.published_at)}
                {data.categories[0] ? ` · ${data.categories[0]}` : ""}
              </span>
            )}
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
            {data.title}
          </h1>

          {data.subtitle ? (
            <p className="mt-5 text-base sm:text-xl text-ink-muted leading-relaxed">
              {data.subtitle}
            </p>
          ) : data.description ? (
            <p className="mt-5 text-base sm:text-xl text-ink-muted leading-relaxed">
              {data.description}
            </p>
          ) : null}

          <div className="mt-10 pt-8 border-t border-hair legal-prose text-base">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.body}</ReactMarkdown>
          </div>

          <div className="mt-12 rounded-2xl bg-surface border border-olive-bright/30 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber via-copper to-olive" />
            <p className="text-sm sm:text-base text-ink font-medium leading-relaxed max-w-xl">
              Bring one lane, one claim, or one month of invoices — we walk that example end to end.
            </p>
            <Link
              to="/contact"
              search={{}}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber hover:bg-amber-deep text-ink border border-amber-bright/25 font-semibold text-sm shrink-0 transition-colors"
            >
              <span>Request a demo</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </SubPage>
  );
}
