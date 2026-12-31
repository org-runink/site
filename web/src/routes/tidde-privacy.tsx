import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, legalHead } from "@/components/LegalDocument";
import body from "@/content/legal/tidde-privacy.md?raw";

const title = "Runink TIDDE privacy policy — RUNINK";
const description =
  "How the Runink TIDDE console and its Android app (org.runink.tide) handle your data.";

export const Route = createFileRoute("/tidde-privacy")({
  staticData: { sitemap: true },
  head: () => legalHead("/tidde-privacy", title, description),
  component: () => (
    <LegalDocument
      title="Runink TIDDE privacy policy"
      lead="What the TIDDE console and its Android app collect, and why."
      body={body}
    />
  ),
});
