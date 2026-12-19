---
id: gh-dependabot
title: Dependabot updates and alerts
category: github
tags: [dependabot, dependencies, security-updates, automation, grouping]
summary: Keep dependencies and Actions current with grouped weekly Dependabot PRs, security alerts and safe auto-merge for patches.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Dependabot updates and alerts

**Use when:** dependencies go stale, security alerts pile up, or Dependabot floods the repo with PRs.

## Quick start
```yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: "/"
    schedule: { interval: weekly, day: sunday, time: "06:00", timezone: Asia/Riyadh }
    open-pull-requests-limit: 5
    groups:
      dev-deps: { dependency-type: development, update-types: [minor, patch] }
      prod-patches: { dependency-type: production, update-types: [patch] }
    labels: [dependencies]
  - package-ecosystem: github-actions
    directory: "/"
    schedule: { interval: monthly }
```
Auto-merge patch updates after CI passes:
```yaml
# .github/workflows/dependabot-automerge.yml
on: pull_request
permissions: { contents: write, pull-requests: write }
jobs:
  automerge:
    if: github.actor == 'dependabot[bot]'
    runs-on: ubuntu-latest
    steps:
      - id: meta
        uses: dependabot/fetch-metadata@v2
      - if: steps.meta.outputs.update-type == 'version-update:semver-patch'
        run: gh pr merge --auto --squash "$PR_URL"
        env: { PR_URL: "${{ github.event.pull_request.html_url }}", GH_TOKEN: "${{ secrets.GITHUB_TOKEN }}" }
```

## Core moves
- Enable Dependabot alerts and security updates in Settings, Code security (works even without the YAML).
- Ecosystems: `npm`, `pip`, `nuget`, `gomod`, `cargo`, `composer`, `docker`, `github-actions`, `terraform`.
- Group related updates to get 1 to 3 PRs a week instead of 20.
- Auto-merge needs "Allow auto-merge" in settings and branch protection with required checks, so only green PRs merge.
- Review majors by hand; read the changelog for breaking changes.
- `ignore:` entries pin a dependency you cannot upgrade yet, with a comment explaining why.
- Dependabot PRs get read-only tokens and no repo secrets by default; CI that needs secrets should use Dependabot secrets.

## Pitfalls
- Auto-merging minor and major updates without tests breaks main.
- Monorepos need one `updates` entry per package directory (or `directories: ["/apps/*"]`).
- Lockfile-only projects (no manifest ranges) can produce noisy PRs; set `versioning-strategy`.

## Done when
- [ ] `dependabot.yml` covers each ecosystem and GitHub Actions.
- [ ] Updates are grouped and limited.
- [ ] Security alerts are enabled and triaged.
- [ ] Only patch updates auto-merge, and only after CI passes.
