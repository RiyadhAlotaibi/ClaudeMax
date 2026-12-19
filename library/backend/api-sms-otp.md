---
id: api-sms-otp
title: SMS and OTP (Unifonic, Twilio)
category: backend
tags: [sms, otp, unifonic, twilio, saudi, verification]
summary: Send OTP and notification SMS in Saudi Arabia with Unifonic or Twilio Verify, with hashed codes, expiry, attempt limits and sender IDs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SMS and OTP (Unifonic, Twilio)

**Use when:** users sign in or confirm checkout with their Saudi mobile number (+9665XXXXXXXX), or you send order status SMS.

## Quick start: Normalize Saudi numbers
```ts
export function toE164SA(input: string) {
  const d = input.replace(/[^\d]/g, '').replace(/^00/, '');
  const local = d.startsWith('966') ? d.slice(3) : d.replace(/^0/, '');
  if (!/^5\d{8}$/.test(local)) throw new Error('Invalid Saudi mobile');
  return `+966${local}`;
}
```

## Own OTP flow + Unifonic
```ts
const code = crypto.randomInt(0, 1_000_000).toString().padStart(6, '0');
await redis.set(`otp:${phone}`, JSON.stringify({ h: sha256(code + phone), tries: 0 }), 'EX', 300);
await fetch('https://el.cloud.unifonic.com/rest/SMS/messages', {
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ AppSid: process.env.UNIFONIC_APPSID!, SenderID: 'RiyadhShop',
    Recipient: phone.replace('+', ''), Body: `رمز التحقق: ${code}\nلا تشاركه مع أحد` }),
});

export async function verifyOtp(phone: string, code: string) {
  const raw = await redis.get(`otp:${phone}`);
  if (!raw) return false;
  const s = JSON.parse(raw);
  if (s.tries >= 5) { await redis.del(`otp:${phone}`); return false; }
  if (s.h !== sha256(code + phone)) { s.tries++; await redis.set(`otp:${phone}`, JSON.stringify(s), 'KEEPTTL'); return false; }
  await redis.del(`otp:${phone}`); // single use
  return true;
}
```

## Twilio Verify (managed codes)
```ts
const v = twilio(sid, token).verify.v2.services(process.env.TWILIO_VERIFY_SID!);
await v.verifications.create({ to: phone, channel: 'sms', locale: 'ar' });
const r = await v.verificationChecks.create({ to: phone, code });
if (r.status !== 'approved') throw unauthorized();
```

## Core moves
- Sender IDs in Saudi Arabia must be registered with CST through the provider before use; allow a few days.
- Six digits, 5 minute expiry, 5 attempts, single use, stored hashed.
- Rate limit sends: 1 per 60 s and 5 per hour per number, plus per IP, to stop SMS pumping fraud.
- Block premium and unexpected country codes if you only serve KSA; enable Twilio Fraud Guard or geo permissions.
- Arabic SMS use UCS-2: 70 characters per segment instead of 160. Keep templates short.
- Add Android SMS Retriever hash or iOS `autocomplete="one-time-code"` for auto-fill.

## Pitfalls
- Logging the OTP in plaintext in request logs.
- Using `Math.random()`; use `crypto.randomInt`.
- Treating SMS as strong auth for high-value actions; SIM swap is real. Offer passkeys or TOTP.

## Done when
- [ ] Numbers in `05xxxxxxxx`, `9665...` and `+9665...` all normalize correctly.
- [ ] Sixth wrong code locks the OTP.
- [ ] Send limits block a burst of 20 requests.
- [ ] Sender ID is approved and messages arrive on STC, Mobily and Zain.
