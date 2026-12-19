---
id: ops-cloudflare-pages-workers
title: Cloudflare Pages and Workers
category: devops
tags: [cloudflare, pages, workers, wrangler, edge, kv, d1, r2]
summary: Deploy static sites to Cloudflare Pages and edge APIs to Workers with wrangler, KV, D1, R2 and secrets.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cloudflare Pages and Workers

**Use when:** a site needs global edge hosting with generous free limits, or a small API should run close to users without servers.

## Quick start
```bash
npm create cloudflare@latest my-api       # scaffold a Worker (ask first)
cd my-api
npx wrangler dev                          # local at http://localhost:8787
npx wrangler secret put API_KEY           # stored encrypted (ask first)
npx wrangler deploy                       # (ask first)
npx wrangler pages deploy dist --project-name my-site   # static site (ask first)
```
```ts
// src/index.ts
export interface Env { CACHE: KVNamespace; API_KEY: string }
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/health") return new Response("ok");
    const hit = await env.CACHE.get(url.pathname);
    if (hit) return new Response(hit, { headers: { "content-type": "application/json" } });
    return Response.json({ path: url.pathname }, { status: 404 });
  },
};
```
```toml
# wrangler.toml
name = "my-api"
main = "src/index.ts"
compatibility_date = "2026-12-01"
[[kv_namespaces]]
binding = "CACHE"
id = "<kv-id>"
```

## Core moves
- Pages for static or framework sites (connect the GitHub repo for previews per branch).
- Workers for APIs, redirects, A/B logic and edge auth. Free tier: 100k requests per day.
- Storage: KV for read-heavy key values, D1 for SQLite, R2 for files with no egress fees, Durable Objects for state.
- Pages Functions: files in `functions/api/*.ts` become routes under `/api/*`.
- Keep `compatibility_date` set and bump it deliberately.
- Tail live logs: `npx wrangler tail`.
- Custom domain: add a route or custom domain in the Worker settings; DNS must be on Cloudflare.

## Pitfalls
- Workers are not Node: no `fs`, limited `net`. Enable `nodejs_compat` flag for common Node APIs.
- CPU time limit is 10 ms on free plan; heavy work belongs elsewhere.
- Secrets put in `[vars]` are public in the config; use `wrangler secret put`.
- KV is eventually consistent (up to 60 s); do not use it for counters.

## Done when
- [ ] `wrangler dev` runs locally and `deploy` succeeds.
- [ ] Secrets are set with `wrangler secret`, not in `wrangler.toml`.
- [ ] Custom domain serves the Worker or Pages site over HTTPS.
- [ ] Logs are reachable with `wrangler tail`.
