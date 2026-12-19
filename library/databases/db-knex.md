---
id: db-knex
title: Knex.js
category: databases
tags: [knex, query-builder, nodejs, migrations, seeds, javascript]
summary: Use Knex.js for safe query building, versioned migrations and seeds, transactions and a properly sized pool in Node.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Knex.js

**Use when:** a Node.js project wants a lightweight SQL query builder with migrations and seeds
instead of a full ORM, or maintains an existing Knex or Objection.js codebase.

## Quick start
```bash
npm i knex pg          # or mysql2, better-sqlite3 (ask first)
npx knex init          # creates knexfile.js
npx knex migrate:make create_orders
```
```js
// migrations/20261219120000_create_orders.js
exports.up = async function (knex) {
  await knex.schema.createTable("orders", (t) => {
    t.bigIncrements("id");
    t.bigInteger("customer_id").notNullable().index();
    t.decimal("total", 12, 2).notNullable();
    t.string("status", 20).notNullable().defaultTo("pending");
    t.timestamp("created_at", { useTz: true }).notNullable().defaultTo(knex.fn.now());
  });
};
exports.down = async function (knex) { await knex.schema.dropTable("orders"); };
```
```bash
npx knex migrate:latest      # (ask first)
npx knex seed:make 01_demo && npx knex seed:run
```

## Core moves
- Create one Knex instance per process with a pool: `pool: { min: 0, max: 10 }`.
- Queries: `await knex("orders").where({ customer_id: id }).orderBy("created_at", "desc").limit(20)`.
- `.first()` for one row, `.returning("*")` on Postgres to get inserted rows back.
- Raw fragments with bindings: `knex.raw("?? = ?", ["status", value])`; `??` is an identifier,
  `?` a value.
- Transactions: `await knex.transaction(async (trx) => { await trx("orders").insert(row); ... })`
  commits on return and rolls back on throw.
- Batch inserts: `knex.batchInsert("orders", rows, 500)`.
- Upsert on Postgres and SQLite: `.insert(row).onConflict("sku").merge()`.
- Inspect SQL with `.toString()` or `.toSQL()` while debugging.

## Pitfalls
- Template strings inside `knex.raw()` are SQL injection; always use bindings.
- A query builder that is never awaited never runs; lint for floating promises.
- Scripts hang at the end because the pool is open; call `await knex.destroy()`.
- Editing a migration that already ran elsewhere changes nothing there; write a new migration.
- `migrate:rollback` runs only the last batch; know what is in it before running (ask first).

## Done when
- [ ] Migrations and seeds are in version control and run on a fresh database in CI.
- [ ] No string interpolated SQL; all raw calls use bindings.
- [ ] Pool size fits the database connection limit across all instances.
- [ ] CLI scripts close the pool and exit cleanly.
