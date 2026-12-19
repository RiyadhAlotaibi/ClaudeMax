---
id: gh-auth-tokens
title: Authentication with Git Credential Manager and tokens, without leaking them
category: github
tags: [authentication, git-credential-manager, pat, fine-grained-tokens, ssh, secrets]
summary: Authenticate Git and tools to GitHub with Credential Manager, SSH or fine-grained tokens, and keep every token out of repos and logs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Authentication with Git Credential Manager and tokens, without leaking them

**Use when:** setting up a machine, a push asks for a password, or a script or CI job needs GitHub access.

## Quick start
HTTPS with Git Credential Manager (bundled with Git for Windows):
```bash
git config --global credential.helper manager      # Windows; macOS: osxkeychain
git credential-manager github list                  # accounts GCM knows
git push                                            # opens the browser sign-in once; the user completes it
```
Or let gh configure Git:
```bash
gh auth login --web --git-protocol https
gh auth setup-git
```
SSH alternative:
```bash
ssh-keygen -t ed25519 -C "laptop"                   # (ask first)
gh ssh-key add ~/.ssh/id_ed25519.pub --title laptop # (ask first)
ssh -T git@github.com
```
Check a repo for leaked tokens before pushing:
```bash
gitleaks detect --source . --redact                 # install first (ask first)
git grep -nE "gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{50,}"
```

## Core moves
- Passwords no longer work for Git over HTTPS; use GCM, gh, SSH or a token.
- Prefer fine-grained personal access tokens: one repo or a few, minimal permissions, expiry of 30 to 90 days.
- Classic tokens with `repo` scope can access every repo you can; avoid them for scripts.
- Store tokens in the OS keychain or a secret manager; load them as env vars (`GH_TOKEN`) at runtime.
- In CI use `GITHUB_TOKEN` or a GitHub App installation token, not a personal token.
- Remote URLs must not contain tokens: check `git remote -v`; fix with `git remote set-url origin https://github.com/OWNER/REPO.git`.
- Review and revoke old tokens at Settings, Developer settings, Personal access tokens, and authorized OAuth apps.

## Pitfalls
- Tokens pasted into chats, screenshots, issues or `.env` files that get committed. GitHub push protection blocks many, but not all.
- `https://TOKEN@github.com/...` remotes save the token in `.git/config` and in shell history.
- Two accounts on one machine: GCM may pick the wrong one; use `git credential-manager github login` and per-repo `credential.username`.
- A leaked token must be revoked immediately; deleting the commit is not enough.

## Done when
- [ ] Git pushes work through GCM, gh or SSH with no token in remote URLs.
- [ ] Scripts read tokens from env vars or a secret store.
- [ ] Tokens are fine-grained with an expiry.
- [ ] A secret scan of the repo is clean.
