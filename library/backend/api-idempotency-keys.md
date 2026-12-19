---
id: api-idempotency-keys
title: Idempotency keys
category: backend
tags: [idempotency, retries, payments, postgres, exactly-once]
summary: Make POST requests safe to retry with Idempotency-Key headers, a stored response per key and request fingerprint checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Idempotency keys

**Use when:** a retried request could charge twice, create duplicate orders or send two SMS. Mobile networks retry; users double tap.

## Quick start: Table
```sql
CREATE TABLE idempotency_keys (
  key          text NOT NULL,
  user_id      uuid NOT NULL,
  request_hash text NOT NULL,
  status       text NOT NULL DEFAULT 'processing',  -- processing | done
  response     jsonb,
  http_status  int,
  created_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, key)
);
-- purge after 24 h: DELETE FROM idempotency_keys WHERE created_at < now() - interval '24 hours';
```

## Middleware
```ts
export const idempotent = async (req, res, next) => {
  const key = req.get('Idempotency-Key');
  if (!key) return res.status(400).json({ title: 'Idempotency-Key header required' });
  const hash = sha256(req.method + req.path + JSON.stringify(req.body));
  const inserted = await db.query(
    `INSERT INTO idempotency_keys (key, user_id, request_hash) VALUES ($1,$2,$3)
     ON CONFLICT DO NOTHING RETURNING key`, [key, req.user.id, hash]);
  if (inserted.rowCount === 0) {
    const { rows: [row] } = await db.query('SELECT * FROM idempotency_keys WHERE user_id=$1 AND key=$2', [req.user.id, key]);
    if (row.request_hash !== hash) return res.status(422).json({ title: 'Key reused with a different request' });
    if (row.status === 'processing') return res.status(409).json({ title: 'Request still in progress' });
    return res.status(row.http_status).json(row.response); // replay stored result
  }
  const json = res.json.bind(res);
  res.json = (body) => {
    db.query(`UPDATE idempotency_keys SET status='done', response=$3, http_status=$4 WHERE user_id=$1 AND key=$2`,
      [req.user.id, key, body, res.statusCode]);
    return json(body);
  };
  next();
};
app.post('/v1/payments', auth, idempotent, createPayment);
```

## Core moves
- Client generates a UUID v4 per logical action and reuses it on every retry of that action.
- Scope keys per user or API key; store 24 hours (Stripe does the same).
- Store the final response and replay it byte for byte, including error responses that are deterministic (4xx).
- Do not store 5xx results; let the retry run again.
- Pass the same key downstream (Stripe `idempotencyKey`, Moyasar `given_id`) so the provider also dedupes.
- Natural idempotency is even better: unique constraints such as `UNIQUE (cart_id)` on orders.

## Pitfalls
- Checking then inserting in two steps races; use INSERT ... ON CONFLICT.
- A crash mid-request leaves `processing` forever. Expire processing rows after N minutes so retries can proceed.
- Generating the key on the server defeats the purpose.

## Done when
- [ ] Sending the same request 5 times in parallel creates one resource.
- [ ] Reusing a key with a different body returns 422.
- [ ] Old keys are purged by a scheduled job.
- [ ] Mobile and web clients send the header on every create and pay call.
