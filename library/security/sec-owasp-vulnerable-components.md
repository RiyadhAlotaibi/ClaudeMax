---
id: sec-owasp-vulnerable-components
title: OWASP A06: Vulnerable and Outdated Components
category: security
tags: [owasp, sca, sbom, patching]
summary: Inventory every dependency with an SBOM, scan it for known CVEs, and patch on a defined schedule with automated PRs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP A06: Vulnerable and Outdated Components

**Use when:** Any project with third-party packages, base images or plugins (npm, pip, NuGet, Maven, WordPress plugins).

## Quick start
```bash
# SBOM (CycloneDX) for the repo, then scan it
syft dir:. -o cyclonedx-json > sbom.json
grype sbom:sbom.json --fail-on high
# Or ecosystem tools
npm audit --omit=dev --audit-level=high
pip-audit -r requirements.txt
dotnet list package --vulnerable --include-transitive
```

## Core moves
- Generate an SBOM per release (Syft or `cyclonedx-npm`) and store it with the build artifact.
- Scan in CI and fail on High/Critical with a fix available; review Medium weekly.
- Patch SLA example: Critical 48 h, High 7 days, Medium 30 days, measured from advisory date.
- Use Dependabot or Renovate for grouped weekly PRs; see sec-dependency-scanning.
- Pin versions with a lockfile (`package-lock.json`, `poetry.lock`, `packages.lock.json`) and commit it.
- Remove unused dependencies (`npx depcheck`, `pip-autoremove`, `deptry`) to shrink the attack surface.
- Track end-of-life runtimes (endoflife.date): Node, Python, PHP, .NET versions past EOL get no patches.

## Pitfalls
- Scanning only direct dependencies; most CVEs are transitive.
- Ignoring base image CVEs; scan containers too (sec-container-scanning).
- Blanket `npm audit fix --force` can jump major versions and break things; review the diff and run tests.
- Abandoned packages with no CVE yet are still a risk; check last release date and maintainers.

## Done when
- [ ] An SBOM exists for the current release.
- [ ] CI fails on High/Critical vulnerabilities with a fix.
- [ ] Automated update PRs are enabled and merged on schedule.
- [ ] No runtime or framework is past end of life.
