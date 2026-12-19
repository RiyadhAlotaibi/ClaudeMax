---
id: api-cache-redis
title: Caching with Redis
category: backend
tags: [redis, cache, cache-aside, ttl, stampede]
summary: Speed up APIs with Redis cache-aside, sane TTLs, tag-based invalidation, stampede protection and HTTP cache headers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Caching with Redis

**Use when:** the same expensive reads (product pages, category trees, exchange rates, dashboards) hit the database again and again.

## Quick start: Cache-aside with stampede protection
```ts
import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL!);

export async function cached<T>(key: string, ttlSec: number, load: () => Promise<T>): Promise<T> {
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);
  const lock = await redis.set(`${key}:lock`, '1', 'EX', 10, 'NX');
  if (!lock) { await new Promise((r) => setTimeout(r, 100)); return cached(key, ttlSec, load); }
  try {
    const value = await load();
    const jitter = Math.floor(Math.random() * ttlSec * 0.1);    // spread expiries
    await redis.set(key, JSON.stringify(value), 'EX', ttlSec + jitter);
    return value;
  } finally { await redis.del(`${key}:lock`); }
}

const product = await cached(`v1:product:${id}`, 300, () => db.product.findUnique({ where: { id } }));
// on write
await redis.del(`v1:product:${id}`);
```

## Tag invalidation
```ts
await redis.sadd(`tag:store:${storeId}`, key);        // when caching
const keys = await redis.smembers(`tag:store:${storeId}`); // when store settings change
if (keys.length) await redis.del(...keys, `tag:store:${storeId}`);
```

## Core moves
- Version key prefixes (`v1:`) so a deploy with a new shape can bump to `v2:` instead of flushing.
- TTL guide: config 1 to 5 min, product pages 5 min, exchange rates 1 h, sessions as long as the session.
- Delete on write (not update) to avoid racing writers putting stale data back.
- Cache the negative result (`null`) for 30 s to stop floods for missing ids.
- Set `maxmemory 2gb` and `maxmemory-policy allkeys-lru` on cache-only Redis; use a separate Redis for queues (noeviction).
- HTTP layer: `Cache-Control: public, max-age=60, stale-while-revalidate=300` plus a CDN often beats Redis.
- Measure hit ratio: `INFO stats` gives `keyspace_hits` and `keyspace_misses`; aim above 90 percent.

## Pitfalls
- Caching per-user data under a shared key leaks one user's data to another. Include user or tenant id in the key.
- `KEYS *` in production blocks Redis. Use `SCAN` or tag sets.
- Caching without invalidation paths: users see old prices after edits.

## Done when
- [ ] p95 latency on cached endpoints dropped and DB QPS fell.
- [ ] Editing an entity shows fresh data on the next read.
- [ ] Keys include tenant scope where data is private.
- [ ] Redis eviction policy and memory limit are set.
