---
id: sec-security-headers
title: HTTP Security Headers
category: security
tags: [headers, hsts, nginx, helmet]
summary: Ship the full set of browser security headers in nginx, Express, ASP.NET or Netlify and verify an A grade.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# HTTP Security Headers

**Use when:** Launching or auditing a website and the response headers lack HSTS, nosniff, frame protection, referrer or permissions policy.

## Quick start
```nginx
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(self)" always;
add_header Cross-Origin-Opener-Policy "same-origin" always;
add_header Cross-Origin-Resource-Policy "same-site" always;
server_tokens off;
```

## Core moves
- Express: `app.use(helmet())` sets sane defaults; tune `contentSecurityPolicy` separately.
- ASP.NET Core: middleware `ctx.Response.Headers["X-Content-Type-Options"] = "nosniff";` or the NetEscapades.AspNetCore.SecurityHeaders package.
- Netlify/Cloudflare Pages: put headers in `_headers` file: `/*` then indented `  X-Frame-Options: DENY`.
- `X-XSS-Protection` is obsolete; set `0` or omit it, rely on CSP instead.
- Use `frame-ancestors` in CSP as the modern replacement for X-Frame-Options; keep both for old browsers.
- Add `Cache-Control: no-store` on authenticated pages and API responses with personal data.
- Verify: `curl -sI https://site | sort` and securityheaders.com; Mozilla Observatory for a second opinion.

## Pitfalls
- nginx `add_header` in a `location` block drops all headers inherited from `server`; repeat them or use an include file.
- Forgetting `always` means headers are missing on 4xx/5xx responses.
- HSTS `preload` is hard to undo; only add it when every subdomain serves HTTPS.
- COEP `require-corp` breaks third-party embeds; test before enabling.

## Done when
- [ ] securityheaders.com shows grade A or A+.
- [ ] Headers appear on error responses too.
- [ ] Authenticated responses carry `Cache-Control: no-store`.
- [ ] No `Server` version or `X-Powered-By` leaks.
