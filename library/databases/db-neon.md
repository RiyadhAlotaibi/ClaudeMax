---
id: db-neon
title: Neon serverless Postgres
category: databases
tags: [neon, postgres, serverless, branching, edge, preview]
summary: Use Neon serverless Postgres with branches per pull request, pooled connections, the serverless driver and scale to zero.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Neon serverless Postgres

**Use when:** a Vercel, Netlify or edge deployed app wants Postgres that scales to zero, and
the team wants a database branch per pull request or per developer.

## Quick start
```bash
npm i -g neonctl                     # (ask first)
neonctl auth
neonctl branches create --name preview/pr-42 --parent main   # (ask first)
neonctl connection-string preview/pr-42 --pooled
```
```ts
// edge or serverless function, HTTP based driver
import { neon } from "@neondatabase/serverless";
const sql = neon(process.env.DATABASE_URL!);
const rows = await sql`SELECT id, name FROM product WHERE id = ${id}`;
```

## Core moves
- Storage and compute are separate; a branch is a copy on write clone created in seconds,
  with its own compute endpoint.
- Branch per pull request in CI: create on open, run migrations against it, delete on close.
  Neon has a GitHub Action and a Vercel integration for this.
- Two connection strings: pooled (hostname contains `-pooler`, PgBouncer in transaction mode)
  for app traffic, direct for migrations and `pg_dump`.
- The serverless driver speaks HTTP for one shot queries and WebSockets for sessions and
  transactions, which suits edge runtimes without TCP.
- Tune autoscaling min and max compute units; a min of 0 enables scale to zero.
- Restore to any moment inside the history retention window by creating a branch from a
  timestamp, then promote it if needed (ask first).
- Same Postgres underneath: extensions like `pgvector` and `postgis` work.

## Pitfalls
- Scale to zero adds a cold start of a few hundred milliseconds on the first query; keep a
  minimum compute for latency sensitive production.
- Running migrations through the pooled URL can fail on session features (advisory locks,
  `SET`); use the direct URL for Prisma, Drizzle or Alembic migrations.
- Forgotten preview branches keep storage and compute hours billing; automate cleanup.
- Branches share history with the parent, so PII in production flows into every branch;
  anonymize data before giving branches to contractors.

## Done when
- [ ] App uses the pooled URL and migrations use the direct URL.
- [ ] Preview branches are created and deleted automatically in CI.
- [ ] Production compute min is set based on latency needs.
- [ ] History retention covers the recovery point the business needs.
