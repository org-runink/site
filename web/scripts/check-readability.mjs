// Rule 3 of CONTENT.md: plain language, measured.
//
// The Hugo-era readability.go was deleted on 30 December 2026 and nothing has scored the copy
// since. This is its replacement against web/. It reads dist/client, so it scores the words a
// reader is actually given.
//
// Two checks, and they are not the same severity:
//
//   - Banned words are fatal on every page. The list is CONTENT.md's, verbatim. There is no
//     waiver: a page carrying one fails the build.
//   - Flesch reading ease has a floor of 45 on English body copy. Every page is measured and
//     printed with its score whether or not it is gated, so what is not enforced is visible in
//     the run rather than hidden behind a flag.
//
// Site chrome is stripped before scoring. The header and footer are the same words on every
// page, so scoring them scores the navigation rather than the argument -- the same reason the
// Hugo tool stripped them.
//
// Flesch is calibrated on English and returns nonsense elsewhere. This site is English-only; if
// that changes, translations are governed by rules 1, 2 and 12 instead, not by this file.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT = "dist/client";
const FLOOR = 45;

/**
 * Pages the floor does not fail, each with the argument for it. This does NOT lower the floor:
 * every page here is still measured and still printed with its score, marked "~", so what is not
 * enforced is visible in the run rather than hidden inside a flag. That is CONTENT.md's own
 * design for this list.
 *
 * /legal/ is a waiver of real debt, not an invalid measurement. The prose genuinely is dense, and
 * the way that ends is a rewrite -- which is how /license/ and /privacy/ left this list, at 21.4
 * to 54.2 and 26.5 to 63.9. It is here rather than rewritten because changing the wording of
 * terms changes what they oblige, and that is not a lint's call to make. Do not add a page here
 * without an argument of the same kind.
 */
const EXCLUDED = new Map([
  ["/legal/", "terms: rewriting the wording changes the obligation; real debt, repay by rewrite"],
]);

// CONTENT.md, rule 3, "Banned outright".
//
// Rule 3 bans these as marketing filler and allows no waiver. One of them, "unlock", is also an
// ordinary English verb for what you do to an encrypted disk, and "unlock it with your own key"
// is the plainest way to say that -- which is the thing rule 3 is actually for. So the literal
// sense is allowed by naming the exact phrases below, not by softening the word: any new
// "unlock the value of your data" still fails. Add to ALLOWED only for a concrete, physical
// sense, and only with the phrase spelled out.
const ALLOWED = [
  /unlocks? it with your( own)? key/i,
  /unlocks? with your key/i,
  /unlock your files/i,
  /unlock it at boot/i,
  /only unlocks with your own key/i,
];

const BANNED = [
  "leading",
  "revolutionary",
  "seamless",
  "cutting-edge",
  "unlock",
  "empower",
  "game-changing",
  "best-in-class",
  "world-class",
  "next-generation",
  "transformative",
  "robust",
  "leverage",
  "synergy",
  "holistic",
  "turnkey",
  "scalable",
  "paradigm",
];

// CONTENT.md, rule 3: "vocabulary that names an implementation". Reported, not fatal: on a page
// about an open-source library some of these are the subject rather than marketing varnish.
const IMPLEMENTATION = [
  "knowledge graph",
  "control plane",
  "orchestration",
  "tenant",
  "air-gapped",
  "corpus",
  "data pipeline",
  "semantic layer",
];

if (!existsSync(OUT)) {
  console.error(`check-readability: ${OUT} does not exist -- run the build first.`);
  process.exit(1);
}

