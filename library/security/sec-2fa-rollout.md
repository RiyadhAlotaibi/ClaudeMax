---
id: sec-2fa-rollout
title: 2FA Rollout
category: security
tags: [mfa, 2fa, passkeys, totp]
summary: Roll out two-factor authentication for an app or a team with TOTP and passkeys, recovery codes and enforcement for admins first.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# 2FA Rollout

**Use when:** Adding MFA to your own application, or enforcing 2FA across a team's accounts (Google Workspace, Microsoft 365, GitHub, store admin).

## Quick start
```python
# TOTP enrolment and verification (pyotp)
import pyotp, secrets
secret = pyotp.random_base32()                                   # store encrypted per user
uri = pyotp.TOTP(secret).provisioning_uri(name=user.email, issuer_name="RiyadhShop")  # render as QR
ok = pyotp.TOTP(secret).verify(code, valid_window=1)             # allow +-30 s drift
recovery = [secrets.token_hex(5) for _ in range(10)]             # show once, store hashed
```

## Core moves
- Order of strength: passkeys/FIDO2 security keys > authenticator app push with number matching > TOTP > SMS.
- Passkeys in your app: use WebAuthn libraries (SimpleWebAuthn for Node, `webauthn` for Python, Fido2NetLib for .NET).
- TOTP: 160-bit secret, 6 digits, 30 s step, reject reused codes within the window, rate limit attempts (5 per 15 min).
- Give 10 one-time recovery codes, stored hashed like passwords, and require re-authentication to view or regenerate.
- Roll out in waves: admins and finance first (enforced), then all staff with a 2-week grace period, then customers optional.
- Team accounts: enforce in Google Admin (2-Step Verification), Entra ID Conditional Access, GitHub org 'Require two-factor authentication'.
- Account recovery is the weak spot: verify identity out-of-band before resetting MFA and log every reset.
- Notify users by email whenever MFA is added, removed or reset.

## Pitfalls
- SMS-only MFA is vulnerable to SIM swap and SMS pumping costs; offer apps and passkeys.
- Help desk resets MFA on a phone call alone; that bypasses the whole control.
- Remember-device cookies valid forever; cap at 30 days.
- Storing TOTP secrets in plaintext next to password hashes.

## Done when
- [ ] All admins use MFA, enforced by policy.
- [ ] Users can enrol passkeys or TOTP and have recovery codes.
- [ ] MFA reset requires out-of-band verification and is logged.
- [ ] Enrolment coverage is tracked toward 100 percent of staff.
