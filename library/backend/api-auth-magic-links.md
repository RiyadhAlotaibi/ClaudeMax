---
id: api-auth-magic-links
title: Magic link sign-in
category: backend
tags: [magic-link, passwordless, email, tokens]
summary: Passwordless email sign-in with single-use hashed tokens, 15-minute expiry, same-device checks and no account enumeration.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Magic link sign-in

**Use when:** your users sign in rarely (shops, dashboards, newsletters) and you want no passwords to store or reset.

## Quick start
```ts
import crypto from 'node:crypto';
const sha256 = (s: string) => crypto.createHash('sha256').update(s).digest('hex');

app.post('/auth/magic', rateLimit({ perIp: 10, perEmail: 3, window: '15m' }), async (req, res) => {
  const email = String(req.body.email).trim().toLowerCase();
  const user = await db.user.findUnique({ where: { email } });
  if (user) {
    const token = crypto.randomBytes(32).toString('base64url');
    await db.magicToken.create({ data: { userId: user.id, hash: sha256(token),
      expiresAt: new Date(Date.now() + 15 * 60_000), browserBinding: sha256(req.cookies.__Host_device ?? '') } });
    await mail.send(email, 'رابط الدخول | Your sign-in link',
      `https://shop.example.sa/auth/magic/verify?token=${token}`);
  }
  res.json({ message: 'If that email exists, a link is on its way.' }); // same reply either way
});

app.get('/auth/magic/verify', async (req, res) => {
  // render a page with a button that POSTs the token: email scanners prefetch GET links
  res.render('confirm-login', { token: req.query.token });
});

app.post('/auth/magic/verify', async (req, res) => {
  const row = await db.magicToken.consume(sha256(req.body.token)); // UPDATE ... SET used_at=now() WHERE used_at IS NULL AND expires_at > now() RETURNING *
  if (!row) return res.redirect('/login?e=expired');
  await startSession(req, res, row.userId); // rotate session id
  res.redirect('/account');
});
```

## Core moves
- Store only the SHA-256 of the token; 32 random bytes are enough that a fast hash is fine.
- Single use, 10 to 15 minute expiry, consumed atomically in one UPDATE.
- Confirm with a POST button page because Outlook and security scanners follow GET links and burn tokens.
- Offer a 6-digit code in the same email as a fallback for users opening mail on another device.
- Rate limit by IP and by email; send through a transactional provider with SPF, DKIM, DMARC set.
- Mark email as verified after first successful link use.

## Pitfalls
- Different responses for known and unknown emails leak who has an account.
- Tokens in long-lived logs: strip query strings from access logs for `/auth/magic/verify`.
- Building the link from the `Host` header allows host header poisoning. Use a fixed base URL from config.

## Done when
- [ ] A link works once, then fails; an expired link fails.
- [ ] Prefetching the GET URL does not consume the token.
- [ ] Response time and message are identical for unknown emails.
- [ ] Emails land in inbox (check headers for DKIM pass).
