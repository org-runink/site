#!/bin/sh
# GitHub Pages needs two files this build does not name for itself.
#
# TanStack writes the SPA shell as _shell.html. When the build ran with the project-path base
# (/docs/) that shell also landed as index.html, so nobody noticed it was missing at the domain
# root; building with DOCS_BASE=/ leaves only _shell.html, and the site has no front page.
#
# 404.html is how a static host serves a client-routed path it has no file for: Pages returns it,
# the router reads the URL and renders the right page. Without it every route that was not
# prerendered is a hard 404.
#
# The web app has carried this step since it moved to Pages; docs did not, which is the difference
# this file closes.
set -eu
cd "$(dirname "$0")/.."
out=dist/client
[ -f "$out/_shell.html" ] || { echo "pages-fallback: $out/_shell.html is missing" >&2; exit 1; }
cp "$out/_shell.html" "$out/404.html"
[ -f "$out/index.html" ] || cp "$out/_shell.html" "$out/index.html"
echo "pages-fallback: 404.html written; index.html present"
