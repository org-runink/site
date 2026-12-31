import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, legalHead } from "@/components/LegalDocument";
import body from "@/content/legal/account-deletion.md?raw";

const title = "Delete your account — RUNINK";
const description =
  "How to ask Runink to delete your account and the data tied to it, for each Runink app.";

export const Route = createFileRoute("/account-deletion")({
  staticData: { sitemap: true },
  head: () => legalHead("/account-deletion", title, description),
  component: () => (
    <LegalDocument
      title="Delete your account"
      lead="How to ask Runink to delete your account and the data tied to it, for each app."
      body={body}
    />
  ),
});
