#!/bin/sh
# SPDX-License-Identifier: LicenseRef-Runink-Proprietary
# SPDX-FileCopyrightText: 2026 Runink
#
# Publishes the public site(s) from this repository.
#
#   web/   -> org-runink/site gh-pages -> runink.org
#   docs/  -> see WHERE DOCS GOES, below
#
# WHERE DOCS GOES IS NOT DECIDED YET. org-runink/docs was deleted on 31 December,
# so docs.runink.org has no Pages site behind it and is serving 404. GitHub Pages
# gives one site per repository with one custom domain, so this repository cannot
# serve runink.org and docs.runink.org at the same time. There are two ways out,
# and they are different decisions, not two spellings of one:
#
#   --docs-nested        Publish docs inside the web tree, at runink.org/docs/.
#                        One repository, one domain, one publish. The docs app
#                        already builds at that base -- DOCS_BASE defaults to
#                        /docs/ -- so no application code changes. But about
#                        1,100 absolute docs.runink.org links, including the
#                        resource: field that gives every docs page its canonical
#                        URL, would then point at a dead host and have to be
#                        rewritten. Changing a canonical URL changes a page's
#                        identity to search engines and to the docs assistant.
#
#   --docs-repo <repo>   Publish docs to a separate repository that carries the
#                        docs.runink.org domain, as before. What was deleted held
#                        stale SOURCE, and the source is the part that was worth
#                        deleting; a publish target holds none and nobody authors
#                        in it. Every existing link keeps working.
#
# Until somebody chooses, docs is built but not published, and this says so rather
# than guessing. The source is safe either way: it is docs/ in this repository.
#
# This replaces publishing by hand. gh-pages used to be pushed from somebody's own
# machine with no workflow, which is why production ran weeks behind main with
# nothing recording the gap.
#
# PUBLISHING IS NOT A BUILD STEP. It changes a public website. This does nothing
# without --yes, prints what it would do without it, and refuses to run from a
# dirty tree.
#
# Usage:
#   sh scripts/publish.sh                          # dry run; change nothing
#   sh scripts/publish.sh --yes                    # publish runink.org
#   sh scripts/publish.sh --yes --docs-nested      # ... with docs at /docs/
#   sh scripts/publish.sh --yes --docs-repo org-runink/docs-site
#   sh scripts/publish.sh --yes --web-only         # skip docs entirely

set -eu
cd "$(dirname "$0")/.."

go=0; nested=0; docs_repo=""; web_only=0
while [ $# -gt 0 ]; do
  case "$1" in
    --yes) go=1 ;;
    --docs-nested) nested=1 ;;
    --docs-repo) shift; docs_repo=${1:-}; [ -n "$docs_repo" ] || { echo "publish: --docs-repo needs a repository" >&2; exit 2; } ;;
    --web-only) web_only=1 ;;
    *) echo "publish: unknown argument $1" >&2; exit 2 ;;
  esac
  shift
done

if [ "$nested" -eq 1 ] && [ -n "$docs_repo" ]; then
  echo "publish: --docs-nested and --docs-repo are the two different answers; pick one." >&2
  exit 2
fi

sha=$(git rev-parse --short HEAD)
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
echo "publish: building web/ with SITE_BASE=/"
( cd web && SITE_BASE=/ npm run build >/dev/null )
[ -s web/dist/client/index.html ] || { echo "publish: web build produced no index.html" >&2; exit 1; }
[ -s web/dist/client/CNAME ] || { echo "publish: web build produced no CNAME; the custom domain would be dropped" >&2; exit 1; }
echo "publish: web/ built, $(find web/dist/client -type f | wc -l | tr -d ' ') files, CNAME $(cat web/dist/client/CNAME)"

if [ "$web_only" -eq 0 ]; then
  echo "publish: building docs/"
  ( cd docs && npm run build >/dev/null )
  [ -s docs/dist/client/index.html ] || { echo "publish: docs build produced no index.html" >&2; exit 1; }
  echo "publish: docs/ built, $(find docs/dist/client -type f | wc -l | tr -d ' ') files"
fi

# Nested docs ride along inside the web tree, so they are one published site.
if [ "$nested" -eq 1 ]; then
  rm -rf web/dist/client/docs
  mkdir -p web/dist/client/docs
  cp -R docs/dist/client/. web/dist/client/docs/
  # The nested copy must not carry its own CNAME: one site, one domain, and the
  # web CNAME at the root is the one that counts.
  rm -f web/dist/client/docs/CNAME
  echo "publish: docs nested at /docs/ inside the web tree"
fi

# --- push ------------------------------------------------------------------
# A published branch is the build output and nothing else, so each target is
# rebuilt from an empty index rather than merged onto what is there: a file
# deleted in the source has to disappear from the site.
publish_one() {
  target_repo=$1; target_dir=$2; cname=$3; label=$4
  msg="publish $label from $branch $sha"
  if [ "$go" -ne 1 ]; then
    echo "publish: WOULD push $target_dir -> $target_repo gh-pages as \"$msg\""
    return 0
  fi
  root=$(pwd)
  tmp=$(mktemp -d)
  cp -R "$target_dir/." "$tmp/"
  printf '%s\n' "$cname" > "$tmp/CNAME"
  : > "$tmp/.nojekyll"
  ( cd "$tmp"
    git init -q
    git checkout -q -b gh-pages
    git add -A
    git -c user.name="$(git -C "$root" config user.name)" \
        -c user.email="$(git -C "$root" config user.email)" \
        commit -q -m "$msg"
    git push -q --force "https://github.com/$target_repo.git" gh-pages:gh-pages )
  rm -rf "$tmp"
  echo "publish: pushed $label"
}

publish_one "org-runink/site" "web/dist/client" "runink.org" "runink.org"

if [ "$web_only" -eq 0 ] && [ "$nested" -eq 0 ]; then
  if [ -n "$docs_repo" ]; then
    publish_one "$docs_repo" "docs/dist/client" "docs.runink.org" "docs.runink.org"
  else
    echo "publish: docs BUILT BUT NOT PUBLISHED -- no target chosen."
    echo "publish:   docs.runink.org is serving 404 since org-runink/docs was deleted."
    echo "publish:   choose --docs-nested (runink.org/docs/) or --docs-repo <repo>."
    echo "publish:   see the note at the top of this script; it is a real decision."
  fi
fi

if [ "$go" -eq 1 ]; then
  echo "publish: done. Pages takes a minute; check the Pages build before believing a stale page."
else
  echo "publish: dry run complete, nothing changed."
fi
