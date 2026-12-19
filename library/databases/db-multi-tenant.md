---
id: db-multi-tenant
title: Multi-tenant database design
category: databases
tags: [multi-tenant, saas, row-level-security, tenant-id, isolation]
summary: Choose a SaaS tenancy model and enforce isolation with tenant_id keys, Postgres Row Level Security and leak tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Multi-tenant database design

**Use when:** one application serves many customers (stores, schools, clinics) and each must only
ever see its own data.

## Quick start: Models
| Model | Isolation | Cost and ops | Fits |
| --- | --- | --- | --- |
| Database per tenant | Strongest | High, many migrations | Few large or regulated tenants |
| Schema per tenant | Good | Medium, catalog bloat past a few thousand | Hundreds of tenants |
| Shared tables with `tenant_id` | Enforced by code and RLS | Lowest | Thousands of small tenants |

Hybrid is common: shared tables for most, dedicated databases for whales.

## Snippet: shared tables with RLS (Postgres)
```sql
CREATE TABLE orders (
  tenant_id uuid NOT NULL,
  id bigint GENERATED ALWAYS AS IDENTITY,
  total numeric(12,2) NOT NULL,
  PRIMARY KEY (tenant_id, id)
);
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders FORCE ROW LEVEL SECURITY;          -- applies to the table owner too
CREATE POLICY tenant_isolation ON orders
  USING (tenant_id = current_setting('app.tenant_id')::uuid)
  WITH CHECK (tenant_id = current_setting('app.tenant_id')::uuid);
```
```ts
// per request, inside a transaction so the setting cannot leak to the next user of the connection
await db.transaction(async (tx) => {
  await tx.execute(sql`select set_config('app.tenant_id', ${tenantId}, true)`);
  return tx.select().from(orders);
});
```

## Core moves
- Lead every primary key, unique key and index with `tenant_id`; composite foreign keys
  `(tenant_id, customer_id)` stop cross tenant references.
- Resolve the tenant from the authenticated session server side, never from a request parameter.
- The app connects as a role without `BYPASSRLS` and without superuser; migrations use a
  separate owner role.
- Per tenant limits: rate limits, row quotas and statement timeouts protect against noisy neighbors.
- Build tenant export and tenant delete jobs early; customers and regulators will ask.
- Shard later by `tenant_id` if needed (see db-sharding).

## Pitfalls
- Session level `SET app.tenant_id` with a pooler leaks one tenant's id to the next request;
  use `set_config(..., true)` or `SET LOCAL` inside a transaction.
- Background jobs, reports and admin scripts bypass the request middleware; give them the same
  tenant context or an explicit audited bypass.
- Caches keyed without the tenant id serve one tenant's data to another.
- Unique constraints without `tenant_id` (such as global unique email) block tenants from
  having the same customer.

## Done when
- [ ] Tenancy model and its reasons are documented.
- [ ] RLS (or an equivalent enforced filter) covers every tenant table.
- [ ] Automated tests try to read and write across tenants and fail.
- [ ] Cache keys, files and search indexes include the tenant id.
