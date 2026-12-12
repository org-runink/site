// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The site is served either at the root of runink.org or under /site/ (the project address), and
// the build bakes the base path into every URL. These tests pin the two things in the source that once left the
// project address blank: the home page being masked by the single-page shell, and a favicon written as
// a root path. (The GitHub Pages deploy workflow was removed on 2026-12-10; publishing is owned elsewhere, so nothing here reads it.)

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), "utf8");

describe("serving base", () => {
  it("renders the single-page shell from its own path, so / is prerendered as the home page", () => {
    const config = read("../../vite.config.ts");
    expect(config).toMatch(/spa:\s*\{[^}]*maskPath:\s*"\/app-shell"/);
    expect(config).not.toMatch(/maskPath:\s*"\/"/);
    expect(read("../routes/app-shell.tsx")).toContain('createFileRoute("/app-shell")');
  });

  it("writes the favicon under the base path", () => {
    const root = read("../routes/__root.tsx");
    expect(root).toContain("${import.meta.env.BASE_URL}favicon.png");
    expect(root).not.toMatch(/href:\s*"\/favicon\.png"/);
  });
});
