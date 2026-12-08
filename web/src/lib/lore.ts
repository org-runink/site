import { queryOptions } from "@tanstack/react-query";

export type LoreKind = "blog" | "whitepaper";

export interface LoreSummary {
  slug: string;
  kind: LoreKind;
  title: string;
  subtitle: string | null;
  description: string | null;
  published_at: string | null;
  categories: string[];
}

export interface LoreEntry extends LoreSummary {
  tags: string[];
  body: string;
}

// The publications lived in a hosted database that this static site does not use. The list is
// empty until they are moved into files in this repository (owner decision: from where); the
// pages say so plainly instead of failing.
const ENTRIES: LoreEntry[] = [];

export const loreListQuery = () =>
  queryOptions({
    queryKey: ["lore", "list"],
    queryFn: async (): Promise<LoreSummary[]> => ENTRIES,
  });

export const loreEntryQuery = (slug: string) =>
  queryOptions({
    queryKey: ["lore", "entry", slug],
    queryFn: async (): Promise<LoreEntry | null> => ENTRIES.find((e) => e.slug === slug) ?? null,
  });

export function formatLoreDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
