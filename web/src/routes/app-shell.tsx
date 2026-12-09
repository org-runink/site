// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The path the single-page shell is rendered from (vite.config.ts, spa.maskPath).
//
// The shell is the page a static host serves for an address it has no file for (404.html). It is
// rendered once at build time from here, so that "/" is free to be prerendered as the real home
// page. Nothing links to this route and the sitemap leaves it out; it renders nothing itself.

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app-shell")({
  staticData: { sitemap: false },
  component: () => null,
});
