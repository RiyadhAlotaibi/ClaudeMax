---
id: db-prisma
title: Prisma ORM
category: databases
tags: [prisma, orm, typescript, migrations, nodejs, nextjs]
summary: Use Prisma ORM with a clean schema, migrate dev and deploy, lean selects, transactions and serverless-safe connections.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Prisma ORM

**Use when:** a TypeScript or Node project (Next.js, Express, NestJS) wants a typed client and
schema driven migrations for Postgres, MySQL, SQLite, SQL Server or MongoDB.

## Quick start
```bash
npm i -D prisma && npm i @prisma/client      # (ask first)
npx prisma init --datasource-provider postgresql
```
```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  orders    Order[]
  createdAt DateTime @default(now())
}
model Order {
  id        Int      @id @default(autoincrement())
  userId    Int
  user      User     @relation(fields: [userId], references: [id])
  total     Decimal  @db.Decimal(12, 2)
  status    String   @default("pending")
  createdAt DateTime @default(now())
  @@index([userId, createdAt])
}
```
```bash
npx prisma migrate dev --name init     # dev only: creates and applies a migration
npx prisma migrate deploy              # CI and production: applies pending migrations (ask first)
npx prisma studio
```

## Core moves
- Commit `prisma/migrations`; review each generated SQL file before merging.
- Fetch only what you show: `select: { id: true, email: true }`; `include` loads whole relations.
- Avoid N+1: fetch relations in one call (`include: { orders: true }`) or batch with `findMany`
  and `where: { id: { in: ids } }`.
- Atomic multi step work: `await prisma.$transaction(async (tx) => { ... })`, keep it short.
- One `PrismaClient` per process; in Next.js dev cache it on `globalThis` to avoid hot reload leaks.
- Serverless: use a pooled URL with a small `connection_limit`, or a driver adapter (`@prisma/adapter-pg`, Neon, PlanetScale).
- Seed with `prisma db seed` wired to a script in `package.json` or `prisma.config.ts`.
- Recent major versions move config into `prisma.config.ts` and change the generator output;
  follow the upgrade guide for your version.

## Pitfalls
- `migrate dev` may reset the dev database on drift; never point it at shared or prod data.
- `db push` skips migration history; fine for prototypes, wrong for production.
- `Decimal` and `BigInt` do not serialize with `JSON.stringify`; convert to strings at the API edge.
- `$queryRawUnsafe` with string interpolation is SQL injection; use tagged `$queryRaw`.
- Long interactive transactions hold connections and time out (default 5 s); move slow work out.

## Done when
- [ ] Migrations are committed and CI runs `prisma migrate deploy` on a fresh database.
- [ ] Hot endpoints use `select` and no N+1 patterns (check query logs with `log: ["query"]`).
- [ ] Production uses a pooled connection suited to the runtime.
- [ ] No unsafe raw queries with interpolated input.
