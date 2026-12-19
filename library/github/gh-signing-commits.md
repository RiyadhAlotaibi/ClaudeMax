---
id: gh-signing-commits
title: Signing commits with SSH or GPG
category: github
tags: [signing, ssh-signing, gpg, verified, security, vigilant-mode]
summary: Get the Verified badge on every commit by signing with an SSH key or GPG, and enable vigilant mode.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Signing commits with SSH or GPG

**Use when:** you want proof that commits really come from you, or a protected branch requires signed commits.

## Quick start
SSH signing (simplest, Git 2.34 or newer):
```bash
ssh-keygen -t ed25519 -C "signing key" -f ~/.ssh/id_ed25519_sign      # (ask first)
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519_sign.pub
git config --global commit.gpgsign true
git config --global tag.gpgsign true
gh ssh-key add ~/.ssh/id_ed25519_sign.pub --type signing --title "laptop signing"   # (ask first)
git commit --allow-empty -m "chore: test signed commit"
git log --show-signature -1
```
Local verification needs an allowed signers file:
```bash
echo "$(git config user.email) $(cat ~/.ssh/id_ed25519_sign.pub)" >> ~/.ssh/allowed_signers
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
```
GPG alternative:
```bash
gpg --full-generate-key                    # ed25519 or RSA 4096 (ask first)
gpg --list-secret-keys --keyid-format=long
git config --global user.signingkey <KEYID>
gpg --armor --export <KEYID>               # paste into GitHub, Settings, SSH and GPG keys
```

## Core moves
- The commit email must match a verified email on your GitHub account, or the badge shows Unverified.
- Upload the SSH key as a **Signing key**, not only an Authentication key.
- Enable vigilant mode (Settings, SSH and GPG keys) so unsigned commits under your name show as Unverified.
- Commits made in the GitHub web UI are signed by GitHub automatically.
- On Windows, use the OpenSSH agent: `Get-Service ssh-agent | Set-Service -StartupType Automatic` (ask first).
- Protect the key with a passphrase; the agent caches it per session.
- Require signed commits on `main` in branch rules once the whole team signs.

## Pitfalls
- Rebasing or amending someone else's commits re-signs them with your key, or drops signatures.
- Expired GPG keys make old commits show as unverified; extend the expiry instead of making a new key.
- CI bots that push commits need their own signing setup or a GitHub App.

## Done when
- [ ] New commits show Verified on GitHub.
- [ ] `git log --show-signature` verifies locally.
- [ ] Vigilant mode is on.
- [ ] Signing keys are passphrase protected.
