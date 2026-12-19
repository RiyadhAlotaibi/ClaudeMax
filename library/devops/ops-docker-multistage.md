---
id: ops-docker-multistage
title: Docker images that are small, fast and non-root
category: devops
tags: [docker, dockerfile, multi-stage, container, security, image-size]
summary: Build production Docker images with multi-stage builds, slim bases, layer caching and a non-root user.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Docker images that are small, fast and non-root

**Use when:** a project needs a production container image, or an existing image is large, slow to build, or runs as root.

## Quick start
```dockerfile
# syntax=docker/dockerfile:1.7
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

FROM deps AS build
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine AS run
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "dist/server.js"]
```
```bash
docker build -t myapp:1.0.0 .          # (ask first)
docker image ls myapp                   # check the size
docker run --rm -p 3000:3000 myapp:1.0.0
```

## Core moves
- Copy lockfiles first, install, then copy source: dependency layers stay cached when only code changes.
- Pick the smallest base that works: `-alpine` or `-slim` for Node and Python, `gcr.io/distroless/static` for Go, `mcr.microsoft.com/dotnet/aspnet:8.0-alpine` for .NET.
- Always end with `USER` set to a non-root account (`node`, `nobody`, or `RUN adduser -D app`).
- Keep a `.dockerignore` with `node_modules`, `.git`, `.env*`, `dist`, `coverage`, `*.log`.
- Use `CMD ["exec", "form"]` so the app gets SIGTERM directly and shuts down cleanly.
- Pin versions: `node:22.11-alpine`, never `latest`, so builds are reproducible.
- Scan before shipping: `docker scout cves myapp:1.0.0` or `trivy image myapp:1.0.0`.
- Target sizes: Node API under 200 MB, Go static binary under 30 MB, Python API under 250 MB.

## Pitfalls
- Secrets baked into a layer stay forever, even if deleted later. Use `--mount=type=secret` or runtime env vars.
- `COPY . .` before `npm ci` busts the cache on every edit. Order layers from least to most volatile.
- Alpine uses musl: native modules (sharp, bcrypt) may need `apk add --no-cache libc6-compat` or a `-slim` base.
- Running as root lets a container escape turn into host root. Check with `docker run myapp id`.
- `apt-get install` without `rm -rf /var/lib/apt/lists/*` leaves 30 to 100 MB of cache.

## Done when
- [ ] Image builds with multi-stage and the final stage has no compilers or dev dependencies.
- [ ] `docker run --rm myapp id` shows a non-root uid.
- [ ] `.dockerignore` exists and no `.env` file is inside the image.
- [ ] Image size is recorded and within the target for its stack.
- [ ] A vulnerability scan shows no critical CVEs.
