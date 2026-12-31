import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { partners } from "@/data/site";
import { PartnerCarousel } from "@/components/PartnerCarousel";

describe("partners", () => {
  it("lists exactly the four owner-approved partners, in order", () => {
    expect(partners.map((p) => p.name)).toEqual([
      "Google Cloud",
      "Amazon Web Services",
      "Snowflake",
      "Databricks",
    ]);
  });

  it("serves every logo from /images/partners/ as a non-empty file under public", () => {
    for (const p of partners) {
      expect(p.logo.startsWith("/images/partners/")).toBe(true);
      const file = resolve(__dirname, "../../public", p.logo.slice(1));
      expect(existsSync(file)).toBe(true);
      expect(statSync(file).size).toBeGreaterThan(0);
    }
  });
});

describe("PartnerCarousel", () => {
  it("renders the loop copy aria-hidden, with alt text on every logo", () => {
    const html = renderToStaticMarkup(createElement(PartnerCarousel, { partners }));
    expect(html.match(/<ul class="partner-set"/g)).toHaveLength(1);
    expect(html.match(/<ul class="partner-set partner-set-copy" aria-hidden="true"/g)).toHaveLength(
      1,
    );
    for (const p of partners) expect(html.split(`alt="${p.name} logo"`)).toHaveLength(3);
    expect(html).not.toMatch(/<(a|button)\b/);
  });

  it("renders a still, single set when there are fewer than three partners", () => {
    const html = renderToStaticMarkup(
      createElement(PartnerCarousel, { partners: partners.slice(0, 2) }),
    );
    expect(html).toContain("partner-marquee-static");
    expect(html).not.toContain("partner-set-copy");
  });
});
