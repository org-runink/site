#!/bin/sh
# SPDX-License-Identifier: LicenseRef-Runink-Proprietary
# SPDX-FileCopyrightText: 2026 Runink
#
# One-time: copy the pictures from the site that serves them today into public/images/.
#
# The pictures were never in the exported source. Each src/assets/*.asset.json holds only a name,
# a size and the path /__l5e/assets-v1/<id>/<name> on the live site. This downloads each one from
# ORIGIN (default https://runink.org), checks the byte size against the descriptor, and writes it
# to public/images/<name>. Run it once, review the files, commit them. It never overwrites a file
# that already has the right size.
#
#   sh scripts/fetch-images.sh
#   ORIGIN=https://example.org sh scripts/fetch-images.sh

set -eu
cd "$(dirname "$0")/.."
origin="${ORIGIN:-https://runink.org}"
mkdir -p public/images

fail=0
for d in src/assets/*.asset.json; do
  name=$(sed -n 's/.*"original_filename": *"\([^"]*\)".*/\1/p' "$d")
  path=$(sed -n 's/.*"url": *"\([^"]*\)".*/\1/p' "$d")
  want=$(sed -n 's/.*"size": *\([0-9]*\).*/\1/p' "$d")
  have=0
  [ -f "public/images/$name" ] && have=$(wc -c < "public/images/$name" | tr -d ' ')
  if [ "$have" = "$want" ]; then
    continue
  fi
  curl -fsS --max-time 60 -o "public/images/$name.part" "$origin$path"
  got=$(wc -c < "public/images/$name.part" | tr -d ' ')
  if [ "$got" != "$want" ]; then
    echo "fetch-images: $name is $got bytes, expected $want" >&2
    mv "public/images/$name.part" "public/images/$name.bad"
    fail=1
    continue
  fi
  mv "public/images/$name.part" "public/images/$name"
  echo "fetched $name ($got bytes)"
done
exit "$fail"
