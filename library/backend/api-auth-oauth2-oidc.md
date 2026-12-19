---
id: api-auth-oauth2-oidc
title: OAuth2 and OpenID Connect login
category: backend
tags: [oauth2, oidc, pkce, google-login, apple-login, sso]
summary: Add "Sign in with Google, Apple or Microsoft" using the authorization code flow with PKCE, state, nonce and proper ID token checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OAuth2 and OpenID Connect login

**Use when:** users sign in with an external identity provider, or your API must accept tokens from an IdP like Auth0, Keycloak, Entra ID or Cognito.

## Quick start (openid-client v6)
```bash
npm i openid-client   # (ask first)
```
```ts
import * as client from 'openid-client';
const config = await client.discovery(new URL('https://accounts.google.com'), process.env.GOOGLE_CLIENT_ID!, process.env.GOOGLE_CLIENT_SECRET!);

app.get('/auth/google', async (req, res) => {
  const verifier = client.randomPKCECodeVerifier();
  const state = client.randomState();
  const nonce = client.randomNonce();
  req.session.oidc = { verifier, state, nonce };
  const url = client.buildAuthorizationUrl(config, {
    redirect_uri: 'https://shop.example.sa/auth/google/callback',
    scope: 'openid email profile',
    code_challenge: await client.calculatePKCECodeChallenge(verifier),
    code_challenge_method: 'S256', state, nonce,
  });
  res.redirect(url.href);
});

app.get('/auth/google/callback', async (req, res) => {
  const { verifier, state, nonce } = req.session.oidc;
  const tokens = await client.authorizationCodeGrant(config, new URL(req.originalUrl, 'https://shop.example.sa'),
    { pkceCodeVerifier: verifier, expectedState: state, expectedNonce: nonce });
  const claims = tokens.claims()!; // sub, email, email_verified
  const user = await linkOrCreate('google', claims.sub, claims.email, claims.email_verified);
  await startSession(req, res, user);
  res.redirect('/');
});
```

## Core moves
- Always authorization code + PKCE (S256), even for confidential clients. Implicit flow is dead.
- Identify users by `(provider, sub)`, never by email alone; emails change and can be unverified.
- Only auto-link to an existing account when `email_verified` is true, otherwise ask the user to log in first.
- Validate ID tokens: signature via JWKS, `iss`, `aud` equals your client id, `exp`, and `nonce`.
- Register exact redirect URIs; no wildcards.
- Sign in with Apple: it sends the name only on first login and may give a private relay email; store both on first callback.
- For APIs accepting IdP access tokens, verify against the IdP JWKS and check `aud` and `scope`.

## Pitfalls
- Missing `state` check enables login CSRF.
- Storing provider access tokens you do not need. Keep only what you use, encrypted.
- Open redirects via a `returnTo` param; allow only relative paths.

## Done when
- [ ] Callback rejects a mismatched `state` or `nonce`.
- [ ] Same Google account always maps to the same user, even after an email change.
- [ ] Redirect URIs are exact matches in the provider console.
- [ ] Logout clears the local session (and RP-initiated logout if the IdP supports it).
