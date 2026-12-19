---
id: api-auth-jwt
title: JWT done right
category: backend
tags: [jwt, jose, access-token, refresh-token, auth]
summary: Use short-lived signed JWT access tokens with rotating refresh tokens, strict algorithm checks and revocation that actually works.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# JWT done right

**Use when:** mobile apps, third-party clients or many services need stateless verification. For a single first-party web app, prefer sessions (`api-auth-sessions`).

## Quick start (jose)
```bash
npm i jose   # (ask first)
```
```ts
import { SignJWT, jwtVerify, importPKCS8, createRemoteJWKSet } from 'jose';

const privateKey = await importPKCS8(process.env.JWT_PRIVATE_KEY!, 'EdDSA');
export const issue = (userId: string, roles: string[]) =>
  new SignJWT({ roles })
    .setProtectedHeader({ alg: 'EdDSA', kid: 'k2026-12' })
    .setSubject(userId).setIssuer('https://auth.example.sa').setAudience('shop-api')
    .setIssuedAt().setExpirationTime('10m').setJti(crypto.randomUUID())
    .sign(privateKey);

const jwks = createRemoteJWKSet(new URL('https://auth.example.sa/.well-known/jwks.json'));
export const verify = (token: string) =>
  jwtVerify(token, jwks, { issuer: 'https://auth.example.sa', audience: 'shop-api', algorithms: ['EdDSA'], clockTolerance: 30 });
```

## Refresh token rotation
```ts
// refresh tokens are opaque random strings stored hashed in the DB, not JWTs
async function refresh(oldToken: string) {
  const row = await db.refresh.findUnique({ where: { hash: sha256(oldToken) } });
  if (!row || row.expiresAt < new Date()) throw unauthorized();
  if (row.usedAt) { await db.refresh.revokeFamily(row.familyId); throw unauthorized(); } // reuse = theft
  await db.refresh.markUsed(row.id);
  return { access: await issue(row.userId, row.roles), refresh: await db.refresh.createInFamily(row.familyId) };
}
```

## Core moves
- Access tokens live 5 to 15 minutes; refresh tokens 7 to 30 days, rotated on every use.
- Pin `algorithms` when verifying; never accept `none` or let the header choose HS vs RS.
- Prefer asymmetric keys (EdDSA or ES256) with a `kid` and a JWKS endpoint so services verify without the secret.
- Keep claims small: `sub`, `iss`, `aud`, `exp`, `iat`, `jti`, roles. No PII, no permissions lists that change often.
- Revocation: short expiry plus a denylist of `jti` in Redis for emergencies (logout, compromised account).
- Web clients: keep the refresh token in an HttpOnly cookie, access token in memory only.

## Pitfalls
- Tokens in `localStorage` are readable by any XSS.
- Long-lived access tokens (days) cannot be revoked in practice.
- Skipping `aud` checks lets a token for one service be replayed against another.
- Decoding with `jwt.decode` instead of verifying.

## Done when
- [ ] Tokens with wrong `alg`, `aud`, `iss` or expired `exp` are rejected in tests.
- [ ] Reusing a refresh token revokes the whole family.
- [ ] Keys can rotate: two `kid`s published in JWKS during the overlap.
- [ ] No token is stored in `localStorage`.
