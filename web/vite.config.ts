// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The build, composed from the plugins themselves (same shape as the documentation site).
//
// It replaces a bundled third-party build preset that defaulted the output to a hosted worker.
// We publish static files, so that preset was the one thing we could not keep. Everything it did
// is below, in the open. Plugin order matters: tsConfigPaths first so the `@` alias resolves for
// every plugin after it, tanstackStart before viteReact.

import { readFileSync } from "node:fs";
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
// `.url`. Here the url is resolved to public/img/<original_filename> under the base path, so the
// pictures are files in this repository, served with the page, and nothing points at a builder's
// storage. scripts/fetch-images.sh fills public/img; scripts/check-images.sh fails the build when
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
      const d = JSON.parse(readFileSync(file, "utf8")) as { original_filename: string };
      return `export default ${JSON.stringify({ url: `${BASE}img/${d.original_filename}`, name: d.original_filename })};`;
    },
  };
}

export default defineConfig({
  base: BASE,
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
      prerender: { enabled: true, crawlLinks: true, failOnError: false },
      spa: { enabled: true },
    }),
    viteReact(),
  ],
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-router"],
  },
});
