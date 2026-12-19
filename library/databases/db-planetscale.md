---
id: db-planetscale
title: PlanetScale
category: databases
tags: [planetscale, vitess, mysql, branching, deploy-requests, schema-changes]
summary: Run PlanetScale with schema branches, deploy requests, safe migrations and non-blocking schema changes on Vitess.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PlanetScale

**Use when:** a MySQL compatible app needs horizontal scale on Vitess and a Git like workflow
for schema changes. PlanetScale also offers a Postgres product; this playbook covers the
Vitess and MySQL side.

## Quick start
```bash
pscale auth login
pscale branch create shop add-order-index          # (ask first)
pscale connect shop add-order-index --port 3309     # local proxy, no password needed
mysql -h 127.0.0.1 -P 3309 shop
```
```sql
ALTER TABLE orders ADD INDEX idx_orders_customer_created (customer_id, created_at);
```
```bash
pscale deploy-request create shop add-order-index   # (ask first)
pscale deploy-request diff shop 1
pscale deploy-request deploy shop 1                  # (ask first)
```

## Core moves
- Turn on safe migrations for the production branch; direct DDL is then blocked and every
  change goes through a deploy request.
- Deploy requests run online schema changes in the background without locking the table, and
  can be reverted for a short window after deploy if something goes wrong.
- Develop schema on a branch, review the diff in the deploy request, deploy during a normal
  working hour.
- Use Insights to find slow and frequent queries and their rows read to rows returned ratio.
- Connect from apps with the standard MySQL driver over TLS, or the serverless driver
  (`@planetscale/database`) over HTTP from edge runtimes.
- Shard large tables through Vitess keyspaces when one primary is not enough; pick a sharding
  key such as `tenant_id` early.

## Pitfalls
- Foreign key constraints were unsupported for years and must be explicitly enabled; many
  existing PlanetScale schemas keep integrity in the app instead. Check before relying on them.
- ORMs that run DDL at boot (`prisma db push`, `sequelize.sync`) bypass the review workflow;
  generate SQL and ship it through deploy requests.
- Renaming a column in one step breaks running code; add, backfill, switch, then drop.
- Cross shard joins and transactions are expensive in Vitess; keep hot queries inside one shard.

## Done when
- [ ] Safe migrations is enabled on the production branch.
- [ ] Every schema change in the last release went through a reviewed deploy request.
- [ ] Insights shows no hot query with a large rows read to returned ratio.
- [ ] Integrity rules (foreign keys or app checks) are documented.
