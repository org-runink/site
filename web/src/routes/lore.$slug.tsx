import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { RuninkLauncher } from "@/components/assistant/RuninkChatbot";
import { loreEntryQuery, formatLoreDate } from "@/lib/lore";

export const Route = createFileRoute("/lore/$slug")({
  staticData: { sitemap: true },
  loader: async ({ context, params }) => {
    const entry = await context.queryClient.ensureQueryData(loreEntryQuery(params.slug));
    if (!entry) throw notFound();
    return { title: entry.title, description: entry.description, kind: entry.kind, publishedAt: entry.published_at };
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
          ...(loaderData.publishedAt ? [{ property: "article:published_time", content: loaderData.publishedAt }] : []),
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
                { "@type": "ListItem", position: 2, name: loaderData.title, item: `https://runink.org/lore/${params.slug}` },
              ],
            }),
          },
        ]
      : [],
  }),
  errorComponent: ({ error }) => (
    <SubPage><section className="sub-hero"><h1>Lore</h1><p className="sub-copy">{error instanceof Error ? error.message : "Unavailable right now."}</p></section></SubPage>
  ),
  notFoundComponent: () => (
    <SubPage><section className="sub-hero"><h1>Publication not found</h1><Link to="/lore">Back to Lore</Link></section></SubPage>
  ),
  component: LoreArticle,
});

function LoreArticle() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(loreEntryQuery(slug));
  if (!data) return null;
  return (
    <>
    <SubPage>
      <article className="lore-article">
        <Link to="/lore" className="lore-back"><ArrowLeft size={14} /> All of Lore</Link>
        <p className="eyebrow">{data.kind === "whitepaper" ? "Whitepaper" : "Article"}{data.published_at ? ` · ${formatLoreDate(data.published_at)}` : ""}</p>
        <h1>{data.title}</h1>
        {data.subtitle ? <p className="sub-lead">{data.subtitle}</p> : data.description ? <p className="sub-lead">{data.description}</p> : null}
        <div className="lore-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.body}</ReactMarkdown>
        </div>
        <div className="lore-cta">
          <p>Bring one lane, one claim, or one month of invoices — we walk that example end to end.</p>
          <Link to="/contact" search={{}} className="sub-btn">Request a demo</Link>
        </div>
      </article>
    </SubPage>
    <RuninkLauncher />
    </>
  );
}
