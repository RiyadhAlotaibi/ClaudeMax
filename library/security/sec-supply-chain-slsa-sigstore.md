---
id: sec-supply-chain-slsa-sigstore
title: Supply Chain Security: SLSA and Sigstore
category: security
tags: [supply-chain, slsa, sigstore, provenance]
summary: Protect builds and releases with SLSA provenance, keyless Sigstore signing, pinned actions and verification before deploy.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Supply Chain Security: SLSA and Sigstore

**Use when:** Publishing packages, container images or release binaries, or hardening CI so a compromised dependency or runner cannot ship code.

## Quick start
```bash
# Keyless sign and verify a container image with cosign (GitHub Actions OIDC identity)
cosign sign --yes registry.example.sa/api@sha256:abc...
cosign verify registry.example.sa/api@sha256:abc... \
  --certificate-identity-regexp '^https://github.com/riyadh-org/api/.github/workflows/release.yml@refs/tags/v' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
# npm provenance on publish
npm publish --provenance --access public     # (ask first)
```

## Core moves
- SLSA Build L2/L3: builds run on a hosted platform, produce signed provenance, and builders cannot be tampered with by the build steps.
- Use `slsa-framework/slsa-github-generator` or `actions/attest-build-provenance` to emit provenance; verify with `gh attestation verify file --repo owner/repo`.
- Sign images and blobs keylessly with cosign; signatures and certs are logged in the Rekor transparency log.
- Enforce at deploy: Kyverno `verifyImages` or Sigstore policy-controller rejects unsigned images.
- Pin third-party GitHub Actions by full commit SHA, set `permissions: contents: read` by default, and grant write per job.
- Check project health with OpenSSF Scorecard: `scorecard --repo=github.com/owner/repo`.
- Protect release branches: required reviews, signed tags, no direct pushes, CODEOWNERS for workflow files.
- Generate and attach an SBOM to every release (sec-owasp-vulnerable-components).

## Pitfalls
- `pull_request_target` workflows that check out PR code with secrets available; keep untrusted code away from secrets.
- Typosquatted packages; review new dependencies and use lockfiles with integrity hashes.
- Signing without verifying anywhere gives no protection.
- Self-hosted runners shared between public forks and private jobs.

## Done when
- [ ] Release artifacts have signed provenance and signatures in Rekor.
- [ ] Deploy pipeline or cluster admission verifies signatures.
- [ ] All actions are SHA-pinned with minimal token permissions.
- [ ] Scorecard score is tracked and improving.
