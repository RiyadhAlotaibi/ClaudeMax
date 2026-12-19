---
id: api-auth-passkeys
title: Passkeys and WebAuthn
category: backend
tags: [passkeys, webauthn, fido2, passwordless, simplewebauthn]
summary: Let users sign in with Face ID, Touch ID or Windows Hello using WebAuthn passkeys via SimpleWebAuthn on server and browser.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Passkeys and WebAuthn

**Use when:** you want phishing-resistant, passwordless sign-in, or a strong second factor, on web and mobile.

## Quick start
```bash
npm i @simplewebauthn/server @simplewebauthn/browser   # (ask first)
```
```ts
// server
import { generateRegistrationOptions, verifyRegistrationResponse,
  generateAuthenticationOptions, verifyAuthenticationResponse } from '@simplewebauthn/server';
const rpID = 'shop.example.sa';
const origin = 'https://shop.example.sa';

app.post('/passkeys/register/options', async (req, res) => {
  const opts = await generateRegistrationOptions({
    rpName: 'Riyadh Shop', rpID, userName: req.user.email,
    excludeCredentials: (await db.passkey.forUser(req.user.id)).map((p) => ({ id: p.credId })),
    authenticatorSelection: { residentKey: 'preferred', userVerification: 'preferred' },
  });
  req.session.challenge = opts.challenge;
  res.json(opts);
});

app.post('/passkeys/register/verify', async (req, res) => {
  const v = await verifyRegistrationResponse({ response: req.body, expectedChallenge: req.session.challenge,
    expectedOrigin: origin, expectedRPID: rpID });
  if (!v.verified) return res.sendStatus(400);
  const { credential } = v.registrationInfo!;
  await db.passkey.create({ userId: req.user.id, credId: credential.id,
    publicKey: Buffer.from(credential.publicKey), counter: credential.counter, transports: req.body.response.transports });
  res.sendStatus(204);
});
```
```ts
// browser
import { startRegistration, startAuthentication } from '@simplewebauthn/browser';
const opts = await (await fetch('/passkeys/register/options', { method: 'POST' })).json();
const att = await startRegistration({ optionsJSON: opts });
await fetch('/passkeys/register/verify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(att) });
```

## Core moves
- `rpID` is your registrable domain; passkeys only work on that domain and its subdomains.
- Store challenges server-side, single use, expiring in 5 minutes.
- Use discoverable credentials (`residentKey: 'preferred'`) to allow username-less login with `allowCredentials: []`.
- Use conditional UI: `<input autocomplete="username webauthn">` plus `startAuthentication({ optionsJSON, useBrowserAutofill: true })`.
- Keep a recovery path (email magic link or recovery codes) and let users register several passkeys.
- For native apps, host `/.well-known/apple-app-site-association` (webcredentials) and `assetlinks.json` for Android.

## Pitfalls
- Testing on `http://` or an IP fails; WebAuthn needs HTTPS or `localhost`.
- Storing the public key as a string with lossy encoding. Keep raw bytes or base64url.
- Removing passwords before users have a recovery method.

## Done when
- [ ] Register and sign in work on iPhone, Android and Windows Hello.
- [ ] Replayed challenge is rejected.
- [ ] Users can list, name and delete their passkeys.
- [ ] Account recovery works without a passkey.
