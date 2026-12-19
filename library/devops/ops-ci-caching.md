---
id: ops-ci-caching
title: CI caching that actually hits
category: devops
tags: [github-actions, cache, docker-cache, buildx, speed, ci]
summary: Cut CI time with dependency caches, build caches and Docker layer caching keyed on lockfiles.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CI caching that actually hits

**Use when:** CI runs take more than 5 minutes, or dependency installs and Docker builds repeat the same work every run.

## Quick start
```yaml
- uses: actions/cache@v4
  with:
    path: |
      ~/.cache/pip
      .next/cache
    key: ${{ runner.os }}-build-${{ hashFiles('**/package-lock.json', '**/requirements*.txt') }}
    restore-keys: |
      ${{ runner.os }}-build-
```
Docker layer cache with Buildx:
```yaml
- uses: docker/setup-buildx-action@v3
- uses: docker/build-push-action@v6
  with:
    context: .
    push: false
    tags: app:ci
    cache-from: type=gha
    cache-to: type=gha,mode=max
```

## Core moves
- First try the built-in cache of setup actions (`setup-node cache: npm`, `setup-python cache: pip`, `setup-go`, `setup-dotnet cache: true`).
- Key = OS + tool + hash of lockfile. Add `restore-keys` with a prefix for partial hits.
- Cache build outputs that are safe to reuse: `.next/cache`, `~/.gradle/caches`, `target/` (via rust-cache), Turborepo `.turbo`.
- Docker: `cache-from: type=gha` plus `mode=max` caches intermediate stages too.
- GitHub cache limit is 10 GB per repo; old entries are evicted after 7 days unused.
- Measure: compare step durations before and after in the run log; keep a cache only if it saves 30 seconds or more.
- Clear a poisoned cache with `gh cache delete --all` (ask first).

## Pitfalls
- Caching `node_modules` directly breaks across Node versions; cache the npm download cache instead.
- Keys without a lockfile hash restore stale dependencies forever.
- Caches from pull requests on forks are scoped and do not populate main; warm the cache on push to main.
- Never cache directories that contain secrets or `.env` files.

## Done when
- [ ] Second run shows "Cache restored from key" in logs.
- [ ] Docker builds reuse layers between runs.
- [ ] Total CI time dropped and the number is written in the PR.
- [ ] Cache keys include lockfile hashes.
