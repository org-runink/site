#!/bin/sh
# SPDX-License-Identifier: LicenseRef-Runink-Proprietary
# SPDX-FileCopyrightText: 2026 Runink
#
# Publishes the two public sites from this one repository.
#
#   web/   -> org-runink/site  gh-pages  -> runink.org
#   docs/  -> org-runink/docs  gh-pages  -> docs.runink.org
#
# WHY TWO TARGETS FOR ONE REPOSITORY. GitHub Pages serves one site per repository
# with one custom domain, so two domains need two Pages sites and therefore two
# repositories. The SOURCE is not split: everything is edited here, on one branch,
# in one pull request. org-runink/docs is a delivery target only -- nothing is
# authored there.
#
# This replaces publishing by hand. Until now gh-pages was pushed from somebody's
# machine (the owner on 10-11 December, the runink-core identity on 19 December),
# which is why production ran weeks behind main with nothing recording the gap.
#
# PUBLISHING IS NOT A BUILD STEP. It changes two public websites. The script does
# nothing without --yes, prints exactly what it would do without it, and refuses
# to run from anything but a clean checkout of the branch it is told to publish.
#
# Usage:
#   sh scripts/publish.sh                 # dry run: build, report, change nothing
#   sh scripts/publish.sh --yes           # build and publish both sites
#   sh scripts/publish.sh --yes --web     # publish runink.org only
#   sh scripts/publish.sh --yes --docs    # publish docs.runink.org only
#   REF=main sh scripts/publish.sh ...    # publish a ref other than the current HEAD

set -eu
cd "$(dirname "$0")/.."

go=0; want_web=1; want_docs=1
for a in "$@"; do
  case "$a" in
    --yes) go=1 ;;
    --web) want_docs=0 ;;
    --docs) want_web=0 ;;
    --no-assistant) allow_no_assistant=1 ;;
    *) echo "publish: unknown argument $a" >&2; exit 2 ;;
  esac
done

ref=${REF:-HEAD}
sha=$(git rev-parse --short "$ref")
branch=$(git rev-parse --abbrev-ref HEAD)

if [ -n "$(git status --porcelain)" ]; then
  echo "publish: the working tree is dirty. Publish a committed state, never a desk." >&2
  git status --short >&2
  exit 1
fi

echo "publish: $branch at $sha"
[ "$go" -eq 1 ] || echo "publish: DRY RUN. Nothing will be pushed. Add --yes to publish."

# --- build -----------------------------------------------------------------
# SITE_BASE=/ is what the custom domain needs: the project-path default (/site/)
# 404s every asset on runink.org.
if [ "$want_web" -eq 1 ]; then
  echo "publish: building web/ with SITE_BASE=/"
  ( cd web && SITE_BASE=/ npm run build >/dev/null )
  [ -s web/dist/client/index.html ] || { echo "publish: web build produced no index.html" >&2; exit 1; }
  [ -s web/dist/client/CNAME ] || { echo "publish: web build produced no CNAME; runink.org would be dropped" >&2; exit 1; }
  echo "publish: web/ built, $(find web/dist/client -type f | wc -l | tr -d ' ') files, CNAME $(cat web/dist/client/CNAME)"
fi

