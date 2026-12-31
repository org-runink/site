#!/bin/sh
# SPDX-License-Identifier: LicenseRef-Runink-Proprietary
# SPDX-FileCopyrightText: 2026 Runink
#
# Stages the Runink logos into public/brand/ from the one canonical folder.
#
# Both public sites in this repository show the same eight logos. They used to be committed twice --
# once in web/public/images/ and once here -- which is how the two copies drifted: a logo change
# landed in one app and not the other, and nothing could tell you. The canonical copy is
# web/public/images/<app>-logo.png; this script copies it in before every dev run, build and test,
# and the staged files are gitignored, so there is one picture under version control and no way for
# the two sites to disagree.
#
# The names differ because the docs asset descriptors ask for /brand/runink-<app>-logo.png. Only the
# path differs, never the bytes.
#
# face-persona.png is NOT staged: it has no canonical twin in web/, so it stays committed here.

set -eu
cd "$(dirname "$0")/.."

src="../web/public/images"
dest="public/brand"

if [ ! -d "$src" ]; then
  echo "stage-brand: $src is missing -- is this a full checkout of the site repository?" >&2
  exit 1
fi

mkdir -p "$dest"
n=0
for app in barn face luna pulse river runi tidde; do
  from="$src/$app-logo.png"
  if [ ! -s "$from" ]; then
    echo "stage-brand: $from is missing" >&2
    exit 1
  fi
  cp "$from" "$dest/runink-$app-logo.png"
  n=$((n + 1))
done

if [ ! -s "$src/runink-logo.png" ]; then
  echo "stage-brand: $src/runink-logo.png is missing" >&2
  exit 1
fi
cp "$src/runink-logo.png" "$dest/runink-logo.png"
n=$((n + 1))

echo "stage-brand: staged $n logos from $src"
