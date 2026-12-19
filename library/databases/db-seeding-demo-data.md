---
id: db-seeding-demo-data
title: Seeding realistic demo data
category: databases
tags: [seeding, faker, demo-data, fixtures, generate-series, test-data]
summary: Generate deterministic, realistic Arabic and English demo data with Faker and generate_series, safely and idempotently.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Seeding realistic demo data

**Use when:** a demo, screenshot, design review, load test or new developer setup needs a database
that looks and behaves like a real store or app, without real customer data.

## Quick start: TypeScript with Faker (Arabic locale)
```ts
import { fakerAR as faker } from "@faker-js/faker";
faker.seed(2026);                                    // same data on every run

const customers = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  fullName: faker.person.fullName(),
  email: `demo${i + 1}@example.com`,                 // reserved domain, never a real inbox
  phone: `+9665${faker.string.numeric(8)}`,
  city: faker.helpers.arrayElement(["الرياض", "جدة", "الدمام", "مكة", "المدينة"]),
}));
await db.insert(customer).values(customers).onConflictDoNothing();
```

## Snippet: millions of rows in SQL (Postgres)
```sql
INSERT INTO orders (customer_id, status, total, created_at)
SELECT 1 + floor(random() * 500)::int,
       (ARRAY['paid','paid','paid','shipped','pending','cancelled'])[1 + floor(random() * 6)::int],
       round((50 + random() ^ 3 * 2000)::numeric, 2),            -- many small, few large orders
       now() - (random() * interval '365 days')
FROM generate_series(1, 1000000);
ANALYZE orders;
```
Python alternative: `Faker("ar_SA")` with `Faker.seed(2026)`.

## Core moves
- Deterministic: fix the random seed so screenshots and tests are reproducible.
- Idempotent: upsert (`ON CONFLICT DO NOTHING` or `merge()`) so running the seed twice is safe.
- Insert in foreign key order: lookup tables, customers, products, orders, order lines.
- Realistic shapes: skewed distributions (a few products sell most), weekday and Ramadan peaks,
  15% VAT applied, statuses in sensible proportions.
- Bulk load with multi row inserts or `COPY`, then `ANALYZE` so plans reflect the volume.
- Separate seeds: `seed:minimal` for tests, `seed:demo` for screenshots, `seed:load` for performance.
- Use reserved test values: `example.com` emails, clearly fake names, never real national ids.

## Pitfalls
- Running demo seeds against production; guard with an environment check that refuses when
  `NODE_ENV=production` or the host is not local (ask first before any seed on shared servers).
- Copying production into dev "for realism" leaks PII; anonymize with a masking step instead.
- Uniform random data hides performance problems that real skew exposes.
- Hard coded ids colliding with identity sequences; reset sequences after explicit id inserts
  (`SELECT setval('customer_id_seq', (SELECT max(id) FROM customer));`).

## Done when
- [ ] One command rebuilds a fresh database with demo data.
- [ ] Data is deterministic and contains Arabic and English content.
- [ ] Volumes and distributions match the scenario (demo or load test).
- [ ] The seed refuses to run against production.
