import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(__dirname, "..", "content", "legal");
const routes = new Set([
  "/privacy",
  "/luna-privacy",
  "/face-privacy",
  "/pulse-privacy",
  "/tidde-privacy",
  "/account-deletion",
]);

describe("legal pages (one place for every app)", () => {
  const files = readdirSync(dir).filter((f) => f.endsWith(".md"));

  it("has a text for each app and the deletion page", () => {
    expect(files.sort()).toEqual([
      "account-deletion.md",
      "face-privacy.md",
      "luna-privacy.md",
      "pulse-privacy.md",
      "tidde-privacy.md",
    ]);
  });

  it.each(files)(
    "%s has a body, names the contact address and carries no front matter or placeholder",
    (f) => {
      const text = readFileSync(join(dir, f), "utf8");
      expect(text.length).toBeGreaterThan(1500);
      expect(text).toContain("contact@runink.org");
      expect(text.startsWith("---")).toBe(false);
      expect(text).not.toMatch(/\[(OWNER|COUNSEL)[^\]]*\]/);
    },
  );

  it.each(files)("%s links only to pages that exist", (f) => {
    const text = readFileSync(join(dir, f), "utf8");
    for (const m of text.matchAll(/\]\((\/[^)#\s]*)/g))
      expect(routes.has(m[1] ?? ""), `${f}: ${m[1]}`).toBe(true);
  });
});
