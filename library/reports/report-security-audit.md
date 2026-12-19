---
id: report-security-audit
title: Security Audit Report
category: reports
tags: [security, audit, findings, cvss, remediation, defensive]
summary: Write a defensive security audit report with scope, severity-ranked findings, evidence, fixes and a retest plan, from scanner output.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Security Audit Report

**Use when:** a review of the user's own site, app, server or dependencies is done and the results must be handed to owners who will fix them.

## Quick start
Collect read-only evidence from systems the user owns:
```bash
npm audit --json > npm-audit.json
pip-audit -f json -o pip-audit.json          # install first (ask first): pip install pip-audit
curl -sI https://example-shop.sa | grep -iE "strict-transport|content-security|x-frame|x-content-type|referrer"
```
Turn npm audit into rows:
```python
import json
a = json.load(open("npm-audit.json"))
rows = sorted(({"pkg": k, "sev": v["severity"], "fix": bool(v.get("fixAvailable"))}
               for k, v in a["vulnerabilities"].items()),
              key=lambda r: ["critical","high","moderate","low","info"].index(r["sev"]))
```

## Recipe
Report sections, in this order:
1. Executive summary: overall rating, counts by severity, top 3 risks in business terms.
2. Scope and method: targets, dates, tools, what was out of scope, permission holder.
3. Findings table: ID, title, severity, asset, status.
4. One page per finding: description, impact, evidence (redacted), steps to reproduce on the owned system, fix, references (CWE, OWASP).
5. Remediation plan: owner and due date per finding.
6. Retest results and residual risk.

## Core moves
- Severity scale with SLAs: Critical fix in 48 h, High 7 days, Medium 30 days, Low 90 days.
- Use CVSS v3.1 or v4.0 base score, then adjust priority for real exposure (internet facing, data handled).
- IDs are stable (`SEC-2026-001`) so tickets and retests refer to the same finding.
- Evidence is a screenshot or command output with secrets, tokens and personal data redacted.
- Every finding has a concrete fix: config line, package version, code change. "Improve security" is not a fix.
- Map findings to OWASP Top 10 (2021) categories, for example A05 Security Misconfiguration.
- Mark the document confidential and limit distribution; it is a map of weaknesses.

## Pitfalls
- Dumping raw scanner output. Deduplicate, verify, and remove false positives first.
- Including working exploit code. Describe the issue and the fix; this is a defensive document.
- Testing systems without written permission from the owner. Scope section must name it.
- Severity inflation: a missing header on a static brochure site is Low, not High.

## Done when
- [ ] Scope and permission are stated.
- [ ] Every finding has severity, evidence, fix and owner.
- [ ] Secrets and personal data are redacted.
- [ ] Retest date is set.
