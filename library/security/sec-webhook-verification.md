---
id: sec-webhook-verification
title: Webhook Signature Verification
category: security
tags: [webhooks, hmac, payments, replay]
summary: Verify incoming webhooks from Stripe, Salla, GitHub or payment gateways with HMAC signatures, timestamps and idempotency.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Webhook Signature Verification

**Use when:** Receiving webhooks that change orders, payments, subscriptions or deployments.

## Quick start
```js
import crypto from 'node:crypto';
// Use the RAW body: parsing JSON first changes bytes and breaks the signature
app.post('/webhooks/payments', express.raw({ type: 'application/json' }), async (req, res) => {
  const ts = req.get('x-signature-timestamp'); const sig = req.get('x-signature');
  if (!ts || Math.abs(Date.now() / 1000 - Number(ts)) > 300) return res.status(400).end();   // 5 min replay window
  const expected = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET).update(`${ts}.${req.body}`).digest('hex');
  if (!sig || sig.length !== expected.length ||
      !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return res.status(401).end();
  const event = JSON.parse(req.body);
  if (await db.processedEvents.exists(event.id)) return res.status(200).end();               // idempotent
  await queue.add('payment-event', event); await db.processedEvents.insert(event.id);
  res.status(200).end();
});
```

## Core moves
- Use the provider's SDK when available: Stripe `stripe.webhooks.constructEvent(raw, sig, secret)`, GitHub `X-Hub-Signature-256`.
- Compare signatures with constant-time functions (`timingSafeEqual`, `hmac.compare_digest`).
- Reject old timestamps (5 minutes) to block replays, and store processed event ids for idempotency.
- Respond 2xx fast and process async in a queue; providers retry on timeouts and you get duplicates.
- Re-fetch critical state from the provider API (e.g. payment status) instead of trusting the payload alone.
- Rotate webhook secrets and support two active secrets during rotation.
- Allowlist provider IP ranges as an extra layer only if the provider publishes them.

## Pitfalls
- Verifying against re-serialized JSON instead of raw bytes.
- Marking an order paid from an unsigned webhook or a client redirect parameter.
- Logging the full payload with personal data and secrets.
- Returning 500 on duplicate events, causing endless retries.

## Done when
- [ ] Unsigned or tampered requests get 401 in tests.
- [ ] Replayed events older than 5 minutes are rejected.
- [ ] Duplicate deliveries do not double-process.
- [ ] Payment status is confirmed via the provider API.
