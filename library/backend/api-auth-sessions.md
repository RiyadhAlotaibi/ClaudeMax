---
id: api-auth-sessions
title: Session authentication
category: backend
tags: [auth, sessions, cookies, csrf, argon2]
summary: Log users in with server-side sessions in secure HttpOnly cookies, Argon2id password hashing, CSRF protection and session rotation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Session authentication

**Use when:** you own the web frontend and backend on the same site. Sessions are simpler and easier to revoke than JWTs for first-party apps.

## Quick start (Node)
```bash
npm i argon2   # (ask first)
```
```ts
import argon2 from 'argon2';
import crypto from 'node:crypto';

export async function register(email: string, password: string) {
  const hash = await argon2.hash(password, { type: argon2.argon2id, memoryCost: 19456, timeCost: 2 });
  return db.user.create({ data: { email: email.toLowerCase(), passwordHash: hash } });
}

export async function login(req, res) {
  const user = await db.user.findUnique({ where: { email: req.body.email.toLowerCase() } });
  const ok = user && await argon2.verify(user.passwordHash, req.body.password);
  if (!ok) return res.status(401).json({ title: 'Invalid email or password' }); // same message for both cases
  const id = crypto.randomBytes(32).toString('base64url');
  await redis.set(`sess:${id}`, JSON.stringify({ uid: user.id }), 'EX', 60 * 60 * 24 * 14);
  res.cookie('__Host-sid', id, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 14 * 864e5 });
  res.sendStatus(204);
}
```

## Core moves
- Cookie flags: `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, and the `__Host-` prefix (forces Secure, no Domain).
- Hash passwords with Argon2id (19 MiB, t=2) or bcrypt cost 12; never SHA-256.
- Rotate the session id on login and on privilege change to stop session fixation.
- Store sessions in Redis or the database so logout and "log out all devices" actually revoke them.
- CSRF: `SameSite=Lax` blocks most cases; add a double-submit token or check `Origin` on state-changing requests.
- Idle timeout (for example 30 min for admin, 14 days for shoppers) plus absolute timeout.
- Rate limit login per IP and per account (see `api-rate-limiting`) and check passwords against breached lists (HIBP k-anonymity API).

## Pitfalls
- Different errors for "no such user" and "wrong password" enable account enumeration.
- Storing the user object in a signed cookie means you cannot revoke it.
- Forgetting to destroy the server-side session on logout; clearing the cookie alone is not enough.

## Done when
- [ ] Cookies show HttpOnly, Secure, SameSite in DevTools.
- [ ] Logout and password change invalidate all other sessions.
- [ ] A cross-site form POST is rejected.
- [ ] Login is rate limited and returns a generic error.
