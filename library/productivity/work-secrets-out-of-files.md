---
id: work-secrets-out-of-files
title: Keeping secrets out of files
category: productivity
tags: [secrets, env, gitignore, gitleaks, credentials, security]
summary: Keep API keys and passwords out of code, docs and git with env files, secret stores and scanners, and respond fast when one leaks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Keeping secrets out of files

**Use when:** a project needs API keys, tokens or database passwords, before any commit or publish, and whenever a secret might have leaked.

## Quick start
```bash
# 1. Ignore local secret files before creating them
printf '.env\n.env.*\n!.env.example\n*.pem\n*.key\nsecrets/\n' >> .gitignore
# 2. Document variables with fake values only
cat > .env.example <<'EOF2'
# Salla API (sandbox). Real value lives in .env, never committed.
SALLA_CLIENT_ID=your-client-id
SALLA_CLIENT_SECRET=change-me
DATABASE_URL=postgres://user:password@localhost:5432/app
EOF2
# 3. Scan before committing
gitleaks detect --source . --no-banner          # whole history (install: winget/brew, ask first)
gitleaks protect --staged --no-banner           # only what is staged
```
The user copies `.env.example` to `.env` and fills real values themselves.

## Core moves
- Read secrets from the environment: `process.env.SALLA_CLIENT_SECRET`, `os.environ["DATABASE_URL"]`, `$env:VT_API_KEY`. Fail fast with a clear message when missing.
- Local dev: `.env` loaded by the framework or `dotenv`. CI: GitHub Actions secrets (`gh secret set NAME`, the user pastes the value at the prompt). Servers: the host's secret manager or environment settings.
- OS secret stores for personal scripts: Windows Credential Manager via the `SecretManagement` module, macOS Keychain (`security find-generic-password -s name -w`), Linux `secret-tool`.
- Pre-commit guard: add gitleaks as a pre-commit hook so leaks are blocked before they exist.
- Never paste real secrets into chats, issues, logs, screenshots or notes. Refer to them by name ("the Salla sandbox secret").
- Client-side code is public: anything in browser JS or a mobile app bundle is not a secret. Keep secret calls on a server.

## If a secret leaked
1. Revoke or rotate it at the provider immediately (the user does this in the provider dashboard).
2. Remove it from the code and use the environment instead.
3. History still contains it: rotation is the real fix; rewriting history (`git filter-repo`) is optional and needs explicit approval because it rewrites shared history.
4. Check the provider's logs for misuse since the leak time.

## Pitfalls
- Committing `.env` once and adding it to `.gitignore` later: it stays tracked. Run `git rm --cached .env` (ask first) and rotate.
- `.env.example` with real values "just for now". Use obvious fakes.
- Printing environment variables in debug logs or error pages.

## Done when
- [ ] `.gitignore` covers env files and keys before they exist.
- [ ] `.env.example` lists every variable with fake values.
- [ ] gitleaks reports no findings on history and staged changes.
- [ ] No secret value appears in code, docs, logs or chat.
