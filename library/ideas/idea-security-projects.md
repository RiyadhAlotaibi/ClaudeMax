---
id: idea-security-projects
title: Security project ideas (defensive)
category: ideas
tags: [security, defensive, projects, blue-team, portfolio]
summary: Generate defensive security project ideas that protect real users and build a portfolio: hardening tools, detectors, audits and education.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Security project ideas (defensive)

**Use when:** you want security projects that help people and show skill, without attacking systems you do not own.

## Quick start
```text
Pick a group you know, list what hurts them, build the defensive tool:
  who: small store owners, families, students, devs, clinics
  hurt: phishing on WhatsApp, weak passwords, leaked keys in repos, outdated plugins, exposed admin pages
  build: checker, detector, hardening script, training game, audit report template
Rule: test only on your own systems, labs (local VMs, intentionally vulnerable apps you run yourself) or with written permission.
```

## Example run
Group: small Saudi online stores on WordPress or custom PHP.
Pains: outdated plugins, admin at `/wp-admin` with weak passwords, no backups, no security headers.
Ideas:
1. `store-guard`: a CLI that checks YOUR site's headers (CSP, HSTS, X-Frame-Options), TLS expiry, robots exposure and prints fixes in Arabic.
2. A GitHub Action that blocks commits containing API keys (regex plus entropy) for small teams.
3. "Phishing or not": a WhatsApp-style quiz game in Arabic teaching families to spot fake delivery SMS and bank messages.
4. A one-page backup and incident checklist for stores, with a printable version.
Pick: `store-guard`. Clear users, measurable fixes, safe scope.

## Core moves
- Defensive scope only: hardening, detection, education, response.
- Ship with a "run against your own domain" notice and checks that are passive (headers, configs), not intrusive.
- Explain findings in plain Arabic and English with exact fix steps.
- Show before and after: header score improved from F to A on your own test site.

## Pitfalls
- Scanning other people's sites "to help". Get written permission or do not.
- Tools that could be repurposed for attacks without safeguards. Keep them defensive and passive.
- Jargon-heavy output small owners cannot act on.

## Done when
- [ ] Target group and their top 3 pains written.
- [ ] One defensive tool built and tested on your own system.
- [ ] README states legal and ethical scope clearly.
