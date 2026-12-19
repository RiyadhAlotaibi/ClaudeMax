---
name: security
description: Defensive security for websites, APIs and apps - harden like RiyadhShop (security headers and CSP, rate limits, login lockout, input validation, SQL injection and XSS prevention, safe uploads, CSRF, secrets handling, bot and scanner blocking, robots.txt, security.txt, custom 404) and review code for vulnerabilities. Use when the user says secure, protect, حماية, اختراق, hardening, pentest my own site, or before launching.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Security hardening

Defensive work only: protect what the user owns, test their own systems, explain risks. No attacks, malware or evasion against others.

## Launch checklist (web app or API)

1. Transport: HTTPS everywhere, HSTS, secure cookies (`HttpOnly`, `Secure`, `SameSite=Lax` or `Strict`).
2. Headers: Content-Security-Policy without `unsafe-inline` where possible, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `frame-ancestors 'none'`, remove `X-Powered-By`.
3. Input: validate every input on the server with a schema (type, length, range, format). Reject, do not repair.
4. Injection: parameterized queries or an ORM only; never build SQL, shell commands or file paths from input. Escape output by default (templating auto-escape), sanitize any HTML users may submit.
5. Auth: strong password hashing (argon2id or bcrypt), login rate limit and lockout with a delay, generic error messages, session rotation on login, optional 2FA, secure password reset tokens that expire.
6. Access control: check ownership on every object read and write (no IDOR); admin routes behind role checks on the server.
7. CSRF: tokens or SameSite cookies plus origin checks for state-changing requests.
8. Uploads: allow-list types, check magic bytes not only the extension, size limits, random file names, store outside the web root or on object storage, never execute.
9. Rate limits and a light firewall: per IP and per account limits, block known scanner user agents and obvious probe paths (`/.env`, `/wp-admin` on non-WordPress sites, `/.git`), limit body size, reject suspicious payloads with JSON errors.
10. Secrets: environment variables or a secret manager, never in the repo; rotate anything that leaked.
11. Errors and logs: no stack traces to users; log security events without passwords or tokens.
12. Dependencies: `npm audit`, `pip-audit`, Dependabot; update before launch.
13. Public files: `robots.txt`, `/.well-known/security.txt` with a contact, a friendly custom 404 that leaks nothing.
14. Backups and recovery: automated backups, a tested restore.

## Reviewing code

Search for the dangerous sinks first (`eval`, `exec`, `innerHTML`, `dangerouslySetInnerHTML`, raw SQL strings, `child_process`, `pickle`, `deserialize`, file paths from requests), then trace back to the input. Report each finding with severity, the exact line, a real exploit scenario and the fix. Fix the high ones, add a test for each.

## Honest limits

No system is unhackable. Say "much harder to attack" and list what remains: zero-days in dependencies, weak admin passwords, phishing, the hosting provider.

Library: `node <plugin-root>/scripts/library.mjs list security` for 60 focused playbooks (CSP, JWT, OAuth, uploads, WAF rules, secrets scanning, threat modeling and more).
