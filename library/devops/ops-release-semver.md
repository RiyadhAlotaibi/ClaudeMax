---
id: ops-release-semver
title: Release automation and semantic versioning
category: devops
tags: [semver, release-please, semantic-release, changelog, tags, automation]
summary: Automate version bumps, changelogs, tags and GitHub Releases from Conventional Commits with release-please.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Release automation and semantic versioning

**Use when:** releases are tagged by hand, version numbers are guessed, or changelogs are forgotten.

## Quick start
```yaml
# .github/workflows/release.yml
name: release
on: { push: { branches: [main] } }
permissions: { contents: write, pull-requests: write }
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: googleapis/release-please-action@v4
        id: rp
        with: { release-type: node }
      - uses: actions/checkout@v4
        if: ${{ steps.rp.outputs.release_created }}
      - run: npm ci && npm publish
        if: ${{ steps.rp.outputs.release_created }}
        env: { NODE_AUTH_TOKEN: "${{ secrets.NPM_TOKEN }}" }
```
release-please opens a "Release PR" that bumps the version and updates `CHANGELOG.md`. Merging it creates the tag and the GitHub Release.

## Core moves
- SemVer `MAJOR.MINOR.PATCH`: breaking change bumps MAJOR, new feature MINOR, fix PATCH.
- Commit types drive the bump: `fix:` patch, `feat:` minor, `feat!:` or a `BREAKING CHANGE:` footer major.
- Below 1.0.0 anything may change; ship 1.0.0 when the public API is stable.
- Release types: `node`, `python`, `go`, `rust`, `simple` (just a `version.txt`).
- Alternative: `semantic-release` publishes on every merge with no release PR; choose it for libraries with frequent releases.
- Pre-releases: `1.2.0-beta.1`; npm users opt in with `npm i pkg@beta`.
- Enforce commit format on PR titles with `amannn/action-semantic-pull-request@v5` when you squash merge.

## Pitfalls
- Squash merges use the PR title as the commit; a bad title means a wrong bump.
- `GITHUB_TOKEN` tags do not trigger other workflows; use a GitHub App token if a tag must start a deploy.
- Rewriting a published tag breaks users' caches; publish a new patch instead.
- Manual edits to `CHANGELOG.md` above the latest entry get overwritten; edit the release PR instead.

## Done when
- [ ] Merging to main opens or updates a release PR.
- [ ] Merging the release PR creates a tag, a GitHub Release and a changelog entry.
- [ ] Version in the manifest matches the tag.
- [ ] Publishing to the registry runs only when a release is created.
