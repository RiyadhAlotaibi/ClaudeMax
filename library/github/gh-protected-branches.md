---
id: gh-protected-branches
title: Protected branches and rulesets
category: github
tags: [branch-protection, rulesets, required-checks, code-review, main]
summary: Protect main with rulesets: required PRs, status checks, no force pushes, linear history and optional signed commits.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Protected branches and rulesets

**Use when:** anyone can push straight to `main`, CI can be bypassed, or a force push already destroyed history once.

## Quick start
Settings, Rules, Rulesets, New branch ruleset:
- Target: Default branch
- Restrict deletions: on
- Block force pushes: on
- Require a pull request before merging: 1 approval (0 for solo projects), dismiss stale approvals
- Require status checks to pass: add `test` (the CI job name), require branch up to date
- Require linear history: on if you squash or rebase merge
- Bypass list: repository admins only, for emergencies

Same thing from the CLI:
```bash
cat > ruleset.json <<'JSON'
{
  "name": "protect-main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    { "type": "pull_request", "parameters": { "required_approving_review_count": 1,
      "dismiss_stale_reviews_on_push": true, "require_code_owner_review": false,
      "require_last_push_approval": false, "required_review_thread_resolution": true } },
    { "type": "required_status_checks", "parameters": { "strict_required_status_checks_policy": true,
      "required_status_checks": [ { "context": "test" } ] } }
  ]
}
JSON
gh api -X POST repos/OWNER/REPO/rulesets --input ruleset.json     # (ask first)
gh api repos/OWNER/REPO/rulesets --jq '.[].name'
```

## Core moves
- Rulesets are the modern option: they stack, can target many branches and tags, and show in "Rules insights".
- Solo maintainer: require PR and checks but 0 approvals; you still get CI gating.
- Add `CODEOWNERS` (`* @OWNER`, `/docs/ @docs-team`) and require code owner review on bigger teams.
- Protect release tags with a tag ruleset (`v*`, block deletion and updates).
- Use "Evaluate" enforcement first to see what would be blocked without blocking.
- Merge queue helps busy repos keep `main` green when many PRs land.

## Pitfalls
- Required check names must match the job name exactly; a renamed job blocks every PR.
- Rulesets on private repos need a paid plan for some features; public repos get them free.
- Admin bypass used casually turns protection into a suggestion; log and review bypasses.

## Done when
- [ ] `main` cannot be deleted or force pushed.
- [ ] Merges require a PR with passing checks.
- [ ] Release tags are protected.
- [ ] Bypass is limited to admins.
