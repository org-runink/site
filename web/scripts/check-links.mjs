// Checks the BUILT site, not the source.
//
// CONTENT.md ranks this first of the gates that died with the Hugo site, because it is the one
// that caught the most: a nav pointing at three non-existent pages, four dead header fragments.
// It runs against dist/client so it sees what a reader's browser is actually given -- a link that
// type-checks in a route file can still 404 once the router has turned it into a path, and an
// asset reference can be perfectly well-formed and point at nothing. docs.runink.org served every
// page with a 404 stylesheet for a day because nothing looked at the built output this way.
//
// Four things, per CONTENT.md's own order:
//   1. every internal link resolves to a page this build contains;
//   2. every fragment (#id) exists on the page it points at;
//   3. every asset (stylesheet, script, image) referenced by the HTML exists in the build;
//   4. one hostname: runink.org, never runink.com or www.runink.org.
//
// Not checked: whether a page looks right. Nothing here opens a browser, and a CSS collision can
// still render a live CTA as a blank rectangle with every line below green. Read the pages.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, dirname, resolve as resolvePath } from "node:path";

const OUT = "dist/client";
const fail = [];

if (!existsSync(OUT)) {
  console.error(`check-links: ${OUT} does not exist -- run the build first.`);
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const files = walk(OUT);
const pages = files.filter((f) => f.endsWith(".html"));
const have = new Set(files.map((f) => "/" + f.slice(OUT.length + 1)));

/** The URL path a prerendered file answers to. */
const urlOf = (f) => {
  const rel = "/" + f.slice(OUT.length + 1);
  return rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel;
};
const served = new Set(pages.map(urlOf));

/** Where a path lands in the build: a file, a directory index, or nothing. */
const pageFor = (p) => {
  const clean = p.replace(/\/+$/, "");
  for (const c of [clean + "/index.html", clean + ".html", clean || "/index.html"]) {
    const f = join(OUT, c.replace(/^\//, ""));
    if (existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
};

const idsOf = (file) => {
  const html = readFileSync(file, "utf8");
  const ids = new Set();
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) ids.add(m[1]);
  for (const m of html.matchAll(/\sname="([^"]+)"/g)) ids.add(m[1]);
  return ids;
};
const idCache = new Map();
const ids = (f) => (idCache.has(f) ? idCache.get(f) : (idCache.set(f, idsOf(f)), idCache.get(f)));

let links = 0;
let frags = 0;
let assets = 0;
const linked = new Set();

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const from = urlOf(page);

  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    // The HTML carries entities (&amp;) and query strings; a reader's browser resolves both
    // before it asks for anything, so resolve them here too rather than reporting /contact?x as a
    // missing page.
    const raw = m[1]
      .trim()
      .replace(/&amp;/g, "&")
      .replace(/&#x2F;/gi, "/");
    if (!raw || raw.startsWith("#")) {
      if (raw.startsWith("#") && raw.length > 1) {
        frags++;
        if (!ids(page).has(raw.slice(1))) fail.push(`${from} -> ${raw} (no such id on this page)`);
      }
      continue;
    }
    if (/^(https?:|mailto:|tel:|data:|blob:|javascript:)/i.test(raw)) continue;

    const [beforeHash, frag] = raw.split("#");
    const pathPart = beforeHash.split("?")[0];
    if (!pathPart) continue; // a bare query or "?x=1#y" stays on this page
    const abs = pathPart.startsWith("/")
      ? pathPart
      : "/" + resolvePath(dirname(from), pathPart).replace(/^\//, "");

    // an asset if it names a file extension that is not a page
    if (/\.[a-z0-9]{2,5}$/i.test(abs) && !abs.endsWith(".html")) {
      assets++;
      if (!have.has(abs)) fail.push(`${from} -> ${abs} (asset not in the build)`);
      continue;
    }

    links++;
    const target = pageFor(abs);
    if (!target) {
      fail.push(`${from} -> ${abs} (no page in the build answers this)`);
      continue;
    }
    linked.add(urlOf(target));
    if (frag) {
      frags++;
      if (!ids(target).has(frag)) fail.push(`${from} -> ${abs}#${frag} (no such id on that page)`);
    }
  }

  for (const host of ["runink.com", "www.runink.org"]) {
    if (html.includes(host))
      fail.push(`${from} names ${host}; the site has one hostname, runink.org`);
  }
}

// A page nothing links to is one a reader can only reach by typing the URL.
const orphans = [...served].filter(
  (u) => u !== "/" && !linked.has(u) && !u.startsWith("/404") && u !== "/_shell.html",
);

console.log(
  `check-links: ${pages.length} pages, ${links} internal links, ${frags} fragments, ${assets} asset references`,
);

if (orphans.length) {
  console.log(`check-links: ${orphans.length} page(s) with no inbound link: ${orphans.join(", ")}`);
}

if (fail.length) {
  console.error(`check-links: ${fail.length} problem(s):`);
  for (const f of fail.slice(0, 40)) console.error("  " + f);
  if (fail.length > 40) console.error(`  ... and ${fail.length - 40} more`);
  process.exit(1);
}
console.log("check-links: OK");
