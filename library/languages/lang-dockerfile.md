---
id: lang-dockerfile
title: Dockerfile
category: languages
tags: [docker, dockerfile, containers, multi-stage, security, buildkit]
summary: Write small, fast, secure Dockerfiles: multi-stage builds, cache mounts, non-root users, healthchecks, hadolint and image scans.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Dockerfile

**Use when:** containerising an app, shrinking or hardening an existing image, or fixing slow and flaky Docker builds.

## Quick start
```bash
docker run --rm -i hadolint/hadolint < Dockerfile        # lint
docker build -t shop:dev .                               # (ask first) pulls base images, uses disk
docker run --rm -p 3000:3000 --read-only shop:dev
docker image ls shop                                     # check size
trivy image shop:dev                                     # vulnerability scan
docker history shop:dev                                  # layer sizes
```

## Snippet
```dockerfile
# syntax=docker/dockerfile:1.7
ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

FROM node:${NODE_VERSION}-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
RUN npm run build

FROM node:${NODE_VERSION}-alpine AS runtime
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=deps  --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "dist/server.js"]
```
```gitignore
# .dockerignore
node_modules
.git
.env*
dist
*.log
```

## Core moves
- Multi-stage: build tools stay in builder stages; the final stage copies only runtime files.
- Order layers from least to most frequently changed: lockfile and install before `COPY . .`.
- BuildKit cache mounts (`--mount=type=cache`) speed up package installs without bloating layers.
- Run as a non-root `USER`; add `--read-only` and drop capabilities at run time where possible.
- Pin base images to a version tag, and to a digest (`@sha256:...`) for production.
- Exec-form `CMD ["node", "server.js"]` so signals reach the app; add `--init` or tini when the app spawns children.
- Pass secrets at build with `RUN --mount=type=secret,id=npmrc`, never `ARG` or `ENV`.

## Pitfalls
- Missing `.dockerignore` sends `node_modules`, `.git` and `.env` into the build context and maybe the image.
- `apt-get update` in one layer and `install` in another uses a stale index; combine them and add `--no-install-recommends` plus `rm -rf /var/lib/apt/lists/*`.
- `latest` tags change under you and break reproducibility.
- Shell-form `CMD node server.js` runs under `sh`, so `SIGTERM` never reaches Node and shutdown takes 10 s.
- Secrets copied in an early layer remain in history even if deleted later.

## Done when
- [ ] `hadolint` passes with no errors.
- [ ] Final image runs as non-root and has a working `HEALTHCHECK`.
- [ ] `trivy image` shows no critical vulnerabilities with available fixes.
- [ ] Rebuild after a code-only change reuses the dependency layers (fast).
