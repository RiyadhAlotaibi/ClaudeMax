---
id: gh-releases-changelog
title: GitHub Releases, tags and changelogs
category: github
tags: [releases, tags, changelog, release-notes, semver, gh-cli]
summary: Tag versions, publish GitHub Releases with grouped notes and assets, and keep a readable CHANGELOG.md.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Releases, tags and changelogs

**Use when:** shipping a version people can download, pin or read about.

## Quick start
```bash
git switch main && git pull
git tag -a v1.4.0 -m "v1.4.0"
git push origin v1.4.0                                    # (ask first)
gh release create v1.4.0 dist/*.zip \
  --title "v1.4.0" --generate-notes --verify-tag          # (ask first)
gh release create v1.5.0-beta.1 --prerelease --generate-notes   # (ask first)
gh release list
```
Group auto notes by label:
```yaml
# .github/release.yml
changelog:
  exclude: { labels: [skip-changelog], authors: [dependabot] }
  categories:
    - { title: New features, labels: [feature] }
    - { title: Fixes, labels: [bug] }
    - { title: Docs, labels: [docs] }
    - { title: Other changes, labels: ["*"] }
```
```markdown
<!-- CHANGELOG.md, Keep a Changelog format -->
## [1.4.0] - 2026-12-19
### Added
- Arabic PDF export with IBM Plex Sans Arabic.
### Fixed
- Empty CSV no longer crashes the CLI (#42).
```

## Core moves
- Tags follow SemVer with a `v` prefix: `v1.4.0`. Annotated tags (`-a`) carry author and date.
- Release notes: start with 1 to 3 highlight lines in plain words, then the grouped list.
- Attach built assets (zip, exe, dmg) with checksums: `sha256sum dist/* > SHA256SUMS.txt`.
- Mark betas as pre-release so "Latest" stays stable.
- Keep CHANGELOG.md for humans: Added, Changed, Fixed, Removed, Security. Newest on top.
- Automate with release-please when releases become frequent (see ops-release-semver).
- Link the release in the README badge so the latest version is one click away.

## Pitfalls
- Deleting and recreating a published tag breaks anyone who pinned it; ship a new patch version instead.
- Lightweight tags miss metadata and are skipped by `git describe` without `--tags`.
- Auto-generated notes full of "Bump x from y to z"; exclude dependabot or group them.
- Assets built on a dirty working tree; build from the tag in CI.

## Done when
- [ ] Tag, release and CHANGELOG entry share the same version.
- [ ] Notes have highlights and grouped changes.
- [ ] Assets include checksums.
- [ ] Pre-releases are marked as such.
