---
id: sec-cors-done-right
title: CORS Done Right
category: security
tags: [cors, api, headers, credentials]
summary: Configure CORS with an exact origin allowlist, correct credentials handling and preflight caching, without wildcard reflection.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CORS Done Right

**Use when:** A browser frontend on one origin calls an API on another, or CORS errors are being 'fixed' with wildcards.

## Quick start
```js
import cors from 'cors';
const ALLOWED = ['https://riyadhshop.sa', 'https://admin.riyadhshop.sa'];
app.use(cors({
  origin: (origin, cb) => cb(null, !origin || ALLOWED.includes(origin)),   // exact match only
  credentials: true, methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-XSRF-TOKEN'], maxAge: 600
}));
```
```bash
curl -si -X OPTIONS https://api.example.sa/orders -H "Origin: https://evil.example" \
  -H "Access-Control-Request-Method: POST" | grep -i access-control   # expect no allow-origin
```

## Core moves
- CORS relaxes the same-origin policy; it is not an auth control. Without CORS headers, browsers block reads by default.
- Match origins exactly against a list; do not use `endsWith('example.sa')` (matches `evilexample.sa`) or unanchored regex.
- `Access-Control-Allow-Origin: *` is fine only for public, unauthenticated data and cannot be used with credentials.
- Never reflect the request `Origin` blindly together with `Access-Control-Allow-Credentials: true`.
- Add `Vary: Origin` when the response depends on the origin so caches do not mix them (the cors package does this).
- Do not allow `null` origin; sandboxed iframes and file URLs send it.
- Cache preflights with `Access-Control-Max-Age: 600` to cut OPTIONS traffic.

## Pitfalls
- Allowing `http://` variants of your domain in production lets a network attacker in.
- Fixing a local dev CORS error by setting `*` in production config.
- Server-to-server calls are not affected by CORS; do not rely on it to protect an API.
- Forgetting that CORS does not stop the request from reaching the server; CSRF protections are still needed.

## Done when
- [ ] Preflight from an unlisted origin gets no `Access-Control-Allow-Origin`.
- [ ] No route combines wildcard or reflected origin with credentials.
- [ ] `Vary: Origin` is present on CORS responses.
- [ ] Dev origins are configured only in dev.
