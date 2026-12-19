---
id: ops-supabase-deploy
title: Supabase deploy, migrations and edge functions
category: devops
tags: [supabase, postgres, migrations, edge-functions, rls, cli]
summary: Manage Supabase with the CLI: local stack, versioned migrations, RLS policies, edge functions and CI deploys.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Supabase deploy, migrations and edge functions

**Use when:** an app uses Supabase for Postgres, auth or storage, and schema changes must be versioned instead of clicked in the dashboard.

## Quick start
```bash
npx supabase init
npx supabase start                         # local stack in Docker (ask first)
npx supabase migration new add_orders
# write SQL in supabase/migrations/<timestamp>_add_orders.sql
npx supabase db reset                      # rebuild local DB from migrations (ask first)
npx supabase link --project-ref abcd1234
npx supabase db push                       # apply migrations to remote (ask first)
npx supabase functions deploy send-email   # (ask first)
npx supabase secrets set RESEND_KEY=...    # (ask first)
```
```sql
create table public.orders (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  total numeric(10,2) not null check (total >= 0),
  created_at timestamptz default now()
);
alter table public.orders enable row level security;
create policy "own orders" on public.orders
  for select using (auth.uid() = user_id);
```

## Core moves
- Every table in `public` gets `enable row level security` plus explicit policies.
- The `anon` key is public; the `service_role` key bypasses RLS and must stay server side only.
- Pull remote changes made in the dashboard with `supabase db diff -f name` and commit them.
- Generate types: `npx supabase gen types typescript --linked > src/types/db.ts`.
- CI: run `supabase db push` with `SUPABASE_ACCESS_TOKEN` and `SUPABASE_DB_PASSWORD` from secrets.
- Daily backups are on paid plans; for free projects schedule `pg_dump` (see ops-backups-automation).

## Pitfalls
- RLS enabled with no policy returns empty results, not errors.
- Editing tables in the dashboard and in migrations causes drift; pick migrations as the source of truth.
- Free projects pause after 7 days of inactivity.
- `db reset` against a linked remote is destructive; run it locally only.

## Done when
- [ ] Schema lives in `supabase/migrations` and applies cleanly with `db reset`.
- [ ] RLS is enabled with policies on every public table.
- [ ] `service_role` key is not in any client bundle.
- [ ] Edge functions and secrets deploy from CI.
