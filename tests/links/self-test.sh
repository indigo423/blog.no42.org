#!/usr/bin/env bash
# Copyright 2026 Ronny Trommer <ronny@no42.org>
# SPDX-License-Identifier: CC-BY-NC-SA-4.0
#
# Proves the internal link check still catches what it is for. It runs
# check-links.sh on a fixture with three broken links and two valid ones
# and fails unless exactly the three are reported.
set -uo pipefail
cd "$(dirname "$0")/../.."

out=$(scripts/check-links.sh tests/links/fixture 2>&1)
status=$?
fail() { echo "FAIL link self-test: $1"; echo "$out"; exit 1; }

((status != 0)) || fail "the fixture with broken links passed"
for want in 'file:///site/missing/' 'file:///site/also-missing.pdf' '#no-such-anchor' '3 Errors' '2 OK'; do
  grep -qF -- "$want" <<<"$out" || fail "expected \"$want\" in the report"
done
echo "ok   link self-test: 3 broken links reported, 2 valid links passed"
