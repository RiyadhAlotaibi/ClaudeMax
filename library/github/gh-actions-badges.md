---
id: gh-actions-badges
title: GitHub Actions and status badges
category: github
tags: [badges, shields, github-actions, readme, status, coverage]
summary: Add honest status badges for CI, release, license, downloads and coverage that stay accurate and load fast.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Actions and status badges

**Use when:** a README needs proof of health (CI passing, latest release, license) at a glance.

## Quick start
```markdown
[![CI](https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/OWNER/REPO/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/OWNER/REPO?sort=semver)](https://github.com/OWNER/REPO/releases)
[![License](https://img.shields.io/github/license/OWNER/REPO)](LICENSE)
[![npm](https://img.shields.io/npm/dm/PACKAGE)](https://www.npmjs.com/package/PACKAGE)
```
Centered HTML version for a hero:
```html
<p align="center">
  <a href="https://github.com/OWNER/REPO/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-22C9A0"></a>
</p>
```

## Core moves
- The workflow badge URL is `.../actions/workflows/<file>.yml/badge.svg`; add `?branch=main` so feature branches do not turn it red.
- Shields.io covers releases, downloads, stars, coverage and custom badges: `https://img.shields.io/badge/<label>-<message>-<hex>`.
- Match badge colors to the brand with the hex at the end (`-C8F58A`), and use `?style=flat-square` for a cleaner look.
- Coverage badges come from Codecov or Coveralls, or a self-generated JSON endpoint with `https://img.shields.io/endpoint?url=...`.
- Three to five badges is the sweet spot: CI, release, license, plus one metric that matters.
- Link each badge to its source so readers can verify it.

## Pitfalls
- A failing CI badge on the README is worse than none; fix CI or remove the badge.
- Badges for services you dropped stay broken; review them each release.
- Dynamic badges are cached by GitHub's camo proxy for a few minutes; do not panic on delays.
- Badge text with decorative separators; keep labels plain words.

## Done when
- [ ] CI, release and license badges render and link correctly.
- [ ] CI badge is scoped to the main branch.
- [ ] Badge count is five or fewer.
- [ ] Every badge reflects a real, current status.
