#!/bin/sh
# SPDX-License-Identifier: LicenseRef-Runink-Proprietary
# SPDX-FileCopyrightText: 2026 Runink
#
# After the build: give a static host the two files it expects from the single-page shell.
#
# GitHub Pages serves 404.html for a path it has no file for, and index.html for the root. The
# build writes the shell to _shell.html; a root build did not prerender / as index.html, so the
# shell stands in for it (the router renders the home page in the browser). A prerendered
# index.html is never overwritten.

set -eu
cd "$(dirname "$0")/.."
out=dist/client
[ -f "$out/_shell.html" ] || { echo "pages-fallback: $out/_shell.html is missing" >&2; exit 1; }
cp "$out/_shell.html" "$out/404.html"
[ -f "$out/index.html" ] || cp "$out/_shell.html" "$out/index.html"
echo "pages-fallback: 404.html written; index.html $( [ -f "$out/index.html" ] && echo present )"
