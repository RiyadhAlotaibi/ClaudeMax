---
id: sec-error-pages-robots
title: Safe 404, Error Pages and robots.txt
category: security
tags: [404, error-pages, robots-txt, information-disclosure]
summary: Ship custom 404 and 500 pages that leak nothing, and a robots.txt that guides crawlers without advertising sensitive paths.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Safe 404, Error Pages and robots.txt

**Use when:** Preparing a site for launch and you need branded error pages, a robots.txt and a check that neither leaks internals.

## Quick start
```nginx
error_page 404 /404.html;
error_page 500 502 503 504 /50x.html;
location = /404.html { internal; }
location = /50x.html { internal; }
proxy_intercept_errors on;        # replace upstream stack traces with the static page
```
```text
# /robots.txt
User-agent: *
Disallow: /cart
Disallow: /checkout
Disallow: /search?
Sitemap: https://riyadhshop.sa/sitemap.xml
```

## Core moves
- Return real status codes: a 404 page must send HTTP 404 (soft 404s with 200 hurt SEO and confuse scanners checks).
- Error pages show a friendly message, a search box and home link, plus a request id for support; never stack traces, SQL or framework versions.
- Framework settings: Express final handler returning a template, Django `DEBUG=False` with `404.html`/`500.html`, ASP.NET `UseExceptionHandler("/error")` and `UseStatusCodePagesWithReExecute("/error/{0}")`.
- robots.txt is public: do not list secret admin paths there; protect them with auth instead.
- Use `noindex` meta or `X-Robots-Tag: noindex` for pages that must not appear in search but are reachable.
- Static hosts: Netlify/Vercel/Cloudflare Pages use a root `404.html` automatically.
- Test: `curl -s -o /dev/null -w "%{http_code}" https://site/nope` returns 404 and the body has no internals.

## Pitfalls
- `Disallow: /admin-secret-2026/` tells every attacker where the admin is.
- Different responses for existing vs missing private resources leak existence; return the same 404.
- 500 pages that call the database or external fonts fail during the very outage they report; keep them static.
- Blocking CSS/JS in robots.txt stops Google from rendering pages correctly.

## Done when
- [ ] Missing URLs return 404 with the custom page.
- [ ] Forced server errors show the static 50x page with no internal details.
- [ ] robots.txt lists only crawl guidance and the sitemap.
- [ ] Search Console shows no soft 404 warnings.