if [ "$want_docs" -eq 1 ]; then
  echo "publish: building docs/"
  # DOCS_BASE=/ for the same reason web gets SITE_BASE=/: docs.runink.org serves this at the
  # domain root. Without it the build defaults to /docs/ (the project-path case) and every asset
  # reference in the HTML points at /docs/assets/..., which 404s on the custom domain. The pages
  # still render, which is what makes this so easy to miss: the HTML is correct and complete, only
  # the stylesheet and the scripts are missing, so a status-code or grep check passes happily.
  ( cd docs && DOCS_BASE=/ npm run build >/dev/null )
  [ -s docs/dist/client/index.html ] || { echo "publish: docs build produced no index.html" >&2; exit 1; }

  # Prove the built HTML points at assets that exist in the build. A base mismatch leaves a site
  # that serves 200 on every page and is completely unstyled, so check the reference resolves
  # rather than trusting the build.
  ref=$(grep -ao '/[a-z/]*assets/[A-Za-z0-9_-]*\.css' docs/dist/client/index.html | head -1)
  [ -n "$ref" ] || { echo "publish: docs index.html references no stylesheet at all" >&2; exit 1; }
  [ -f "docs/dist/client${ref}" ] || {
    echo "publish: docs index.html asks for ${ref}, which this build does not contain." >&2
    echo "publish: that is a base mismatch -- the pages would serve 200 and render unstyled." >&2
    exit 1
  }
  echo "publish: docs assets resolve (${ref})"

  # A truncated prerender is the failure this catches. The docs prerender could die part way
  # through on an unhandled fetch rejection, and failOnError is false, so a short build still
  # exited 0 and published a partial site. vite.config.ts now lowers the crawl parallelism that
  # caused it; this check is here so a recurrence cannot ship silently.
  #
  # index.html being the SPA shell is NOT a fault: spa.enabled puts it there on purpose and it
  # hydrates the home route in the browser. Do not "fix" that.
  docs_pages=$(find docs/dist/client -name '*.html' | wc -l)
  [ "$docs_pages" -ge 700 ] || {
    echo "publish: docs built only ${docs_pages} pages, which is a truncated prerender." >&2
    exit 1
  }
  echo "publish: docs prerender complete, ${docs_pages} pages"

  # The assistant's endpoint and site key are NOT in this repo. The docs app reads
  # assistant.json at runtime (src/lib/docs/ask-client.ts, loadAskConfig), so the value is
  # written into the built output here, at publish time, from a file the operator keeps
  # outside the tree. site/CLAUDE.md: app URLs come from the publishing pipeline.
  #
  # This is hygiene, not secrecy. A docs chat open to anonymous readers has to hand its key
  # to every visitor's browser, so whatever goes in this file is readable at
  # docs.runink.org/assistant.json the moment it is published. What it buys is that the value
  # is not also in a public git history, indexed and permanent, and that it can be changed
  # without a commit. What BOUNDS abuse is docsagent's rate limits and the relay's cooldown,
  # not this file.
  assistant_src="${ASSISTANT_JSON:-$HOME/.config/runink/assistant.json}"
  if [ -s "$assistant_src" ]; then
    cp "$assistant_src" docs/dist/client/assistant.json
    echo "publish: docs assistant configured from $assistant_src"
  else
    # Refuse rather than quietly ship a docs site whose assistant is dead. Every page offers
    # an Ask button; publishing without the config leaves all of them answering nothing.
    echo "publish: no assistant config at $assistant_src" >&2
    echo "publish: set ASSISTANT_JSON=<path>, or pass --no-assistant to publish without it." >&2
    [ "$allow_no_assistant" -eq 1 ] || exit 1
    echo "publish: WARNING publishing docs with no assistant; the Ask panel will be inert."
  fi

  echo "publish: docs/ built, $(find docs/dist/client -type f | wc -l | tr -d ' ') files"
fi

# --- push ------------------------------------------------------------------
# A published branch is the build output and nothing else, so each target is
# rebuilt from an empty index rather than merged onto what is already there: a
# file deleted in the source has to disappear from the site.
publish_one() {
  target_repo=$1; target_dir=$2; cname=$3; label=$4
  msg="publish $label from $branch $sha"
  if [ "$go" -ne 1 ]; then
    echo "publish: WOULD push $target_dir -> $target_repo gh-pages as \"$msg\""
    return 0
  fi
  tmp=$(mktemp -d)
  cp -R "$target_dir/." "$tmp/"
  printf '%s\n' "$cname" > "$tmp/CNAME"
  : > "$tmp/.nojekyll"
  ( cd "$tmp"
    git init -q
    git checkout -q -b gh-pages
    git add -A
    git -c user.name="$(git -C "$OLDPWD" config user.name)" \
        -c user.email="$(git -C "$OLDPWD" config user.email)" \
        commit -q -m "$msg"
    git push -q --force "https://github.com/$target_repo.git" gh-pages:gh-pages )
  rm -rf "$tmp"
  echo "publish: pushed $label"
}

[ "$want_web" -eq 1 ]  && publish_one "org-runink/site" "web/dist/client"  "runink.org"      "runink.org"
[ "$want_docs" -eq 1 ] && publish_one "org-runink/docs" "docs/dist/client" "docs.runink.org" "docs.runink.org"

if [ "$go" -eq 1 ]; then
  echo "publish: done. GitHub Pages takes a minute; check the Pages build before believing a stale page."
else
  echo "publish: dry run complete, nothing changed."
fi
