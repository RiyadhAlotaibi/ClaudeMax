---
id: sec-dependency-scanning
title: Dependency Scanning: npm audit, pip-audit, Dependabot, OSV
category: security
tags: [sca, dependabot, osv-scanner, npm-audit]
summary: Scan npm, PyPI, NuGet, Go and Cargo dependencies for CVEs locally and in CI, and keep them current with Dependabot.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Dependency Scanning: npm audit, pip-audit, Dependabot, OSV

**Use when:** Adding vulnerability scanning to a project or CI pipeline, or triaging an audit report.

## Quick start
```bash
npm audit --omit=dev --audit-level=high        # Node, prod deps only
pip-audit -r requirements.txt --strict          # Python (PyPA)
osv-scanner scan -r .                           # any lockfile: npm, pip, go, cargo, maven, nuget
cargo audit                                     # Rust (RustSec)
govulncheck ./...                               # Go, reports only reachable vulns
```
```yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: "/"
    schedule: { interval: weekly }
    groups: { minor-and-patch: { update-types: [minor, patch] } }
  - package-ecosystem: github-actions
    directory: "/"
    schedule: { interval: weekly }
```

## Core moves
- Enable Dependabot alerts and security updates in repo Settings, Code security; add `dependabot.yml` for version updates.
- Group minor and patch updates to cut PR noise; keep majors separate for review.
- Run OSV-Scanner in CI as one tool for all ecosystems: `google/osv-scanner-action`.
- `govulncheck` uses call-graph reachability, so prioritize its findings over plain manifest matches.
- Triage with EPSS and CISA KEV: a CVE in KEV is exploited in the wild, patch first.
- Record accepted risks with an expiry, e.g. `osv-scanner.toml` `[[IgnoredVulns]] id = "GHSA-..." ignoreUntil = 2027-03-01 reason = "not reachable"`.
- Keep GitHub Actions pinned to commit SHAs and let Dependabot bump them.

## Pitfalls
- `npm audit` counts dev-only issues in build tools; use `--omit=dev` for the production picture but still patch dev tooling.
- Auto-merging updates without tests; require CI green before merge.
- Ignoring a finding forever with no expiry date or reason.
- Scanning the manifest only (`package.json`) instead of the lockfile misses resolved transitive versions.

## Done when
- [ ] CI fails on High/Critical vulnerabilities in production dependencies.
- [ ] Dependabot or Renovate PRs arrive weekly and get merged.
- [ ] Every ignored vulnerability has a reason and expiry.
- [ ] Lockfiles are committed for every package manager in the repo.
