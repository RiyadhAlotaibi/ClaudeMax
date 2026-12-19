---
id: sec-rate-limiting-bots
title: Rate Limiting and Bot Defence
category: security
tags: [rate-limit, bots, nginx, turnstile]
summary: Throttle logins, APIs and checkout with nginx, Express or Redis limits, and stop abusive bots with challenges and behaviour signals.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rate Limiting and Bot Defence

**Use when:** Login brute force, scraping, carding on checkout, signup spam or API abuse is happening or must be prevented before launch.

## Quick start
```nginx
limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;
limit_req_zone $binary_remote_addr zone=api:10m rate=20r/s;
location = /api/login { limit_req zone=login burst=5 nodelay; limit_req_status 429; proxy_pass http://app; }
location /api/        { limit_req zone=api burst=40;          limit_req_status 429; proxy_pass http://app; }
```
```js
import rateLimit from 'express-rate-limit';
app.use('/api/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false }));
```

## Core moves
- Limit by several keys: IP, account (email), device or session, and API key; IP alone fails against botnets.
- Use a shared store (Redis, `rate-limit-redis`) when running more than one app instance.
- Return 429 with `Retry-After`; clients and good bots respect it.
- Protect signup, login, password reset, OTP send, coupon apply and checkout separately with tighter limits.
- Add an invisible challenge (Cloudflare Turnstile, hCaptcha) on high-value forms and verify the token server side.
- Cap OTP/SMS sends per number per day (e.g. 5) to stop SMS pumping fraud.
- Detect carding: many small failed payments from one card BIN range or session, then block and alert.
- Behind a proxy set the real client IP correctly (`set_real_ip_from` + `real_ip_header CF-Connecting-IP`) before limiting.

## Pitfalls
- Rate limiting on `X-Forwarded-For` without trusting only your proxy lets attackers spoof any IP.
- Locking accounts permanently lets attackers lock out real users; use backoff and notify.
- In-memory limits reset on every deploy and differ per pod.
- Blocking all data-center IPs breaks legitimate integrations; challenge instead of block.

## Done when
- [ ] Login, reset, OTP and checkout have explicit limits returning 429.
- [ ] Limits are shared across instances.
- [ ] High-value forms verify a challenge token server side.
- [ ] Rate-limit hits are logged and visible on a dashboard.
