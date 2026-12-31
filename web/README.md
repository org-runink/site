# Runink site (web)

The Runink product site: the home scene, FACE, TIDDE, PULSE, Libraries (RIVER and RUNI), pricing,
team, legal, privacy and contact. TanStack Start, prerendered to static files. No server, no
database, no third-party builder.

## Build

    bun install
    bun run test
    SITE_BASE=/site/ bun run build      # GitHub Pages project path
    SITE_BASE=/ bun run build           # a custom domain at the root

Output is in `dist/client`. `SITE_BASE` is read by the build and by the router, so assets and
links cannot disagree.

The deploy workflow picks `SITE_BASE` itself: `/` plus a `CNAME` for runink.org when runink.org's
A records are GitHub Pages', otherwise `/site/` and no `CNAME` (so
https://org-runink.github.io/site/ works while DNS is still moving). The repository variable
`SITE_SERVE_MODE` (`domain` or `project`) overrides the DNS check, and `gh workflow run` re-runs a
deploy once DNS has changed. The home page is prerendered to `index.html`; the single-page shell
(`404.html`) is rendered from the hidden route `/app-shell` and only serves addresses that have no
file.

## Pictures

The exported source held only descriptors (`src/assets/*.asset.json`). The files belong in
`public/img/`. `sh scripts/fetch-images.sh` copies them once from the live site; `bun run build`
refuses to run while any is missing.

`public/images/` holds the room and campus artwork the pages actually serve: every layer cut to
the 1376x768 plate and encoded as webp, around 100 KB each. It is the only copy in this repo.
The full-size masters they were made from (2694x1504 PNG and webp, ~140 MB) are **not** in the
repository — they sit beside it in `../../site-art-masters/`, because this repo is public and
nothing in the build reads them. Re-cut a layer from the master, write the webp into
`public/images/`, and leave the master where it is.

## What needs a service

The page is static. Two things need a service of ours and say so until one is configured, in
`public/site-config.json` (edit it after the build, no rebuild needed):

- the page assistants (FACE, TIDDE, Libraries) and the FACE workflow advisor: `assistant.endpoint`
  and `assistant.siteKey`;
- the contact form: `contact.endpoint`.

The request and answer shapes are in `src/lib/assistant-client.ts`. While a value is empty the
page tells the visitor to write to the contact address.

The Lore publications are empty until they are added as files; see `src/lib/lore.ts`.