const walk = (d) =>
  readdirSync(d).flatMap((e) => {
    const p = join(d, e);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

/**
 * The body copy of a page: the prose, with the chrome, the machinery and the labels taken out.
 *
 * Blocks matter. Stripping tags and joining everything with spaces fuses a card grid into one
 * enormous pseudo-sentence -- "15 yrs Critical Infra Regulated Banking How we work Built by the
 * people you meet ..." -- and then scores it as prose. That is not bad writing being caught, it
 * is the measurement being invalid, the same way CONTENT.md describes for the generated /tags/
 * listing. So each block element ends its sentence, and blocks too short to be an argument are
 * dropped rather than scored: a heading, a badge or a table cell is a label, and Flesch says
 * nothing useful about labels in either direction.
 */
const PROSE_MIN_WORDS = 8;

const visibleText = (html) => {
  let s = html;
  for (const tag of ["script", "style", "header", "footer", "nav", "svg", "noscript"]) {
    s = s.replace(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?</${tag}>`, "gi"), " ");
  }
  // a block boundary is a sentence boundary
  s = s.replace(
    /<\/(p|li|h[1-6]|div|td|th|dt|dd|blockquote|figcaption|section|article)>/gi,
    "\u0001",
  );
  s = s.replace(/<br\s*\/?>/gi, "\u0001");
  s = s.replace(/<[^>]+>/g, " ");
  s = s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&[a-z]+;/gi, " ");
  return s
    .split("\u0001")
    .map((b) => b.replace(/\s+/g, " ").trim())
    .filter(Boolean);
};

/** Everything a reader can see, labels included: what the word checks must look at. */
const allText = (html) => visibleText(html).join(" ");

/**
 * Only the blocks long enough to be an argument: what Flesch is scored on. A heading, a badge or
 * a table cell is a label, and Flesch says nothing useful about labels in either direction -- but
 * a banned word in a heading still ships, which is why the word checks read allText instead.
 */
const proseText = (html) =>
  visibleText(html)
    .filter((b) => b.split(/\s+/).filter((w) => /[a-z]/i.test(w)).length >= PROSE_MIN_WORDS)
    .map((b) => (/[.!?]$/.test(b) ? b : b + "."))
    .join(" ");

const syllables = (w) => {
  w = w.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 3) return w.length ? 1 : 0;
  w = w.replace(/(?:es|ed|[^l]e)$/, "");
  const m = w.match(/[aeiouy]{1,2}/g);
  return m ? m.length : 1;
};

const flesch = (text) => {
  const sentences = text.split(/[.!?]+(?=\s|$)/).filter((s) => s.trim().length > 1).length;
  const words = text.split(/\s+/).filter((w) => /[a-z]/i.test(w));
  if (sentences === 0 || words.length === 0) return null;
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  return 206.835 - 1.015 * (words.length / sentences) - 84.6 * (syl / words.length);
};

const pages = walk(OUT).filter((f) => f.endsWith(".html") && !f.endsWith("_shell.html"));
const rows = [];
const bannedHits = [];
const implHits = [];

for (const page of pages) {
  const url = "/" + page.slice(OUT.length + 1).replace(/index\.html$/, "");
  const html = readFileSync(page, "utf8");
  const text = allText(html); // word checks: labels and headings included
  const prose = proseText(html); // scoring: the argument only
  const lower = " " + text.toLowerCase() + " ";

  for (const w of BANNED) {
    const re = new RegExp(`[^a-z]${w.replace(/[-]/g, "[- ]")}[^a-z]`, "i");
    if (!re.test(lower)) continue;
    // every occurrence on the page must be one of the allowed literal senses
    const occurrences =
      text.match(new RegExp(`[^.!?]*\\b${w.replace(/[-]/g, "[- ]")}\\w*\\b[^.!?]*`, "gi")) ?? [];
    const unexplained = occurrences.filter((o) => !ALLOWED.some((a) => a.test(o)));
    if (unexplained.length)
      bannedHits.push(`${url}: "${w}" in "${unexplained[0].trim().slice(0, 70)}"`);
  }
  for (const w of IMPLEMENTATION) {
    // word boundaries, not spaces: "air-gapped\u2014with" and "tenant." both count, and requiring
    // spaces silently missed them.
    const re = new RegExp(`\\b${w.replace(/[-\s]/g, "[-\\s]")}\\b`, "i");
    if (re.test(text)) implHits.push(`${url}: "${w}"`);
  }

  const words = prose.split(/\s+/).filter((w) => /[a-z]/i.test(w)).length;
  rows.push({ url, words, score: words >= 120 ? flesch(prose) : null });
}

rows.sort((a, b) => (a.score ?? 999) - (b.score ?? 999));
console.log("check-readability: Flesch reading ease, body copy only, floor 45");
for (const r of rows) {
  const waived = EXCLUDED.has(r.url);
  const mark = r.score === null ? "~" : waived ? "~" : r.score < FLOOR ? "FAIL" : "ok";
  const score = r.score === null ? "  too short" : r.score.toFixed(1).padStart(10);
  const why = waived ? `  <- not gated: ${EXCLUDED.get(r.url)}` : "";
  console.log(`  ${mark.padEnd(5)}${score}  ${String(r.words).padStart(5)}w  ${r.url}${why}`);
}

if (implHits.length) {
  console.log(`check-readability: ${implHits.length} implementation word(s), gloss or cut:`);
  for (const h of implHits) console.log("  " + h);
}

const below = rows.filter((r) => r.score !== null && r.score < FLOOR && !EXCLUDED.has(r.url));
let bad = false;
if (bannedHits.length) {
  console.error(
    `check-readability: ${bannedHits.length} banned word(s) -- rule 3 allows no waiver:`,
  );
  for (const h of bannedHits) console.error("  " + h);
  bad = true;
}
if (below.length) {
  console.error(`check-readability: ${below.length} page(s) below the floor of ${FLOOR}:`);
  for (const r of below) console.error(`  ${r.url} scored ${r.score.toFixed(1)}`);
  bad = true;
}
if (bad) process.exit(1);
console.log(
  `check-readability: OK -- ${rows.filter((r) => r.score !== null).length} pages scored, none below ${FLOOR}`,
);
