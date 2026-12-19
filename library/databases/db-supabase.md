---
id: db-supabase
title: Supabase
category: databases
tags: [supabase, postgres, rls, auth, realtime, baas]
summary: Ship apps on Supabase with CLI migrations, Row Level Security on every table, generated types and safe key handling.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Supabase

**Use when:** an app wants hosted Postgres plus auth, storage, realtime and an instant REST API,
with the browser talking to the database through Row Level Security.

## Quick start
```bash
npx supabase init
npx supabase start                    # local stack in Docker (ask first)
npx supabase migration new create_notes
# edit supabase/migrations/<timestamp>_create_notes.sql, then:
npx supabase db reset                 # rebuild local db from migrations (ask first)
npx supabase gen types typescript --local > src/lib/database.types.ts
```
```sql
create table public.notes (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);
alter table public.notes enable row level security;
create policy "own notes" on public.notes for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create index on public.notes (user_id);
```

## Core moves
- Enable RLS on every table in an exposed schema the moment you create it.
- Wrap `auth.uid()` as `(select auth.uid())` in policies so Postgres evaluates it once per
  query, and index the column the policy filters on.
- The anon key is public by design; the `service_role` key bypasses RLS and lives only on
  servers, edge functions and CI secrets.
- Ship schema through migrations: `supabase link`, then `supabase db push` (ask first).
- Regenerate types after each migration and commit them.
- Serverless and edge functions should use the pooled connection (Supavisor, transaction mode,
  port 6543); long lived servers can use the direct connection.
- Use Database Advisors (security and performance lints) in the dashboard before launch.

## Pitfalls
- A table without RLS in `public` is readable and writable by anyone with the anon key.
- Policies with joins to other RLS tables get slow; use a `security definer` helper function
  in a private schema with a fixed `search_path`.
- Editing production tables in the dashboard creates drift from your migrations; pull with
  `supabase db diff` and commit.
- Transaction mode pooling does not keep session state; avoid session level `SET` and
  prepared statements unless the driver handles it.
- Storage buckets need their own policies on `storage.objects`.

## Done when
- [ ] Every exposed table has RLS enabled and tested policies for each role.
- [ ] `service_role` key never appears in client bundles (search the build output).
- [ ] Schema lives in `supabase/migrations` and applies cleanly with `db reset`.
- [ ] Security and performance advisors show no open warnings.
