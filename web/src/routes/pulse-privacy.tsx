import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, legalHead } from "@/components/LegalDocument";
import body from "@/content/legal/pulse-privacy.md?raw";

const title = "PULSE privacy policy — RUNINK";
const description = "How the PULSE app (org.runink.pulse) handles your data.";

export const Route = createFileRoute("/pulse-privacy")({
  staticData: { sitemap: true },
  head: () => legalHead("/pulse-privacy", title, description),
  component: () => (
    <LegalDocument
      title="PULSE privacy policy"
      lead="What the PULSE app and its backend collect, and why."
      body={body}
    />
  ),
});
