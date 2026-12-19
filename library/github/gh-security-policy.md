---
id: gh-security-policy
title: SECURITY.md and vulnerability reporting
category: github
tags: [security-policy, vulnerability-disclosure, advisories, private-reporting, cve]
summary: Publish SECURITY.md, enable private vulnerability reporting and handle reports through GitHub Security Advisories.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SECURITY.md and vulnerability reporting

**Use when:** a repo is public and people may find security bugs, or a report has just arrived.

## Quick start
```markdown
<!-- SECURITY.md -->
# Security Policy

## Supported versions
| Version | Supported |
| ------- | --------- |
| 2.x     | Yes       |
| 1.x     | Security fixes until 2027-06-30 |
| < 1.0   | No        |

## Reporting a vulnerability
Please do not open a public issue. Use **Security, Report a vulnerability** on this repo
(private reporting), or email security@example.com.

Include: affected version, steps to reproduce, impact, and any proof of concept.
You will get a reply within 3 business days and a fix or plan within 30 days.
We credit reporters in the advisory unless you ask us not to.
```
Enable private reporting: Settings, Code security, Private vulnerability reporting, Enable.

## Core moves
- Turn on Dependabot alerts, secret scanning and push protection in the same settings page.
- Handle reports in a draft Security Advisory: it gives a private fork to fix in, and can request a CVE.
- Fix on the private fork, release a patched version, then publish the advisory so Dependabot alerts users.
- Severity: use CVSS in the advisory form; be honest, not dramatic.
- Credit the reporter by GitHub handle in the advisory.
- Keep the supported versions table current with each major release.

## Pitfalls
- Fixing in a public PR titled "fix XSS in login" discloses the bug before users can update.
- No reply for weeks pushes reporters to disclose publicly; acknowledge fast even if the fix takes time.
- An unmonitored security email address; test it.
- Bounty promises you cannot keep; say plainly if there is no bounty.

## Done when
- [ ] SECURITY.md lists supported versions, the private channel and response times.
- [ ] Private vulnerability reporting is enabled.
- [ ] Dependabot alerts and secret scanning are on.
- [ ] Maintainers know how to open a draft advisory.
