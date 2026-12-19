---
id: sec-content-security-policy
title: Content Security Policy
category: security
tags: [csp, headers, xss, nonce]
summary: Deploy a nonce-based strict CSP that blocks injected scripts, starting in report-only mode and tightening to enforcement.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Content Security Policy

**Use when:** Hardening any website against XSS and data injection, or a CSP exists but contains unsafe-inline or wildcard sources.

## Quick start
```js
// Express: per-request nonce + strict-dynamic CSP
import crypto from 'node:crypto';
app.use((req, res, next) => {
  res.locals.nonce = crypto.randomBytes(16).toString('base64');
  res.setHeader('Content-Security-Policy', [
    `script-src 'nonce-${res.locals.nonce}' 'strict-dynamic' https: 'unsafe-inline'`,
    "object-src 'none'", "base-uri 'none'", "frame-ancestors 'none'",
    "form-action 'self'", "upgrade-insecure-requests", "report-to csp"
  ].join('; '));
  res.setHeader('Reporting-Endpoints', 'csp="/csp-report"');
  next();
});
// template: <script nonce="<%= nonce %>" src="/app.js"></script>
```

## Core moves
- Strict CSP = nonces or hashes + `'strict-dynamic'`; `https:` and `'unsafe-inline'` are only fallbacks old browsers use and modern ones ignore when a nonce is present.
- Generate a fresh 128-bit nonce per response; a static nonce is no protection.
- Always add `object-src 'none'`, `base-uri 'none'` and `frame-ancestors 'none'` (or `'self'`).
- Roll out with `Content-Security-Policy-Report-Only` for 1 to 2 weeks, collect reports, fix, then enforce.
- Static sites without a server: use hashes (`'sha256-...'`) of inline scripts generated at build time.
- Move inline event handlers (`onclick=`) into JS listeners; CSP blocks them.
- Validate with Google CSP Evaluator and `curl -sI https://site | grep -i content-security`.

## Pitfalls
- Allowlisting CDNs like `cdnjs.cloudflare.com` allows any script hosted there, including old Angular gadgets; prefer nonces.
- Caching HTML with a nonce in a CDN reuses the nonce; disable caching for those pages or use hashes.
- `unsafe-eval` needed by old template libraries; replace the library rather than weaken CSP.
- Report endpoints flooded by browser extensions; filter `source-file` values starting with `chrome-extension`.

## Done when
- [ ] CSP is enforced, not report-only.
- [ ] CSP Evaluator shows no high-severity findings.
- [ ] No `unsafe-inline` takes effect for scripts in modern browsers.
- [ ] Violation reports are collected and reviewed.
