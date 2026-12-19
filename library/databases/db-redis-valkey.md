---
id: db-redis-valkey
title: Redis and Valkey
category: databases
tags: [redis, valkey, cache, streams, ttl, in-memory]
summary: Run Redis or Valkey well, with key naming, TTLs, eviction policy, persistence, ACLs, streams and big key hygiene.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Redis and Valkey

**Use when:** you need an in-memory store for caching, sessions, rate limits, queues, leader
locks or leaderboards. Valkey is the BSD licensed Linux Foundation fork of Redis 7.2 and speaks
the same protocol, so commands below work on both.

## Quick start
```bash
# local instance (ask first)
docker run -d --name kv -p 6379:6379 valkey/valkey:8 \
  valkey-server --maxmemory 256mb --maxmemory-policy allkeys-lru
valkey-cli ping            # or redis-cli ping
```
```bash
SET app:user:42:profile '{"name":"Riyadh"}' EX 3600
INCR app:rate:ip:10.0.0.5:202612191200
EXPIRE app:rate:ip:10.0.0.5:202612191200 60
SET app:lock:invoice-run token123 NX PX 30000
ZADD app:leaderboard 1500 user:42
```

## Core moves
- Key naming: `app:entity:id:field`, lowercase, colon separated, so you can scan by prefix.
- Every cache key gets a TTL; add 10% random jitter so keys do not expire together.
- Pick `maxmemory-policy`: `allkeys-lru` for pure caches, `volatile-lru` or `noeviction` when
  the instance also holds data that must not vanish.
- Persistence: RDB snapshots for caches, AOF with `appendfsync everysec` when losing one second
  of writes is the most you can accept.
- Use `SCAN 0 MATCH app:user:* COUNT 1000` instead of `KEYS`.
- Pipeline batches of commands to cut round trips; use `MULTI`/`EXEC` only for atomic groups.
- Work queues: Streams with consumer groups (`XADD`, `XREADGROUP`, `XACK`, `XAUTOCLAIM`).
- Health: `INFO memory`, `INFO stats` (hit ratio = keyspace_hits / (hits + misses)),
  `redis-cli --bigkeys`, `--latency`.

## Pitfalls
- `KEYS *` or a huge `DEL` blocks the single command thread; use `SCAN` and `UNLINK`.
- Big keys (hashes with millions of fields, 50 MB strings) cause latency spikes and slow failover.
- Lock with `SET NX PX` and release only if the token matches (Lua compare and delete);
  a plain `DEL` can remove someone else's lock.
- Never expose 6379 publicly. Bind to a private address, keep `protected-mode yes`, and create
  ACL users (`ACL SETUSER app on >secret ~app:* +@read +@write`).
- Treating Redis as the only copy of important data without AOF and replicas.

## Done when
- [ ] `maxmemory` and an eviction policy are set deliberately.
- [ ] All cache keys have TTLs and a documented naming scheme.
- [ ] Auth or ACL users exist and the port is not public.
- [ ] `--bigkeys` shows nothing unexpected and the hit ratio is tracked.
