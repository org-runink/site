import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, legalHead } from "@/components/LegalDocument";
import body from "@/content/legal/face-privacy.md?raw";

const title = "FACE privacy policy — RUNINK";
const description = "How the FACE mobile app (org.runink.face) handles your data.";

export const Route = createFileRoute("/face-privacy")({
  staticData: { sitemap: true },
  head: () => legalHead("/face-privacy", title, description),
  component: () => (
    <LegalDocument
      title="FACE privacy policy"
      lead="What the FACE app adds to the general policy: sign-in, camera, microphone and what stays on the phone."
      body={body}
    />
  ),
});
