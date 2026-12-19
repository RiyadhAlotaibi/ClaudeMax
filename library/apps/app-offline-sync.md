---
id: app-offline-sync
title: Offline-first and sync
category: apps
tags: [offline, sync, sqlite, conflict-resolution, outbox, mobile]
summary: Make mobile and desktop apps work without network using a local SQLite store, an outbox of pending changes and delta sync with conflict rules.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Offline-first and sync

**Use when:** users work in warehouses, deserts, basements or on flaky mobile data (field sales, delivery drivers, POS) and must never lose work.

## Quick start: Local schema
```sql
CREATE TABLE products (id TEXT PRIMARY KEY, name TEXT, price_halalas INTEGER, updated_at TEXT, deleted INTEGER DEFAULT 0);
CREATE TABLE outbox (
  id TEXT PRIMARY KEY,            -- uuid generated on device, doubles as idempotency key
  entity TEXT, entity_id TEXT, op TEXT,   -- op: upsert | delete
  payload TEXT, created_at TEXT, attempts INTEGER DEFAULT 0
);
CREATE TABLE sync_state (key TEXT PRIMARY KEY, value TEXT);   -- last_pulled_at cursor
```

## Sync loop (TypeScript, works with expo-sqlite, op-sqlite or better-sqlite3)
```ts
export async function sync() {
  // 1. push local changes in order
  const pending = await db.all('SELECT * FROM outbox ORDER BY created_at LIMIT 100');
  for (const c of pending) {
    const r = await fetch(`${API}/v1/sync/${c.entity}`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'Idempotency-Key': c.id },
      body: JSON.stringify({ op: c.op, id: c.entity_id, data: JSON.parse(c.payload) }),
    });
    if (r.ok || r.status === 409) await db.run('DELETE FROM outbox WHERE id = ?', c.id); // 409 = server won, pull will fix
    else { await db.run('UPDATE outbox SET attempts = attempts + 1 WHERE id = ?', c.id); break; }
  }
  // 2. pull server changes since the cursor
  const since = (await db.get("SELECT value FROM sync_state WHERE key='products'"))?.value ?? '1970-01-01T00:00:00Z';
  const { changes, cursor } = await (await fetch(`${API}/v1/sync/products?since=${encodeURIComponent(since)}`)).json();
  await db.transaction(async () => {
    for (const p of changes) {
      if (p.deleted) await db.run('DELETE FROM products WHERE id = ?', p.id);
      else await db.run(`INSERT INTO products (id, name, price_halalas, updated_at) VALUES (?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET name=excluded.name, price_halalas=excluded.price_halalas, updated_at=excluded.updated_at`,
        p.id, p.name, p.price_halalas, p.updated_at);
    }
    await db.run("INSERT OR REPLACE INTO sync_state VALUES ('products', ?)", cursor);
  });
}
```

## Core moves
- UI reads only from the local DB; network writes go through the outbox. The app feels instant online and offline.
- Write to the local table and the outbox in one transaction.
- Client-generated UUIDs (v7 for time order) so records can be created offline without id clashes.
- Server keeps `updated_at` and tombstones (`deleted=true`) so deletions sync; cursor is the server's max `updated_at`, not the device clock.
- Conflict policy per entity: last-write-wins for simple fields, server-authoritative for stock and prices, merge or CRDT (Yjs, Automerge) for collaborative text.
- Trigger sync on app start, on reconnect (`NetInfo`), after local writes (debounced 2 s) and periodically (WorkManager or BGTaskScheduler).
- Ready-made engines: WatermelonDB, PowerSync, ElectricSQL, Couchbase Lite (MongoDB Atlas Device Sync is deprecated).

## Pitfalls
- Using device time for ordering; clocks are wrong. Use server cursors.
- Hard deletes on the server that clients never learn about.
- Showing a spinner while waiting for the network defeats offline-first; show local data plus a sync badge.

## Done when
- [ ] Airplane-mode test: create, edit, delete, then reconnect; server matches.
- [ ] Two devices editing the same record resolve per the documented policy.
- [ ] Retried pushes never duplicate (idempotency keys).
- [ ] Pending change count is visible to the user.
