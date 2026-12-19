---
id: db-drizzle
title: Drizzle ORM
category: databases
tags: [drizzle, orm, typescript, drizzle-kit, sql-first, edge]
summary: Define schemas in TypeScript with Drizzle ORM, generate SQL migrations with drizzle-kit and write typed SQL-like queries.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Drizzle ORM

**Use when:** a TypeScript project wants a thin, SQL shaped ORM that runs on Node, Bun and edge
runtimes, with schema in code and plain SQL migration files.

## Quick start
```bash
npm i drizzle-orm pg && npm i -D drizzle-kit @types/pg     # (ask first)
```
```ts
// src/db/schema.ts
import { pgTable, bigint, text, numeric, timestamp, index } from "drizzle-orm/pg-core";
export const orders = pgTable("orders", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  customerId: bigint("customer_id", { mode: "number" }).notNull(),
  total: numeric("total", { precision: 12, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("orders_customer_created_idx").on(t.customerId, t.createdAt)]);
export type Order = typeof orders.$inferSelect;
```
```ts
// drizzle.config.ts
import { defineConfig } from "drizzle-kit";
export default defineConfig({ dialect: "postgresql", schema: "./src/db/schema.ts",
  out: "./drizzle", dbCredentials: { url: process.env.DATABASE_URL! } });
```
```bash
npx drizzle-kit generate     # writes SQL into ./drizzle
npx drizzle-kit migrate      # applies it (ask first)
```

## Core moves
- Queries read like SQL: `db.select().from(orders).where(and(eq(orders.customerId, id),
  gt(orders.total, "100"))).orderBy(desc(orders.createdAt)).limit(20)`.
- Relational queries (`db.query.users.findMany({ with: { orders: true } })`) need the schema
  passed to `drizzle()` and relations defined.
- Use `generate` plus `migrate` for anything shared; `drizzle-kit push` only for local prototypes.
- Transactions: `await db.transaction(async (tx) => { ... })`.
- Prepared statements for hot paths: `.prepare("orders_by_customer")` with `sql.placeholder("id")`.
- Raw SQL stays safe with the `sql` tag: ``sql`lower(${users.email}) = ${email}` ``.
- `drizzle-kit studio` gives a browser data viewer.

## Pitfalls
- Renaming a column triggers an interactive prompt (rename or drop and create); answer
  carefully and read the generated SQL.
- `numeric` columns come back as strings to keep precision; convert deliberately.
- Edge runtimes need an HTTP driver (`drizzle-orm/neon-http`, `drizzle-orm/planetscale-serverless`),
  not `pg` over TCP.
- `sql.raw()` with user input is injection; only use it for trusted fragments.

## Done when
- [ ] Schema lives in TypeScript and SQL migrations are committed under `./drizzle`.
- [ ] CI applies migrations on a fresh database and the app tests pass.
- [ ] Hot queries are indexed and use prepared statements where it matters.
- [ ] No `push` against shared environments.
