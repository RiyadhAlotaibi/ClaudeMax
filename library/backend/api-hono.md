---
id: api-hono
title: Hono
category: backend
tags: [hono, edge, cloudflare-workers, bun, typescript]
summary: Build tiny, fast TypeScript APIs with Hono that run on Cloudflare Workers, Bun, Deno and Node, with zod validation and typed RPC clients.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Hono

**Use when:** you want an API on the edge (Cloudflare Workers, Vercel Edge) or on Bun with near-zero cold start and end-to-end types.

## Quick start
```bash
npm create hono@latest shop-api   # pick cloudflare-workers, bun or nodejs (ask first)
npm i zod @hono/zod-validator   # (ask first)
```
```ts
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { secureHeaders } from 'hono/secure-headers';
import { jwt } from 'hono/jwt';
import { HTTPException } from 'hono/http-exception';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';

type Bindings = { DB: D1Database; JWT_SECRET: string; CACHE: KVNamespace };
const app = new Hono<{ Bindings: Bindings }>();

app.use('*', secureHeaders(), cors({ origin: 'https://shop.example.sa' }));
app.use('/v1/*', (c, next) => jwt({ secret: c.env.JWT_SECRET, alg: 'HS256' })(c, next));

const route = app.post('/v1/orders',
  zValidator('json', z.object({ items: z.array(z.object({ sku: z.string(), qty: z.number().int().min(1) })).min(1) })),
  async (c) => {
    const body = c.req.valid('json');
    const id = `ord_${crypto.randomUUID().slice(0, 8)}`;
    await c.env.DB.prepare('INSERT INTO orders (id, user_id, items) VALUES (?, ?, ?)')
      .bind(id, c.get('jwtPayload').sub, JSON.stringify(body.items)).run();
    return c.json({ id }, 201);
  });

app.onError((err, c) => err instanceof HTTPException ? err.getResponse()
  : c.json({ title: 'Something went wrong', status: 500 }, 500));
export type AppType = typeof route;
export default app;
```
```ts
// typed client in the frontend
import { hc } from 'hono/client';
import type { AppType } from '../api/src';
const client = hc<AppType>('https://api.example.sa');
const res = await client.v1.orders.$post({ json: { items: [{ sku: 'TSHIRT-M', qty: 2 }] } });
```
```bash
npx wrangler dev        # local Workers runtime
npx wrangler deploy     # (ask first)
```

## Core moves
- Uses Web standard `Request` and `Response`, so the same code runs on every runtime.
- Bindings (D1, KV, R2, Queues, secrets) are typed through the generic and read from `c.env`.
- Built-in middleware: `cors`, `secureHeaders`, `jwt`, `bearerAuth`, `etag`, `cache`, `compress`, `logger`.
- `hc` RPC client gives frontend type safety without codegen; export the route type.
- Group routes with `app.route('/v1/orders', ordersApp)` to keep files small.
- Testing: `await app.request('/v1/orders', { method: 'POST', body })` runs without a server.

## Pitfalls
- Node-only packages (fs, native modules) fail on Workers; check runtime compatibility.
- Workers have CPU time limits per request; move heavy work to Queues.
- Long-lived DB connections do not fit the edge; use D1, Hyperdrive, Neon serverless or HTTP drivers.

## Done when
- [ ] `wrangler dev` (or `bun run`) serves the API locally with secrets from `.dev.vars`.
- [ ] Inputs validated with zod; errors return JSON, not HTML.
- [ ] Frontend uses the typed `hc` client.
- [ ] Tests run with `app.request`.
