---
id: ops-gha-go-ci
title: GitHub Actions CI for Go
category: devops
tags: [github-actions, ci, go, golang, golangci-lint, race]
summary: Go CI with module cache, vet, golangci-lint, race-enabled tests and cross-compiled binaries.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Actions CI for Go

**Use when:** a Go module (CLI, API, library) needs lint, test and build checks on each pull request.

## Quick start
```yaml
# .github/workflows/go.yml
name: Go
on: [push, pull_request]
permissions: { contents: read }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-go@v5
        with: { go-version-file: go.mod }   # caches modules and build cache
      - run: go mod verify
      - run: go vet ./...
      - uses: golangci/golangci-lint-action@v6
        with: { version: v1.62 }
      - run: go test -race -count=1 -coverprofile=cover.out ./...
      - run: go build -trimpath -ldflags="-s -w" -o bin/app ./cmd/app
```

## Core moves
- Read the version from `go.mod` with `go-version-file`; one source of truth.
- `-race` catches data races; it needs CGO, which ubuntu runners have.
- `-count=1` disables the test cache so flaky tests show up.
- Check that `go mod tidy` leaves no diff: `go mod tidy && git diff --exit-code go.mod go.sum`.
- Cross-compile without a matrix: `GOOS=windows GOARCH=amd64 go build -o app.exe ./cmd/app`.
- `-ldflags="-s -w"` strips debug info and cuts binary size by about 25 percent.
- For releases, use GoReleaser (`goreleaser/goreleaser-action@v6`) on tag push.

## Pitfalls
- golangci-lint version drift between local and CI: pin it in the action and in a Makefile.
- Tests depending on network or local files: guard with `testing.Short()` and run `go test -short` in fast jobs.
- `CGO_ENABLED=1` binaries break on Alpine; build with `CGO_ENABLED=0` for static images.

## Done when
- [ ] vet, lint and race tests run on every pull request.
- [ ] `go mod tidy` produces no diff.
- [ ] Build step outputs a binary for the target platform.
- [ ] Lint version is pinned.
