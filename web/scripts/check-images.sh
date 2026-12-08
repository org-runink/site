#!/bin/sh
# SPDX-License-Identifier: LicenseRef-Runink-Proprietary
# SPDX-FileCopyrightText: 2026 Runink
#
# Fails when a picture the pages reference is not a file in public/img/.
#
# Every src/assets/*.asset.json names one picture (original_filename). The build serves it from
# public/img/, so a missing file would ship a broken image. Set IMAGES_OPTIONAL=1 to downgrade the
# failure to a warning for a local check; a deploy must not.

set -eu
cd "$(dirname "$0")/.."

missing=0
for d in src/assets/*.asset.json; do
  name=$(sed -n 's/.*"original_filename": *"\([^"]*\)".*/\1/p' "$d")
  if [ -z "$name" ]; then
    echo "check-images: no original_filename in $d" >&2
    missing=1
  elif [ ! -s "public/img/$name" ]; then
    echo "check-images: public/img/$name is missing (from $d)" >&2
    missing=1
  fi
done

if [ "$missing" -ne 0 ]; then
  if [ "${IMAGES_OPTIONAL:-0}" = "1" ]; then
    echo "check-images: pictures missing, continuing because IMAGES_OPTIONAL=1" >&2
    exit 0
  fi
  echo "check-images: run scripts/fetch-images.sh, or add the files to public/img/" >&2
  exit 1
fi
echo "check-images: every referenced picture is present"
