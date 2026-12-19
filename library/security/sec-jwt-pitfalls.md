---
id: sec-jwt-pitfalls
title: JWT Pitfalls and Safe Use
category: security
tags: [jwt, tokens, authentication, jose]
summary: Use JWTs safely: pinned algorithms, verified claims, short expiry, refresh rotation and server-side revocation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# JWT Pitfalls and Safe Use

**Use when:** An app issues or verifies JSON Web Tokens for sessions, APIs or SSO.

## Quick start
```js
import { jwtVerify, SignJWT } from 'jose';
const key = new TextEncoder().encode(process.env.JWT_SECRET);   // 32+ random bytes
const token = await new SignJWT({ sub: user.id, role: user.role })
  .setProtectedHeader({ alg: 'HS256' }).setIssuer('https://auth.example.sa')
  .setAudience('shop-api').setIssuedAt().setExpirationTime('10m').sign(key);
const { payload } = await jwtVerify(token, key, {
  algorithms: ['HS256'], issuer: 'https://auth.example.sa', audience: 'shop-api', clockTolerance: 30 });
```

## Core moves
- Pin accepted algorithms in verify (`algorithms: ['RS256']`); never trust the token's `alg` header, and reject `none`.
- Always verify `exp`, `iss` and `aud`; libraries skip `iss`/`aud` unless you pass them.
- HS256 secrets: at least 256 random bits (`openssl rand -base64 32`); weak secrets are cracked offline.
- Use RS256/EdDSA when other services verify tokens; publish a JWKS and rotate keys with `kid`.
- Access tokens 5 to 15 minutes; refresh tokens opaque, stored hashed server side, rotated on every use with reuse detection.
- Keep tokens out of localStorage when possible; an HttpOnly cookie limits XSS theft.
- Put only ids and coarse roles in claims; JWT payloads are base64, not encrypted.

## Pitfalls
- `jwt.decode()` does not verify; only use `verify` for auth decisions.
- RS256 to HS256 confusion: a library given the public key as an HMAC secret; pinning algorithms prevents it.
- No revocation: logout does nothing until expiry; keep a denylist of `jti` or use short expiry plus refresh revocation.
- Trusting `jku`/`x5u` header URLs to fetch keys; use a fixed JWKS URL.

## Done when
- [ ] Verification pins algorithm, issuer and audience.
- [ ] Access tokens expire in 15 minutes or less.
- [ ] Refresh tokens rotate and reuse triggers revocation of the family.
- [ ] Signing keys are 256+ bits and rotate with `kid`.
