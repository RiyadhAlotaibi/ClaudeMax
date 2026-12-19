---
id: ops-ci-secrets-env
title: Environment variables and secrets in CI
category: devops
tags: [secrets, env, github-actions, oidc, environments, security]
summary: Store and pass secrets in CI safely with GitHub environments, OIDC cloud auth, masked values and secret scanning.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Environment variables and secrets in CI

**Use when:** a workflow needs API keys, deploy credentials or database URLs, or a secret may have leaked.

## Quick start
```bash
gh secret set STRIPE_KEY --env production        # prompts for the value (ask first)
gh variable set API_URL --body https://api.example.com --env production   # (ask first)
gh secret list --env production
```
```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production          # requires reviewers if configured
    permissions: { contents: read, id-token: write }
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
        env:
          STRIPE_KEY: ${{ secrets.STRIPE_KEY }}
          API_URL: ${{ vars.API_URL }}
```

## Core moves
- Secrets for sensitive values, Variables (`vars.`) for non-secret config like URLs and flags.
- Use Environments (`staging`, `production`) with required reviewers and branch rules for deploy secrets.
- Prefer OIDC (`id-token: write`) to AWS, Azure and GCP: no long-lived cloud keys stored at all.
- Pass secrets to a step via `env:`, never inline in `run:` strings, and never `echo` them.
- Mask derived values: `echo "::add-mask::$TOKEN"` before using them.
- Commit `.env.example` with names and fake values; keep `.env` in `.gitignore`.
- Turn on Secret scanning and Push protection in Settings, Code security.
- Rotate every secret on a schedule and immediately when a contributor with access leaves.

## Pitfalls
- `pull_request_target` with checkout of the PR head runs untrusted code with your secrets. Avoid it or never check out PR code there.
- Secrets printed through `set -x` or verbose tool logs; GitHub masks exact matches only, not base64 or split values.
- A leaked key is compromised even after the commit is removed; rotate first, clean history second.
- Organization secrets shared with "all repositories" spread blast radius; scope them to selected repos.

## Done when
- [ ] No secret values exist in the repo or its history (`gitleaks detect` is clean).
- [ ] Deploy secrets live in a protected environment.
- [ ] Cloud deploys use OIDC.
- [ ] Push protection is enabled.
