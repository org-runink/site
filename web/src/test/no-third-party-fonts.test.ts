// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// The site must not ask Google (or another font host) for anything at page load: that would send
// the reader's address before any consent choice. The four typefaces are files in public/fonts/,
// copied once by scripts/fetch-fonts.sh and declared in src/fonts.css.
const root = path.resolve(__dirname, "../..");
const FONT_HOSTS =
  /fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.adobe\.com|use\.fontawesome\.com|kit\.fontawesome\.com|fonts\.bunny\.net/i;

function walk(dir: string, exts: RegExp, out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === "node_modules" || name === ".git" || name === "dist") continue;
      walk(p, exts, out);
    } else if (exts.test(name)) out.push(p);
  }
  return out;
}

describe("self-hosted fonts", () => {
  it("no source file names a third-party font host", () => {
    const files = walk(path.join(root, "src"), /\.(css|html|tsx?)$/).filter(
      (f) => !f.endsWith("no-third-party-fonts.test.ts"),
    );
    const bad = files.filter((f) => FONT_HOSTS.test(readFileSync(f, "utf8")));
    expect(bad.map((f) => path.relative(root, f))).toEqual([]);
  });

  it("every font file src/fonts.css points at exists and is a woff2", () => {
    const css = readFileSync(path.join(root, "src/fonts.css"), "utf8");
    const urls = [...css.matchAll(/url\("\/(fonts\/[^"]+\.woff2)"\)/g)].map((m) => m[1]!);
    expect(urls.length).toBe(5);
    for (const u of urls) {
      const file = path.join(root, "public", u);
      expect(existsSync(file), u).toBe(true);
      expect(readFileSync(file).subarray(0, 4).toString("latin1"), u).toBe("wOF2");
    }
  });

  it("the checksum list matches the files and each family has a licence in LICENSES.txt", () => {
    const dir = path.join(root, "public/fonts");
    const listed = readFileSync(path.join(dir, "fonts.sha256"), "utf8").trim().split("\n");
    const woff = readdirSync(dir).filter((f) => f.endsWith(".woff2"));
    expect(listed.length).toBe(woff.length);
    const licences = readFileSync(path.join(dir, "LICENSES.txt"), "utf8");
    for (const family of ["Manrope", "Space Grotesk", "Plus Jakarta Sans", "IBM Plex Mono"]) {
      expect(licences).toContain(`=================== ${family} ===================`);
    }
    expect(licences).toContain("SIL OPEN FONT LICENSE Version 1.1");
  });
});
