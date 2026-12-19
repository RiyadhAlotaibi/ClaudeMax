---
id: api-webhooks
title: Webhooks, sending and verifying
category: backend
tags: [webhooks, hmac, signatures, retries, events]
summary: Send signed webhooks with retries and verify incoming ones with HMAC, timestamps and dedupe so events are trusted and processed once.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Webhooks, sending and verifying

**Use when:** your system notifies partners of events, or you receive events from Stripe, Moyasar, Salla, GitHub and similar.

## Quick start: Verify incoming (Node)
```ts
import crypto from 'node:crypto';
app.post('/webhooks/provider', express.raw({ type: 'application/json' }), async (req, res) => {
  const ts = req.header('x-timestamp') ?? '';
  const sig = req.header('x-signature') ?? '';
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return res.sendStatus(400); // replay window 5 min
  const expected = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET!)
    .update(`${ts}.${req.body.toString('utf8')}`).digest('hex');
  const ok = sig.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!ok) return res.sendStatus(401);
  const event = JSON.parse(req.body.toString('utf8'));
  const fresh = await db.processedEvents.insertIfAbsent(event.id); // unique index on id
  if (fresh) await queue.add('webhook', event); // ack fast, work async
  res.sendStatus(200);
});
```

## Send outgoing
```ts
async function deliver(endpoint: Endpoint, event: Evt) {
  const body = JSON.stringify(event);
  const ts = Math.floor(Date.now() / 1000).toString();
  const sig = crypto.createHmac('sha256', endpoint.secret).update(`${ts}.${body}`).digest('hex');
  const r = await fetch(endpoint.url, {
    method: 'POST', body, signal: AbortSignal.timeout(10_000),
    headers: { 'content-type': 'application/json', 'x-timestamp': ts, 'x-signature': sig, 'x-event-id': event.id },
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`); // the job queue retries
}
// BullMQ: attempts: 8, backoff: { type: 'exponential', delay: 30_000 } spans about 2 hours
```

## Core moves
- Verify against the raw body bytes; parsing then re-serializing JSON changes the signature.
- Compare signatures with `timingSafeEqual`, never `===`.
- Reject timestamps older than 5 minutes to block replays; store event ids to dedupe (providers retry).
- Respond 2xx within a few seconds and do the real work in a background job.
- Sending: one secret per endpoint (`whsec_...`), exponential backoff, disable after N days of failures and email the owner.
- Event payloads carry `id`, `type`, `created_at` and either the object or an id to fetch.
- Block SSRF when sending: resolve the hostname and refuse private ranges (10/8, 172.16/12, 192.168/16, 127/8, 169.254/16).

## Pitfalls
- Global JSON body parser runs before the webhook route and destroys the raw body. Mount the raw parser first.
- Assuming ordering. Events arrive out of order; compare `updated_at` or refetch the object.
- Trusting the payload for money. Refetch the payment from the provider API before fulfilling.

## Done when
- [ ] Tampered body, wrong secret and old timestamp all return 4xx in tests.
- [ ] Delivering the same event twice changes state once.
- [ ] Failed outgoing deliveries retry with backoff and are visible in a log or dashboard.
- [ ] Secrets can be rotated with an overlap window (accept old and new).
