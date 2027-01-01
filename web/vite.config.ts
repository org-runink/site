// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The build, composed from the plugins themselves (same shape as the documentation site).
//
// It replaces a bundled third-party build preset that defaulted the output to a hosted worker.
// We publish static files, so that preset was the one thing we could not keep. Everything it did
// is below, in the open. Plugin order matters: tsConfigPaths first so the `@` alias resolves for
// every plugin after it, tanstackStart before viteReact.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Where the site is served. GitHub Pages serves a project at https://org-runink.github.io/<repo>/,
// a SUBPATH; a custom domain serves it at the root. SITE_BASE carries the choice so it is not
// welded into the build: set SITE_BASE=/ the day runink.org points here. src/router.tsx reads the
// same value back through import.meta.env.BASE_URL, so the router and the assets cannot disagree.
const BASE = process.env["SITE_BASE"] ?? "/site/";

// The pictures. Components import `x.asset.json` descriptors (a file name and a size) and read
// `.url`. Here the url is resolved to public/images/<original_filename> under the base path, so the
// pictures are files in this repository, served with the page, and nothing points at a builder's
// storage. scripts/fetch-images.sh fills public/images; scripts/check-images.sh fails the build when
// a referenced picture is missing.
function assetDescriptors(): Plugin {
  return {
    name: "runink-asset-descriptors",
    enforce: "pre",
    resolveId(source, importer) {
      if (source.endsWith(".runink-asset.js") || !source.endsWith(".asset.json")) return null;
      return this.resolve(source, importer, { skipSelf: true }).then((r) =>
        r ? (r.id.endsWith(".runink-asset.js") ? r.id : `${r.id}.runink-asset.js`) : null,
      );
    },
    load(id) {
      if (!id.endsWith(".asset.json.runink-asset.js")) return null;
      const file = id.slice(0, -".runink-asset.js".length);
      const d = JSON.parse(readFileSync(file, "utf8")) as {
        original_filename: string;
        size?: number;
      };
      // `size` rides along so a page can state a download size without anybody typing a number
      // by hand that then goes stale the next time the file is replaced.
      return `export default ${JSON.stringify({
        url: `${BASE}images/${d.original_filename}`,
        name: d.original_filename,
        original_filename: d.original_filename,
        size: d.size ?? 0,
      })};`;
    },
  };
}

// Pictures a page references that are not files in public/images/ for this build. src/images.ts reads
// the list so a page can leave a figure out instead of showing a broken image (two screenshots are
// held out of git until the owner has reviewed them).
function missingImages(): string[] {
  const missing: string[] = [];
  for (const f of readdirSync("src/assets")) {
    if (!f.endsWith(".asset.json")) continue;
    const d = JSON.parse(readFileSync(`src/assets/${f}`, "utf8")) as { original_filename?: string };
    if (d.original_filename && !existsSync(`public/images/${d.original_filename}`))
      missing.push(d.original_filename);
  }
  return missing;
}

/**
 * Every product page path, read from the rooms data.
 *
 * A regex over the source rather than an import, because this runs while the config is
 * being loaded, before the TypeScript path aliases that rooms.ts relies on are available.
 * The shape it depends on is narrow (a top-level `id:` at one indent inside the ROOMS
 * array), so it is checked: zero matches is a build failure, not an empty list.
 */
function productPages(): { path: string; prerender: { enabled: true } }[] {
  const src = readFileSync(new URL("./src/data/rooms.ts", import.meta.url), "utf8");
  const ids = [...src.matchAll(/^ {4}id: "([a-z-]+)"/gm)].map((m) => m[1]);
  if (ids.length === 0) {
    throw new Error(
      "vite.config: found no room ids in src/data/rooms.ts, so no product page would be " +
        "prerendered. The shape of that file changed; fix this regex.",
    );
  }
  return ids.map((id) => ({ path: `/products/${id}`, prerender: { enabled: true } }));
}

export default defineConfig({
  base: BASE,
  define: { __MISSING_IMAGES__: JSON.stringify(missingImages()) },
  // The repository root has a PostCSS config for the Hugo site. An empty inline config stops Vite
  // from searching upward and loading it (Tailwind here runs through its own Vite plugin).
  css: { postcss: {} },
  plugins: [
    assetDescriptors(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      // Static output: every page is rendered at build time and served as a file.
      //
      // crawlLinks alone is not enough. It follows links it finds in rendered HTML, and
      // the product pages are reached from the tower, whose doors are canvas and script
      // rather than anchors -- so nothing crawled them and NONE of /products/* was ever
      // written out. The pages still appeared to work, which is what made this survive:
      // GitHub Pages serves 404.html for an unknown path, that file is the app shell, and
      // the client router then renders the right page. A reader sees the page; the server
      // says 404, so search engines were being told the whole product range does not exist.
      //
      // The slugs are read from the rooms data rather than listed here, so a new room
      // cannot be added without its page being built. productPages() throws if it finds
      // none, because silently prerendering nothing is the failure being fixed.
      prerender: { enabled: true, crawlLinks: true, failOnError: false },
      // `pages` is a sibling of `prerender`, not a key inside it: it names paths the
      // crawler will not reach on its own, and each one asks for prerendering explicitly.
      pages: productPages(),
      // The single-page shell (the 404.html fallback for a deep link) is rendered from its own path.
      // Its default mask path is "/", which made the build write the home page to _shell.html and
      // leave no index.html, so the home page was never prerendered (blank until JS ran).
      spa: { enabled: true, maskPath: "/app-shell" },
    }),
    viteReact(),
  ],
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-router"],
  },
});
