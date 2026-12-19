---
id: sec-secure-cookies-sessions
title: Secure Cookies and Sessions
category: security
tags: [cookies, sessions, samesite, session-fixation]
summary: Configure session cookies with Secure, HttpOnly, SameSite and __Host- prefix, plus rotation, idle and absolute timeouts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Secure Cookies and Sessions

**Use when:** Setting up or reviewing cookie-based login sessions in any web framework.

## Quick start
```js
// express-session behind a TLS proxy
app.set('trust proxy', 1);
app.use(session({
  name: '__Host-sid', secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false,
  store: new RedisStore({ client: redis }),
  cookie: { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 1000 * 60 * 60 * 8 },
  rolling: true
}));
```
```http
Set-Cookie: __Host-sid=Yx...; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=28800
```

## Core moves
- Session ids need at least 128 bits of randomness from a CSPRNG; frameworks do this, never roll your own.
- `__Host-` prefix forces Secure, Path=/ and no Domain, so subdomains cannot set or overwrite it.
- Regenerate the id after login and privilege changes (`req.session.regenerate`, Django `cycle_key`, PHP `session_regenerate_id(true)`).
- Idle timeout 15 to 30 min for admin and banking style apps, 8 to 24 h for shops; absolute timeout 7 to 30 days.
- Store sessions server side (Redis, DB) so logout and 'log out all devices' can delete them.
- Logout must destroy the server session and clear the cookie (`Max-Age=0`).
- If using JWT in cookies, keep them short-lived (5 to 15 min) with a rotating refresh token (sec-jwt-pitfalls).

## Pitfalls
- Forgetting `trust proxy` behind nginx makes Express refuse to set Secure cookies.
- Putting user data or roles in unsigned cookies; anything client-side must be signed or server-stored.
- `SameSite=None` without need reopens CSRF; use it only for real cross-site embeds.
- Long-lived sessions not invalidated after password change.

## Done when
- [ ] DevTools shows the session cookie with Secure, HttpOnly, SameSite and `__Host-` prefix.
- [ ] Session id changes on login.
- [ ] Logout and password change kill server-side sessions.
- [ ] Idle and absolute timeouts are enforced and tested.
