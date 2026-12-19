---
id: api-usage-metering-billing
title: Usage metering and billing
category: backend
tags: [usage-based-billing, metering, quotas, stripe-meters, moyasar, tap, saas]
summary: Bill SaaS APIs by usage: idempotent event counting, rollups, soft and hard quotas, Stripe meters or Moyasar and Tap invoices, no double billing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Usage metering and billing

**Use when:** customers pay per API call, token, message or GB, or a plan has monthly quotas that must be counted, enforced, shown and invoiced exactly once.

## Quick start
```sql
create table usage_events (
  event_id    text primary key,              -- from the request id, never random on retry
  customer_id uuid not null,
  metric      text not null,                 -- 'api_calls', 'sms', 'gb_stored'
  quantity    bigint not null check (quantity >= 0),
  occurred_at timestamptz not null,
  recorded_at timestamptz not null default now()
);
insert into usage_events (event_id, customer_id, metric, quantity, occurred_at)
values ($1, $2, 'api_calls', 1, now())
on conflict (event_id) do nothing;            -- retries count once

create table usage_daily (
  customer_id uuid, metric text, day date, quantity bigint not null,
  primary key (customer_id, metric, day)
);
create table invoices (
  customer_id uuid, period_start date, status text, provider_id text,
  primary key (customer_id, period_start)     -- one invoice per customer per period
);
```
```ts
// Stripe Billing meters: report hourly totals, not every request
await stripe.billing.meterEvents.create({
  event_name: "api_calls",
  identifier: `${customerId}-${hourStart}`,  // Stripe dedupes repeats
  payload: { stripe_customer_id: stripeCustomerId, value: String(total) },
  timestamp: Math.floor(hourStart / 1000),
});
```

## Core moves
- Emit the event where the work succeeds, keyed by a stable id (request id, message id); write it in the same transaction as the work or through an outbox.
- Roll raw events into `usage_daily` with `insert ... on conflict do update set quantity = excluded.quantity` from a full recount, so reruns are safe.
- Fast quota checks: Redis `INCRBY quota:{customer}:{yyyymm} n` with `EXPIRE` of 40 days; the database stays the source of truth for billing.
- Soft limit: email and dashboard banner at 80% and 100%. Hard limit: reject with `429` and a `application/problem+json` body naming the quota and reset time.
- Return `X-Quota-Limit`, `X-Quota-Remaining` and `X-Quota-Reset` headers on every response.
- Stripe: create a meter with `default_aggregation: { formula: "sum" }` and a price with `recurring: { usage_type: "metered", meter: meter.id }`; Stripe invoices at period end.
- Moyasar or Tap (Saudi customers): no native metering, so at period close compute the amount, add 15% VAT, insert the `invoices` row, then create the invoice (`POST https://api.moyasar.com/v1/invoices` amount in halalas, or Tap `POST /v2/invoices`) with an idempotency key `inv-{customer}-{period}`.
- Show customers the same numbers you bill: a usage page reading `usage_daily`, current period total, projected cost and a CSV export.

## Pitfalls
- Counting on request arrival instead of success bills customers for failed calls.
- Random UUID per retry defeats dedupe; derive `event_id` from the original request.
- Closing the period at midnight drops late events; close after a 24 to 48 hour grace window, and bill on one clock (UTC or `Asia/Riyadh`) everywhere.
- Re-running a billing job without the unique `(customer_id, period_start)` row double charges.
- Stripe rejects meter events older than 35 days; backfill promptly or adjust with a credit.
- ZATCA requires a compliant e-invoice for Saudi B2B and B2C sales; the payment receipt alone is not enough.

## Done when
- [ ] Replaying the same events twice leaves totals unchanged.
- [ ] The customer usage page matches the invoice line for a test period.
- [ ] Soft limit notifies and hard limit returns 429 with quota headers.
- [ ] Running the billing job twice creates exactly one invoice per customer.
