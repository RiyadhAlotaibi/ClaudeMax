---
id: sec-open-redirect-prevention
title: Open Redirect Prevention
category: security
tags: [open-redirect, oauth, phishing, url-validation]
summary: Stop open redirects in login, logout and OAuth flows by allowing only relative paths or an exact allowlist of destinations.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Open Redirect Prevention

**Use when:** Code redirects to a URL from a query parameter such as `?next=`, `?returnUrl=` or `redirect_uri`.

## Quick start
```ts
// Allow only same-site relative paths
function safeNext(next: unknown, fallback = '/'): string {
  if (typeof next !== 'string') return fallback;
  if (!next.startsWith('/') || next.startsWith('//') || next.startsWith('/\\')) return fallback;
  const u = new URL(next, 'https://riyadhshop.sa');
  return u.origin === 'https://riyadhshop.sa' ? u.pathname + u.search + u.hash : fallback;
}
res.redirect(303, safeNext(req.query.next));
```

## Core moves
- Prefer relative paths only; reject `//evil.com`, `/\evil.com`, `https:`, `javascript:` and encoded variants.
- When external redirects are needed, map ids to URLs (`?to=partner1`) or check exact origins against an allowlist.
- OAuth: register exact `redirect_uri` values at the provider; never allow wildcard or prefix matching.
- Framework helpers: ASP.NET `Url.IsLocalUrl(returnUrl)`, Django `url_has_allowed_host_and_scheme`, Rails `redirect_to ..., allow_other_host: false` (Rails 7 default).
- Parse with a real URL parser and compare origins; string checks miss backslashes, tabs and Unicode tricks.
- Show an interstitial 'You are leaving the site' page for user-generated external links.

## Pitfalls
- `startsWith('https://riyadhshop.sa')` is bypassed by `https://riyadhshop.sa.evil.com`.
- Open redirects chained with OAuth leak authorization codes and tokens.
- Checking the URL before decoding, then the browser decodes `%2F%2F` into `//`.
- Logout redirects are forgotten; they need the same validation.

## Done when
- [ ] All redirect parameters go through one validator.
- [ ] Tests with `//evil.com`, `/\evil.com`, `https://evil.com` and `javascript:alert(1)` all fall back to the default.
- [ ] OAuth redirect URIs are exact-match registered.
- [ ] External links use an id map or an allowlist.
