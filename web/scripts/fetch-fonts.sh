#!/bin/sh
# SPDX-License-Identifier: LicenseRef-Runink-Proprietary
# SPDX-FileCopyrightText: 2026 Runink
#
# Copies the four typefaces the site uses into public/fonts/, once, from Google Fonts delivery
# (fonts.googleapis.com for the stylesheet, fonts.gstatic.com for the files). After that the site
# serves them itself and the browser makes no request to Google (src/test/no-third-party-fonts).
#
# Only the "latin" subset is fetched: no page text uses a character outside it, and the rest fall
# back to the system face. Each file must be a real woff2 (magic bytes "wOF2") or the script stops.
# Variable fonts are fetched as ranges, so one file covers every weight the pages use.
#
# Usage: scripts/fetch-fonts.sh   (from anywhere; writes public/fonts/*.woff2 and fonts.sha256)

set -eu
cd "$(dirname "$0")/.."

UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
out=public/fonts
mkdir -p "$out"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# name | Google Fonts family query | weights present in the stylesheet
fetch_family() {
  name=$1
  query=$2
  css="$tmp/$name.css"
  curl -fsS -A "$UA" -o "$css" "https://fonts.googleapis.com/css2?family=$query&display=swap"
  # One block per subset, each preceded by a "/* subset */" comment. Keep the latin one(s): print
  # the font-weight and the url of every block whose comment is exactly "latin".
  awk -v name="$name" '
    /^\/\* [a-z-]+ \*\/$/ { keep = ($2 == "latin"); next }
    keep && /font-weight:/ { w = $2; gsub(/;/, "", w); w = (NF > 2 ? $2 "-" $3 : $2); gsub(/;/, "", w) }
    keep && /src: url\(/ { match($0, /https:\/\/fonts\.gstatic\.com\/[^)]*\.woff2/); print name "\t" w "\t" substr($0, RSTART, RLENGTH) }
  ' "$css"
}

: > "$tmp/list"
fetch_family manrope "Manrope:wght@400..700" >> "$tmp/list"
fetch_family space-grotesk "Space+Grotesk:wght@400..700" >> "$tmp/list"
fetch_family plus-jakarta-sans "Plus+Jakarta+Sans:wght@400..600" >> "$tmp/list"
fetch_family ibm-plex-mono "IBM+Plex+Mono:wght@400;500" >> "$tmp/list"

while IFS="$(printf '\t')" read -r name weight url; do
  case "$url" in https://fonts.gstatic.com/*.woff2) ;; *) echo "fetch-fonts: refusing host in $url" >&2; exit 1 ;; esac
  file="$out/$name-latin-$weight.woff2"
  # Variable fonts have a range in the weight ("400-700"); name those files without the range.
  case "$weight" in *-*) file="$out/$name-latin.woff2" ;; esac
  curl -fsS -A "$UA" -o "$file" "$url"
  magic=$(head -c 4 "$file")
  if [ "$magic" != "wOF2" ]; then echo "fetch-fonts: $file is not a woff2 file" >&2; exit 1; fi
  echo "fetched $file ($(wc -c < "$file") bytes) from $url"
done < "$tmp/list"

(cd "$out" && sha256sum ./*.woff2 | sed 's| \./| |' > fonts.sha256)
echo "wrote $out/fonts.sha256"
