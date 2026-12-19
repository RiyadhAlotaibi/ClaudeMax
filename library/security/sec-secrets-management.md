---
id: sec-secrets-management
title: Secrets Management and Secret Scanning
category: security
tags: [secrets, gitleaks, vault, env]
summary: Keep secrets out of git with gitleaks pre-commit and CI scanning, store them in a manager, and rotate any that leaked.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Secrets Management and Secret Scanning

**Use when:** A repo might contain API keys or passwords, you are setting up CI secrets, or a key was committed by mistake.

## Quick start
```bash
# Scan the whole history of a repo you own
gitleaks git -v --report-path gitleaks.json .
# Scan staged changes only (fast pre-commit)
gitleaks git --pre-commit --staged -v
```
```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.21.2
    hooks: [{ id: gitleaks }]
```

## Core moves
- Commit `.env.example` with placeholder names only; add `.env`, `*.pem`, `*.key`, `secrets.*` to `.gitignore`.
- Store real secrets in a manager: GitHub Actions secrets, AWS Secrets Manager, Azure Key Vault, Doppler, HashiCorp Vault, or `dotnet user-secrets` for local dev.
- Enable GitHub secret scanning and push protection on every repo (Settings, Code security).
- Run gitleaks in CI on every PR: `gitleaks git --log-opts="origin/main..HEAD" --exit-code 1`.
- Use short-lived credentials: GitHub OIDC to AWS/Azure/GCP instead of long-lived cloud keys in CI.
- Allowlist false positives in `.gitleaks.toml` with `[allowlist] paths = ['''fixtures/''']`, never by disabling the scan.
- Rotate on a schedule (90 days for static keys) and immediately on suspected exposure.

## Pitfalls
- Deleting a leaked key in a new commit does not remove it from history or forks; rotate the key first, then clean history (git filter-repo) if needed (ask first).
- Secrets printed by CI logs (`set -x`, `echo $TOKEN`); mask and avoid echoing.
- Frontend bundles: anything in `NEXT_PUBLIC_` or `VITE_` is public by design.
- Docker images keep secrets in layers when using `ARG`/`COPY`; use BuildKit `--secret`.

## Leak response
1. Revoke or rotate the credential at the provider (ask first).
2. Check provider logs for use since the commit time.
3. Remove from history only after rotation; force-pushing rewrites shared history (ask first).

## Done when
- [ ] gitleaks history scan reports zero findings or all are rotated and allowlisted.
- [ ] Pre-commit hook and CI scan are active.
- [ ] Push protection is on in GitHub.
- [ ] CI uses OIDC or managed secrets, no plaintext keys in workflow files.
