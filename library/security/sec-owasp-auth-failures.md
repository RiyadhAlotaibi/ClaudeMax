---
id: sec-owasp-auth-failures
title: OWASP A07: Authentication Failures
category: security
tags: [owasp, authentication, mfa, brute-force]
summary: Harden login, signup, reset and session flows against credential stuffing, brute force and account enumeration.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP A07: Authentication Failures

**Use when:** Building or reviewing login, registration, password reset, remember-me or MFA flows.

## Quick start
```js
// Uniform response and timing for login to avoid user enumeration
const user = await findUserByEmail(email);
const hash = user?.passwordHash ?? DUMMY_ARGON2_HASH; // still run a verify
const ok = await argon2.verify(hash, password);
if (!user || !ok) { await recordFailure(email, req.ip); return res.status(401).json({ error: 'Invalid email or password' }); }
req.session.regenerate(() => { req.session.uid = user.id; res.json({ ok: true }); });
```

## Core moves
- Same message and similar timing for unknown user and wrong password; same for reset: 'If the account exists, we sent an email'.
- Rate limit login per account and per IP (e.g. 5 failures per 15 min per account, 100 per hour per IP), with backoff not permanent lockout.
- Check new passwords against breached lists (HIBP k-anonymity range API) and require 12+ characters; skip composition rules (NIST SP 800-63B).
- Offer MFA (TOTP or passkeys/WebAuthn) and require it for admins; see sec-2fa-rollout.
- Regenerate the session id at login and privilege change; invalidate all sessions on password change.
- Reset tokens: 32 random bytes, stored hashed, single use, expire in 15 to 60 minutes.
- Hash passwords with argon2id or bcrypt (sec-password-hashing).

## Pitfalls
- Returning 'email not found' on signup or reset enables enumeration; send a mail instead.
- Rate limiting only by IP lets botnets stuff credentials slowly; also limit per account.
- Remember-me tokens stored in plaintext; store a hash and rotate on use.
- SMS OTP alone is weak against SIM swap; prefer TOTP or passkeys.

## Done when
- [ ] Login, reset and signup responses do not reveal whether an account exists.
- [ ] Brute-force tests trigger rate limits and logs.
- [ ] Session id changes after login.
- [ ] Admins cannot log in without MFA.
