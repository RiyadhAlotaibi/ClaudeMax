---
id: sec-secure-code-review
title: Secure Code Review Checklist
category: security
tags: [code-review, checklist, secure-coding, pull-requests]
summary: Review pull requests for security with a focused checklist covering input, auth, data, secrets, dependencies and error handling.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Secure Code Review Checklist

**Use when:** Reviewing a PR or a codebase for security issues, especially changes to auth, payments, uploads, queries or infrastructure.

## Quick start
```bash
# Find the risky areas in a diff first
git diff origin/main...HEAD --stat
git diff origin/main...HEAD | rg -n "query\(|exec|eval\(|innerHTML|dangerouslySetInnerHTML|pickle|yaml\.load|shell=True|md5|sha1\(|Math\.random|verify=False|rejectUnauthorized: false"
semgrep scan --config p/default --baseline-commit origin/main
```

## Core moves
- Inputs: every new input validated by schema; types, lengths, ranges and allowlists.
- Injection sinks: SQL, shell, HTML, templates, paths, LDAP, XML parsers (disable external entities).
- AuthN/AuthZ: new routes covered by auth middleware and object-level ownership checks.
- Data: no PII or secrets in logs, responses return explicit fields, sensitive fields encrypted.
- Crypto: no MD5/SHA1 for security, `Math.random` for tokens, or custom crypto; use `crypto.randomBytes`, `secrets.token_urlsafe`.
- TLS: no `verify=False`, `rejectUnauthorized: false` or `ServerCertificateValidationCallback = (...) => true`.
- Errors: fail closed, no stack traces to users, exceptions do not skip authorization.
- Dependencies: new packages checked for maintenance, popularity, licence and typosquatting.
- Config and infra: no debug flags, wildcard CORS, public buckets or broadened IAM in the diff.

## Pitfalls
- Reviewing only the diff; check callers and the data flow into changed functions.
- Trusting tests that only cover the happy path; ask for a negative test (wrong user, bad input).
- Huge PRs; ask to split security-sensitive changes out.
- Approving TODO security fixes 'for later' without a ticket.

## Done when
- [ ] Each checklist area is considered for the changed code.
- [ ] SAST runs clean on the diff or findings are triaged.
- [ ] Negative tests exist for new auth or validation logic.
- [ ] Review comments are resolved or ticketed.
