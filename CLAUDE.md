# CLAUDE.md — site (runink.org)

The product repos named below are checked out beside this one under `~/Documents/org-runink/`; the
workspace file `../CLAUDE.md` holds only the owner's workspace-wide rules (all new code is Rust). This
file covers this repo only.

## What this is

The public marketing site **runink.org**, and nothing else. It is one application:
`web/` — **TanStack Start + React, prerendered to static files**. No server, no database,
no CMS. Readers are prospective buyers; the repo is **public**. It must never publish an
invented figure, a product gap, a private app endpoint, or anything not backed by a
Runink repository (see `CONTENT.md`).

**The Hugo site is gone.** Until 30 December 2026 this repo also carried a Hugo site
(`content/`, `layouts/`, `themes/hugo-saasify-theme/`, `static/`, `assets/`, `data/`,
`archetypes/`, `resources/`, `hugo.toml`), its Go tooling (`serve.go`, `linkcheck.go`,
`readability.go`), its CI gates (`scripts/`), and its token package
(`packages/runink-ui`). All of it was deleted: `web/` had replaced it, nothing in `web/`
referenced it, and `origin/gh-pages` has been serving `web/` since December. If you are
looking for any of it, it is in git history, not on disk.

## Place in the ecosystem

- **No code dependencies.** `web/` is self-contained: no workspace packages, no imports
  from core/face/pulse.
- **Content is sourced from** the product repos: claims must be backed by `../face`,
  `../pulse`, `../tidde` (was `core`), `../river` (verify against their `origin/main`, not a checkout).
- **Not here:** the Runink River documentation site lives in the river repo
  (`river/website/`, Hugo + Hextra). The Flutter shared UI is `org-runink/ui`.

## Map

Everything that matters is under `web/`.

| Path | What |
|---|---|
| `web/src/routes/` | file-based TanStack routes — one file per page |
| `web/src/components/` | shared components (`SiteChrome`, `TowerCutaway`, `ProductRoomView`, `RoomStage`) |
| `web/src/data/` | page data: `rooms.ts` (the 7 tower rooms), `site.ts`, `room-stage.ts` |
| `web/src/lib/` | `motion.ts` (entrance choreography), `assets.ts`, `consent.ts` |
| `web/src/motion/` | the ambient motion library (reveal, sheen) and its config |
| `web/src/styles.css` | Tailwind v4 `@theme inline` tokens — the identity lives here |
| `web/public/` | static files served as-is: `images/`, `fonts/`, `robots.txt`, `CNAME`, `.well-known/` |
| `web/scripts/` | `fetch-fonts.sh`, `fetch-images.sh`, `check-images.sh`, `pages-fallback.sh` |
| `CONTENT.md` | what a page may say — thirteen rules, none of them tooled any more |
| `DESIGN.md` | design rationale; **not** a spec of what renders (see its header) |

## Build / test / lint

Prereqs: Node 24. Everything runs from `web/`.

```sh
cd web
npm install
npx tsc --noEmit -p tsconfig.json   # typed routes: the nearest thing to a link check
npm test                            # vitest
npx eslint src
npm run build                       # prerenders every route into dist/client
npm run preview                     # http://localhost:4173/site/
```

`SITE_BASE` is read by both the build and the router, so assets and links cannot
disagree: `SITE_BASE=/site/` for the GitHub Pages project path, `SITE_BASE=/` for the
custom domain at the root.

## Invariants / never do

- **CONTENT.md rules 1–13 are the law for copy** — no invented figures, never state what
  a product lacks, plain language, self-hosted assets, one hostname. **No tool enforces
  any of them now**; they are read for. See the end of `CONTENT.md`.
- **No private endpoints in the repo** — app URLs come from the publishing pipeline.
- **Colours are tokens** from `web/src/styles.css`, never raw hex.
- **A fix lands in every language** it applies to, or the translation is withdrawn.
- Product names: "Runink TIDDE" (formerly CORE) at first mention on a page, then
  "TIDDE", never a bare "Tidde"; FORGE is served inside TIDDE; "Runink River" in prose;
  River is the developer workstation, the Server ISO is a separate downstream image.
- **No Python in this repo.**

## How changes ship

Branch → PR against `main`. **There is no CI in this repository** — `.github/` was
removed on 10 December 2026 ("PULSE owns publishing"), so nothing runs automatically on
a PR and nothing deploys from here. Run the commands above yourself; they are the only
gate.

Production is whatever is on `origin/gh-pages`, published by a pipeline outside this
repo. `web/public/CNAME` carries `runink.org` so the custom domain survives whoever
publishes.

## Traps

- **`main` is not production.** A fix can be merged and not yet deployed, and a page can
  render locally and 404 in production. Say which you measured.
- **`npm run build` exits 0 on junk.** Confirm the prerendered route count and open the
  page.
- **Rebuilding invalidates chunk hashes.** A browser tab held open across a rebuild
  points at deleted files and silently stops hydrating — the prerendered HTML still
  looks complete but nothing is interactive. Empty-cache reload after any rebuild.
- **Nothing checks links, reading level, orphan pages or contrast any more.** Those
  gates died with the Hugo site. Re-tooling them is listed, in priority order, at the end
  of `CONTENT.md` and in `DESIGN.md` §11.

## Deeper docs

| Doc | Status |
|---|---|
| `CONTENT.md` | current rules, retargeted 30 Dec 2026; the enforcement section is now a list of what was lost |
| `DESIGN.md` | design rationale only — §4 and §5 measure a token ramp the site no longer uses |
| `web/README.md` | build, `SITE_BASE`, and how publishing picks it |
