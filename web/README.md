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

## Pictures

The exported source held only descriptors (`src/assets/*.asset.json`). The files belong in
`public/img/`. `sh scripts/fetch-images.sh` copies them once from the live site; `bun run build`
refuses to run while any is missing.

## What needs a service

The page is static. Two things need a service of ours and say so until one is configured, in
`public/site-config.json` (edit it after the build, no rebuild needed):

- the page assistants (FACE, TIDDE, Libraries) and the FACE workflow advisor: `assistant.endpoint`
  and `assistant.siteKey`;
- the contact form: `contact.endpoint`.

The request and answer shapes are in `src/lib/assistant-client.ts`. While a value is empty the
page tells the visitor to write to the contact address.

The Lore publications are empty until they are added as files; see `src/lib/lore.ts`.
