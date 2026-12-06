# Copyright 2026 Ronny Trommer <ronny@no42.org>
# SPDX-License-Identifier: CC-BY-NC-SA-4.0

IMAGE          ?= blog.no42.org:local
PORT           ?= 8080
REGISTRY_IMAGE ?= ghcr.io/indigo423/blog.no42.org
SHA            ?= $(shell git rev-parse --short=7 HEAD)

.PHONY: build serve run stop smoke test-links test-links-external test-browser publish

build:
	docker build --pull -t $(IMAGE) .

serve:
	hugo server

run:
	docker run -d --rm --name blog-local -p $(PORT):8080 $(IMAGE)
	@for i in $$(seq 1 20); do curl -sf -o /dev/null http://localhost:$(PORT)/ && exit 0; sleep 0.5; done; \
	  echo "blog-local did not answer on port $(PORT)"; exit 1

stop:
	-docker rm -f blog-local

smoke:
	scripts/smoke.sh http://localhost:$(PORT)

# The link checks and the browser test need the container from "make run".
test-links:
	tests/links/self-test.sh
	scripts/check-links.sh

test-links-external:
	scripts/check-links.sh --external

# Opens every page of the running blog-local container in Chromium.
test-browser:
	@[ "$$(docker inspect -f '{{.State.Running}}' blog-local 2>/dev/null)" = true ] || \
	  { echo "blog-local is not running, start it with: make run"; exit 1; }
	docker build -q -t blog-test-browser:local tests/browser
	docker run --rm --init --ipc=host --network container:blog-local blog-test-browser:local

publish:
	docker buildx build --push --platform linux/amd64 \
	  --sbom=true --provenance=mode=max \
	  -t $(REGISTRY_IMAGE):sha-$(SHA) -t $(REGISTRY_IMAGE):latest .
