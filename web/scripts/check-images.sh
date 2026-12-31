#!/bin/sh
# SPDX-License-Identifier: LicenseRef-Runink-Proprietary
# SPDX-FileCopyrightText: 2026 Runink
#
# Fails when a picture the pages reference is not a file in public/images/.
#
# Every src/assets/*.asset.json names one picture (original_filename). The build serves it from
# public/images/, so a missing file would ship a broken image. Set IMAGES_OPTIONAL=1 to downgrade the
# failure to a warning for a local check; a deploy must not.
#
# Two pictures are held out of git until the owner has reviewed them (a third party's contact
# details in one, outdated text in the other). The pages that use them leave the figure out when
# the file is absent (src/images.ts), so these two names are reported and do not fail the build.
# Any other missing picture still fails it.

set -eu
cd "$(dirname "$0")/.."

held_out="pulse-screen-leads.png face-screen-briefs.png"

missing=0
for d in src/assets/*.asset.json; do
  name=$(sed -n 's/.*"original_filename": *"\([^"]*\)".*/\1/p' "$d")
  if [ -z "$name" ]; then
    echo "check-images: no original_filename in $d" >&2
    missing=1
  elif [ ! -s "public/images/$name" ]; then
    case " $held_out " in
      *" $name "*)
        echo "check-images: public/images/$name is held out; the page leaves that figure out" >&2
        ;;
      *)
        echo "check-images: public/images/$name is missing (from $d)" >&2
        missing=1
        ;;
    esac
  fi
done

if [ "$missing" -ne 0 ]; then
  if [ "${IMAGES_OPTIONAL:-0}" = "1" ]; then
    echo "check-images: pictures missing, continuing because IMAGES_OPTIONAL=1" >&2
    exit 0
  fi
  echo "check-images: run scripts/fetch-images.sh, or add the files to public/images/" >&2
  exit 1
fi
echo "check-images: every referenced picture is present (held-out pictures aside)"
