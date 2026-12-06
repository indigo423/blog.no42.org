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
mode=(--offline --remap '^https://blog\.no42\.org/ file:///site/')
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
docker run --rm -v "$(cd "$site" && pwd)":/site:ro blog-test-links:local \
  --config /lychee.toml --root-dir /site "${mode[@]}" '/site/**/*.html'
