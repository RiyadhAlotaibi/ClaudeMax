---
id: db-caching-patterns
title: Caching patterns for databases
category: databases
tags: [caching, cache-aside, invalidation, stampede, materialized-views, redis]
summary: Cut database load with cache-aside, write-through and materialized views, plus TTL jitter, stampede protection and invalidation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Caching patterns for databases

**Use when:** the same expensive reads repeat (product pages, menus, dashboards, settings) and the
database is the bottleneck, after indexes and queries are already sound.

## Quick start: Patterns
| Pattern | How | Fits |
| --- | --- | --- |
| Cache-aside | App reads cache, on miss reads DB and fills cache | Most read heavy apps |
| Read-through | Cache library loads from DB itself | Same, with a loader abstraction |
| Write-through | Write DB then cache in the same flow | Data read right after write |
| Write-behind | Write cache, flush to DB later | Counters, analytics; risk of loss |
| DB side cache | Materialized views, summary tables | Heavy aggregates and reports |

## Snippet: cache-aside with stampede protection (ioredis)
```ts
async function getProduct(id: number) {
  const key = `shop:product:${id}:v3`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);

  const lock = await redis.set(`${key}:lock`, "1", "PX", 5000, "NX");
  if (!lock) { await sleep(50); return getProduct(id); }      // another request is filling it
  try {
    const row = await db.query("SELECT * FROM product WHERE id = $1", [id]);
    const ttl = 600 + Math.floor(Math.random() * 60);           // 10 min plus jitter
    await redis.set(key, JSON.stringify(row ?? null), "EX", row ? ttl : 60);   // short negative cache
    return row;
  } finally { await redis.del(`${key}:lock`); }   // token checked release: see db-redis-valkey
}
// on update: commit the DB transaction first, then
await redis.del(`shop:product:${id}:v3`);
```

## Core moves
- Cache objects that are read far more than written; measure hit ratio and aim above 90%.
- Invalidate by deleting the key after the database commit; deleting before commit lets a reader
  refill the old value.
- Version keys (`:v3`) so a deploy that changes the shape just changes the version.
- Add TTL jitter so thousands of keys do not expire in the same second.
- Stampede protection: a short lock as above, request coalescing in process, or early
  probabilistic refresh before expiry.
- Negative caching for missing ids stops repeated misses hammering the database.
- Database side: `CREATE MATERIALIZED VIEW daily_sales AS ...;` then
  `REFRESH MATERIALIZED VIEW CONCURRENTLY daily_sales;` (needs a unique index) on a schedule.
- Edge and HTTP caching (`Cache-Control`, CDN) often beats any database cache for public pages.

## Pitfalls
- Caching per user or per tenant data under a key without the user or tenant id.
- Caching everything, including data that changes every second, raises complexity for no gain.
- Treating the cache as the source of truth; it must be safe to flush at any time.
- Large values (several MB) in Redis slow every client; cache smaller projections.

## Done when
- [ ] Each cached item has an owner, a TTL and a documented invalidation trigger.
- [ ] Hit ratio and database load were measured before and after.
- [ ] Keys include tenant or user ids where data is private.
- [ ] Flushing the whole cache in staging causes no errors, only slower requests.
