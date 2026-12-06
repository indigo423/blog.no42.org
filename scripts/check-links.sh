#!/usr/bin/env bash
# Copyright 2026 Ronny Trommer <ronny@no42.org>
# SPDX-License-Identifier: CC-BY-NC-SA-4.0
#
# Checks the links of the built site with lychee. Exits non-zero when a
# link is broken.
# Usage: check-links.sh [--external] [site-dir]
#   default     links and anchors inside the blog, checked offline
#   --external  links that leave the blog, checked over the network
#   site-dir    a directory with the built HTML. Without it the site is
#               copied out of the running blog-local container.
set -euo pipefail
cd "$(dirname "$0")/.."

# The built pages link to the production origin. The internal run maps
# it onto the local files, so it tests this build and not the live site.
mode=(--offline --include-fragments=anchor-only --remap '^https://blog\.no42\.org/ file:///site/')
# The external run checks no anchors. For those lychee would download and
# parse every third-party page.
if [[ ${1:-} == --external ]]; then
  mode=(--scheme http --scheme https --exclude '^https://blog\.no42\.org/')
  shift
fi

site=${1:-}
if [[ -z $site ]]; then
  if [[ $(docker inspect -f '{{.State.Running}}' blog-local 2>/dev/null) != true ]]; then
    echo "blog-local is not running, start it with: make run"
    exit 1
  fi
  site=$(mktemp -d)
  trap 'rm -rf "$site"' EXIT
  docker cp -q blog-local:/usr/share/nginx/html/. "$site"
fi

docker build -q -t blog-test-links:local tests/links >/dev/null
# lychee backs off for a minute at a time when a host rate limits it, and
# has no upper bound for that. The limit turns a stalled run into a failure.
status=0
docker run --rm -v "$(cd "$site" && pwd)":/site:ro --entrypoint timeout blog-test-links:local \
  300 lychee --config /lychee.toml --root-dir /site "${mode[@]}" '/site/**/*.html' || status=$?
if ((status == 124)); then
  echo "lychee did not finish within 5 minutes. A host is probably rate limiting."
  echo "Add it to the exclude list in tests/links/lychee.toml."
fi
exit $status
