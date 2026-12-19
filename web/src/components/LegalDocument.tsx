import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SubPage } from "@/components/SiteChrome";

// One place for every app's legal text (owner order, 19 Dec 2026). The text lives as markdown in
// src/content/legal and is shown the same way on every page, under the same chrome as /privacy.
export function legalHead(path: string, title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `https://runink.org${path}` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `https://runink.org${path}` }],
  };
}

export function LegalDocument({ title, lead, body }: { title: string; lead: string; body: string }) {
  return (
    <SubPage>
      <section className="sub-hero">
        <p className="eyebrow">Legal</p>
        <h1>{title}</h1>
        <p className="sub-lead">{lead}</p>
      </section>
      <section className="sub-section legal-text">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
      </section>
    </SubPage>
  );
}
