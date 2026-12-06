# Copyright 2026 Ronny Trommer <ronny@no42.org>
# SPDX-License-Identifier: CC-BY-NC-SA-4.0

# The Hugo version lives here and nowhere else.
FROM ghcr.io/gohugoio/hugo:v0.171.1@sha256:1c89f0304273b880e31c912a3bdadd2654d9cd2bbcb1de1b9c53381bb1c8034a AS build
# Hugo writes resources/_gen and a lock file into the source tree.
USER root
WORKDIR /src
COPY . .
RUN hugo --panicOnWarning --destination /public

FROM nginxinc/nginx-unprivileged:1.31-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e
LABEL org.opencontainers.image.source="https://github.com/indigo423/blog.no42.org"
LABEL org.opencontainers.image.description="blog.no42.org static site"
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /public /usr/share/nginx/html
EXPOSE 8080
