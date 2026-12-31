import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, legalHead } from "@/components/LegalDocument";
import body from "@/content/legal/luna-privacy.md?raw";

const title = "Luna privacy policy — RUNINK";
const description = "How the Luna mobile app (org.runink.luna) handles your data.";

export const Route = createFileRoute("/luna-privacy")({
  staticData: { sitemap: true },
  head: () => legalHead("/luna-privacy", title, description),
  component: () => (
    <LegalDocument
      title="Luna privacy policy"
      lead="What the Luna app collects, where it goes and how to have it deleted."
      body={body}
    />
  ),
});
