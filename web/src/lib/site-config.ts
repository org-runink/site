// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// Runtime configuration, read from public/site-config.json at the site root.
//
// The site is static files: there is no server to hold a secret or a database, so the two things
// that need one are pointed at our own services by a file anyone can edit after the build. While
// a value is empty the page says plainly that the feature is not available yet. Nothing here
// names a third-party backend.
//
// { "assistant": { "endpoint": "https://<host>/api/ask", "siteKey": "<public key>" },
//   "contact":   { "endpoint": "https://<host>/api/contact" } }

export const CONTACT_ADDRESS = "contact@runink.org";

export interface SiteConfig {
  assistant: { endpoint: string; siteKey: string } | null;
  contact: { endpoint: string } | null;
}

let cached: Promise<SiteConfig> | null = null;

function httpsOrLocal(url: unknown): url is string {
  if (typeof url !== "string" || !url) return false;
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" ||
      (u.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname))
    );
  } catch {
    return false;
  }
}

export function parseSiteConfig(raw: unknown): SiteConfig {
  const r = (raw ?? {}) as {
    assistant?: { endpoint?: unknown; siteKey?: unknown };
    contact?: { endpoint?: unknown };
  };
  const a = r.assistant;
  const c = r.contact;
  return {
    assistant:
      a && httpsOrLocal(a.endpoint) && typeof a.siteKey === "string" && a.siteKey
        ? { endpoint: a.endpoint, siteKey: a.siteKey }
        : null,
    contact: c && httpsOrLocal(c.endpoint) ? { endpoint: c.endpoint } : null,
  };
}

export function loadSiteConfig(): Promise<SiteConfig> {
  cached ??= fetch(`${import.meta.env.BASE_URL}site-config.json`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then(parseSiteConfig);
  return cached;
}
