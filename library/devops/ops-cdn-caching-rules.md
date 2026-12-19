---
id: ops-cdn-caching-rules
title: CDN caching rules
category: devops
tags: [cdn, cache-control, cloudflare, cloudfront, etag, performance]
summary: Set Cache-Control per file type so assets cache for a year, HTML stays fresh, APIs stay private, and purges stay rare.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CDN caching rules

**Use when:** a site sits behind Cloudflare, CloudFront, Fastly, Vercel or Netlify, and you want fast repeat loads without users seeing stale pages.

## Quick start
| Path | Cache-Control | Why |
| --- | --- | --- |
| `/assets/*.[hash].js`, `.css`, `.woff2` | `public, max-age=31536000, immutable` | file name changes on every build |
| `/images/*` (not hashed) | `public, max-age=86400, stale-while-revalidate=604800` | refresh daily |
| `*.html`, `/` | `public, max-age=0, must-revalidate` | always check for a new deploy |
| `/api/*` | `private, no-store` | user-specific data |
| `/api/public/products` | `public, s-maxage=60, stale-while-revalidate=300` | CDN caches, browser does not |

```bash
curl -sI https://example.com/assets/app.3f9a1c.js | grep -i -E "cache-control|cf-cache-status|age|x-cache"
```

## Core moves
- Hash file names in the build (Vite, Next, webpack do it by default), then cache them forever.
- `s-maxage` applies to shared caches (CDN) only; `max-age` applies to browsers.
- `stale-while-revalidate` serves the cached copy instantly while refreshing in the background.
- Never cache responses that set cookies or depend on `Authorization`; send `private` or `no-store`.
- Cloudflare: HTML is not cached by default; add a Cache Rule only if pages are identical for all users.
- Vary correctly: `Vary: Accept-Encoding` is fine; `Vary: Cookie` effectively disables CDN caching.
- Purge by URL or tag after content changes, not "purge everything", which spikes origin load.
- Target cache hit ratio above 90 percent for static assets; check the CDN analytics.

## Pitfalls
- `immutable` on non-hashed files means users keep old CSS for a year.
- Caching a logged-in page at the CDN shows one user's data to others. Test with two accounts.
- `ETag` differs across servers behind a load balancer, causing needless full downloads.
- Query-string cache busting (`app.js?v=2`) is ignored by some CDN settings; prefer hashed names.

## Done when
- [ ] Hashed assets return one year immutable.
- [ ] HTML revalidates on each request.
- [ ] Private API responses are `no-store`.
- [ ] `curl -I` shows cache HITs on the second request for assets.
