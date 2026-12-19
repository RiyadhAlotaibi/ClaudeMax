---
id: api-express
title: Express
category: backend
tags: [express, nodejs, typescript, middleware, helmet]
summary: Build a production Express 5 API in TypeScript with helmet, zod validation, async error handling, graceful shutdown and tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Express

**Use when:** you want the most widely known Node.js web framework with a huge middleware ecosystem, for a small to medium API.

## Quick start
```bash
npm init -y && npm i express@5 helmet cors zod pino-http && npm i -D typescript tsx @types/express vitest supertest   # (ask first)
```
```ts
// src/app.ts
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { z } from 'zod';

export const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: ['https://shop.example.sa'], credentials: true }));
app.use(express.json({ limit: '100kb' }));

const CreateOrder = z.object({ items: z.array(z.object({ sku: z.string(), qty: z.number().int().min(1) })).min(1) });

app.post('/v1/orders', async (req, res) => {          // Express 5 forwards rejected promises
  const body = CreateOrder.parse(req.body);
  const order = await orders.create(req.user.id, body);
  res.status(201).location(`/v1/orders/${order.id}`).json(order);
});
app.get('/healthz', (_req, res) => res.json({ ok: true }));
app.use(errorHandler);                                  // problem+json handler, see api-errors-problem-json

// src/server.ts
const server = app.listen(process.env.PORT ?? 3000);
process.on('SIGTERM', () => server.close(() => process.exit(0)));
```
```ts
// test
import request from 'supertest';
it('rejects empty orders', async () => {
  await request(app).post('/v1/orders').send({ items: [] }).expect(422);
});
```

## Core moves
- Use Express 5: async errors propagate to the error handler without wrappers.
- Middleware order matters: security headers, CORS, body parsers, auth, routes, 404, error handler last.
- Split routes with `express.Router()` per module; keep handlers thin and call services.
- Set body size limits and `express.raw` only on webhook routes that need the raw body.
- Run behind a reverse proxy and set `trust proxy` correctly so `req.ip` and HTTPS detection work.
- Use `node --watch` or `tsx watch src/server.ts` in development; build with `tsc` for production.

## Pitfalls
- Error handler defined before routes never runs; it must have 4 arguments and be registered last.
- `cors({ origin: '*', credentials: true })` is invalid and unsafe; list origins.
- Blocking the event loop with sync crypto or big JSON; offload to workers or queues.

## Done when
- [ ] `helmet`, CORS allowlist and body limits are on.
- [ ] Invalid input returns 422 problem+json, unknown errors return 500 without stack.
- [ ] SIGTERM drains connections before exit.
- [ ] Supertest suite runs in CI.
