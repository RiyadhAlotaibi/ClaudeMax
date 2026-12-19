---
id: sec-owasp-csrf
title: CSRF Protection
category: security
tags: [owasp, csrf, samesite, tokens]
summary: Block cross-site request forgery with SameSite cookies, synchronizer or double-submit tokens and Origin checks on state-changing requests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CSRF Protection

**Use when:** A site uses cookie-based sessions and has POST, PUT, PATCH or DELETE endpoints, including form posts and JSON APIs called from the browser.

## Quick start
```js
// Express: reject cross-origin state changes by Origin header (cheap, strong baseline)
const ALLOWED = new Set(['https://shop.example.sa']);
app.use((req, res, next) => {
  if (['GET','HEAD','OPTIONS'].includes(req.method)) return next();
  const origin = req.get('origin') || (req.get('referer') && new URL(req.get('referer')).origin);
  if (!origin || !ALLOWED.has(origin)) return res.status(403).send('CSRF check failed');
  next();
});
res.cookie('sid', id, { httpOnly: true, secure: true, sameSite: 'lax' });
```

## Core moves
- Set session cookies `SameSite=Lax` (or `Strict` for admin panels); this alone blocks most cross-site POSTs.
- Never change state on GET; GET must be safe so Lax cookies stay meaningful.
- Add a token for forms: Django `{% csrf_token %}`, Rails `protect_from_forgery`, ASP.NET `[ValidateAntiForgeryToken]`, Laravel `@csrf`.
- For SPAs use double submit: server sets a non-HttpOnly `XSRF-TOKEN` cookie, client echoes it in `X-XSRF-TOKEN`, server compares.
- Check `Origin` (fall back to `Referer`) against an allowlist on every unsafe method.
- Require `Content-Type: application/json` on JSON APIs; simple cross-site forms cannot send it without a CORS preflight.
- Use the `__Host-` cookie prefix for the CSRF and session cookie to stop subdomain overwrites.

## Pitfalls
- Token-based APIs using `Authorization: Bearer` from JS are not CSRF-prone, but cookie fallbacks reopen the hole.
- CORS with `credentials: true` and a reflected origin defeats every CSRF control.
- Login and logout forms need CSRF protection too (login CSRF plants an attacker session).
- Tokens in URLs leak through Referer and logs; keep them in headers or hidden form fields.

## Done when
- [ ] All session cookies have `SameSite` and `Secure` set.
- [ ] A cross-origin HTML form POST to each state-changing route returns 403.
- [ ] No GET route changes data.
- [ ] CORS never reflects arbitrary origins with credentials.
