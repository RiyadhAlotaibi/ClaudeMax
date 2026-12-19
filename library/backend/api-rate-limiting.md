---
id: api-rate-limiting
title: Rate limiting
category: backend
tags: [rate-limit, redis, token-bucket, 429, abuse]
summary: Protect APIs from abuse and overload with Redis-backed sliding window or token bucket limits, proper 429 headers and tiered quotas.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rate limiting

**Use when:** login, OTP, search or public endpoints can be abused, or you sell API plans with quotas.

## Quick start: Sliding window in Redis (atomic Lua)
```ts
const script = `
local key, now, window, limit = KEYS[1], tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])
redis.call('ZREMRANGEBYSCORE', key, 0, now - window)
local count = redis.call('ZCARD', key)
if count >= limit then return {0, count} end
redis.call('ZADD', key, now, now .. '-' .. math.random())
redis.call('PEXPIRE', key, window)
return {1, count + 1}`;

export function limit(name: string, max: number, windowMs: number, keyFn: (req) => string) {
  return async (req, res, next) => {
    const key = `rl:${name}:${keyFn(req)}`;
    const [allowed, count] = await redis.eval(script, 1, key, Date.now(), windowMs, max) as [number, number];
    res.set('RateLimit-Limit', String(max));
    res.set('RateLimit-Remaining', String(Math.max(0, max - count)));
    if (!allowed) {
      res.set('Retry-After', String(Math.ceil(windowMs / 1000)));
      return res.status(429).json({ type: 'about:blank', title: 'Too many requests', status: 429 });
    }
    next();
  };
}
app.post('/auth/login', limit('login-ip', 20, 15 * 60_000, (r) => r.ip), limit('login-acct', 5, 15 * 60_000, (r) => r.body.email));
```

## Core moves
- Key by the most specific identity: API key or user id when authenticated, IP otherwise, and both for login.
- Typical limits: login 5 per account per 15 min, OTP send 3 per phone per hour, public API 60 req/min, authenticated 600 req/min.
- Token bucket for bursty APIs (capacity 100, refill 10/s); sliding window for security limits.
- Behind a proxy set `app.set('trust proxy', 1)` (or read `CF-Connecting-IP`) so `req.ip` is the client, not the load balancer.
- Put a coarse limit at the edge too (Cloudflare, nginx `limit_req zone=api burst=20 nodelay`).
- Return 429 with `Retry-After`; clients back off with jitter.
- Ready-made: `rate-limiter-flexible` (Node), `django-ratelimit`, `slowapi` (FastAPI), Laravel `RateLimiter::for`, ASP.NET `AddRateLimiter`.

## Pitfalls
- In-memory counters with several instances multiply the real limit by instance count.
- Limiting by IP only punishes users behind shared carrier NAT (common on Saudi mobile networks). Combine with account keys.
- Trusting any `X-Forwarded-For` value lets attackers spoof IPs. Trust only your proxy hop.

## Done when
- [ ] Load test shows 429s at the configured threshold across all instances.
- [ ] Responses include `RateLimit-*` and `Retry-After` headers.
- [ ] Login and OTP endpoints have per-account limits.
- [ ] Limits are config values, not hard-coded.
