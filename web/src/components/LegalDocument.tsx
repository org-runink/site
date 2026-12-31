import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";

// Shared legal document renderer for /face-privacy, /tidde-privacy, /luna-privacy, /pulse-privacy,
// and /account-deletion, matching the dark architectural palette.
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

export function LegalDocument({
  title,
  lead,
  body,
}: {
  title: string;
  lead: string;
  body: string;
}) {
  return (
    <SubPage crumb="Legal & Privacy" badge="Policy" badgeTone="olive">
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/privacy"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink transition-colors mb-6"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Privacy &amp; Cookie Policy</span>
          </Link>
          <div className="mb-10 pb-8 border-b border-hair">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive/65 border border-olive-bright/25 font-mono text-xs text-ink mb-4">
              <span className="w-2 h-2 rounded-full bg-olive-bright" />
              Legal
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">{lead}</p>
          </div>
          <div className="rounded-2xl bg-surface border border-hair p-6 sm:p-10 legal-prose text-sm sm:text-base">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
          </div>
        </div>
      </section>
    </SubPage>
  );
}
