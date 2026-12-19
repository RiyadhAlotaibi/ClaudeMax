---
id: api-auth-totp-2fa
title: Two-factor auth with TOTP
category: backend
tags: [2fa, totp, mfa, otpauth, recovery-codes]
summary: Add authenticator-app 2FA with RFC 6238 TOTP, QR enrolment, encrypted secrets, replay protection and one-time recovery codes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Two-factor auth with TOTP

**Use when:** accounts hold money, admin rights or personal data and you need a second factor that works offline (Google Authenticator, Microsoft Authenticator, 1Password).

## Quick start
```bash
npm i otpauth qrcode   # (ask first)
```
```ts
import * as OTPAuth from 'otpauth';
import QRCode from 'qrcode';

export async function startEnrolment(user: User) {
  const secret = new OTPAuth.Secret({ size: 20 });
  const totp = new OTPAuth.TOTP({ issuer: 'RiyadhShop', label: user.email, algorithm: 'SHA1', digits: 6, period: 30, secret });
  await db.user.update({ where: { id: user.id }, data: { totpPending: encrypt(secret.base32) } });
  return { qr: await QRCode.toDataURL(totp.toString()), manual: secret.base32 };
}

export async function verifyTotp(user: User, code: string, base32: string) {
  const totp = new OTPAuth.TOTP({ secret: OTPAuth.Secret.fromBase32(base32), digits: 6, period: 30 });
  const delta = totp.validate({ token: code.replace(/\s/g, ''), window: 1 }); // +-30 s drift
  if (delta === null) return false;
  const step = Math.floor(Date.now() / 30_000) + delta;
  if (step <= (user.totpLastStep ?? 0)) return false; // replay of an already used code
  await db.user.update({ where: { id: user.id }, data: { totpLastStep: step } });
  return true;
}
```

## Recovery codes
```ts
const codes = Array.from({ length: 10 }, () => crypto.randomBytes(5).toString('hex').match(/.{5}/g)!.join('-'));
await db.recoveryCode.createMany({ data: await Promise.all(codes.map(async (c) => ({ userId, hash: await argon2.hash(c) }))) });
// show codes once, user downloads them; each one works a single time
```

## Core moves
- Activate 2FA only after the user enters a valid code from the new secret (proves the app is set up).
- Encrypt TOTP secrets at rest (AES-256-GCM with a key from your secret manager).
- Accept a window of 1 step and remember the last used step to block replays.
- Rate limit verification: 5 tries then a 15 minute lock, per account.
- Require re-auth plus a current code to disable 2FA or regenerate recovery codes.
- Offer "remember this device for 30 days" via a signed, HttpOnly device cookie.
- Prefer passkeys as the strongest factor; SMS OTP is the weakest (SIM swap).

## Pitfalls
- Server clock drift breaks every code. Run NTP (`timedatectl set-ntp true`) (ask first).
- Showing the secret again after enrolment. It should be unrecoverable.
- Letting the password reset flow bypass 2FA.

## Done when
- [ ] Enrolment, login with code, and login with a recovery code all work.
- [ ] A code cannot be used twice.
- [ ] Brute force is blocked by attempt limits.
- [ ] Disabling 2FA needs password and a valid code, and sends a notification email.
