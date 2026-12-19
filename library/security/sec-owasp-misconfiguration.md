---
id: sec-owasp-misconfiguration
title: OWASP A05: Security Misconfiguration
category: security
tags: [owasp, hardening, debug-mode, defaults]
summary: Find and fix debug modes, default credentials, verbose errors, open admin panels and directory listings before launch.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP A05: Security Misconfiguration

**Use when:** Preparing a web app or server for production, or auditing an existing deployment for unsafe defaults.

## Quick start
```bash
# Quick external checks against your own site
curl -sI https://example.sa | grep -iE "server|x-powered-by|strict-transport|content-security"
curl -s -o /dev/null -w "%{http_code}\n" https://example.sa/.git/HEAD      # expect 404
curl -s -o /dev/null -w "%{http_code}\n" https://example.sa/.env           # expect 404
curl -s https://example.sa/does-not-exist | head -20                       # no stack trace
```

## Core moves
- Turn debug off: `DEBUG=False` (Django), `NODE_ENV=production`, `APP_DEBUG=false` (Laravel), `ASPNETCORE_ENVIRONMENT=Production`.
- Return generic error pages; log stack traces server side only.
- Remove version banners: `server_tokens off;` (nginx), `app.disable('x-powered-by')` (Express), `expose_php = Off`.
- Block dotfiles at the web server: nginx `location ~ /\.(?!well-known) { deny all; }`.
- Disable directory listing: nginx `autoindex off;`, Apache `Options -Indexes`.
- Change or remove every default account and sample app (Tomcat manager, phpMyAdmin, `admin/admin`).
- Put admin panels behind VPN, IP allowlist or SSO with MFA, and on a non-obvious path as an extra layer only.
- Keep config in code (IaC) and diff it in review so drift is visible.

## Pitfalls
- Cloud storage buckets and databases left public; see sec-cloud-aws-iam-s3.
- Staging environments with production data and debug on; treat them like production.
- Source maps shipped to production expose code; upload them to Sentry and do not serve them publicly.
- Swagger UI or GraphQL introspection open in production; restrict to authenticated staff.

## Done when
- [ ] `.git`, `.env`, backups (`*.bak`, `*.zip`) all return 404 from the public site.
- [ ] Error pages show no stack traces or framework versions.
- [ ] No default credentials remain; admin is behind MFA.
- [ ] securityheaders.com grade is A or better.
