---
id: api-fastify
title: Fastify
category: backend
tags: [fastify, nodejs, json-schema, typebox, performance]
summary: Build fast, schema-validated Node APIs with Fastify, TypeBox types, plugins and encapsulation, and auto-generated OpenAPI docs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Fastify

**Use when:** you want a Node API with built-in validation, serialization speed (often 2x Express) and a clean plugin system.

## Quick start
```bash
npm i fastify @fastify/helmet @fastify/cors @fastify/swagger @fastify/swagger-ui @sinclair/typebox @fastify/type-provider-typebox   # (ask first)
```
```ts
import Fastify from 'fastify';
import { Type, TypeBoxTypeProvider } from '@fastify/type-provider-typebox';

const app = Fastify({ logger: true, trustProxy: true, bodyLimit: 100_000 }).withTypeProvider<TypeBoxTypeProvider>();
await app.register(import('@fastify/helmet'));
await app.register(import('@fastify/cors'), { origin: ['https://shop.example.sa'] });
await app.register(import('@fastify/swagger'), { openapi: { info: { title: 'Shop API', version: '1.0.0' } } });
await app.register(import('@fastify/swagger-ui'), { routePrefix: '/docs' });

const Order = Type.Object({ id: Type.String(), total: Type.Integer(), currency: Type.Literal('SAR') });

app.register(async (orders) => {
  orders.addHook('preHandler', orders.authenticate);          // scoped to this plugin only
  orders.get('/:id', {
    schema: { params: Type.Object({ id: Type.String({ pattern: '^ord_' }) }), response: { 200: Order } },
  }, async (req) => {
    const o = await repo.byId(req.params.id);                  // req.params.id is typed as string
    if (!o) throw app.httpErrors?.notFound?.() ?? Object.assign(new Error('Not found'), { statusCode: 404 });
    return o;                                                   // serialized by the response schema
  });
}, { prefix: '/v1/orders' });

await app.listen({ port: 3000, host: '0.0.0.0' });
```
```ts
// test without a network socket
const res = await app.inject({ method: 'GET', url: '/v1/orders/ord_1', headers: { authorization: 'Bearer t' } });
expect(res.statusCode).toBe(200);
```

## Core moves
- Define `schema` on every route: validation for input, fast serialization and leak protection for output (extra fields are dropped).
- Plugins are encapsulated; decorators and hooks registered inside a plugin do not leak out. Use `fastify-plugin` to share deliberately.
- Use `decorate` for shared services (`app.decorate('db', pool)`) and `decorateRequest` for per-request data.
- Lifecycle hooks: `onRequest` (auth), `preValidation`, `preHandler`, `onSend`, `onClose` (close DB pools).
- `app.inject()` makes tests fast and reliable.
- `@fastify/sensible` adds `httpErrors`; `@fastify/rate-limit` adds Redis-backed limits.

## Pitfalls
- Mixing `async` handlers with `reply.send()` and a return value sends twice; pick one.
- Forgetting `host: '0.0.0.0'` in containers makes the server unreachable.
- Response schema missing a field silently strips it from the output.

## Done when
- [ ] Every route has params, body and response schemas.
- [ ] `/docs` shows the generated OpenAPI.
- [ ] Tests use `inject` and cover 2xx and 4xx paths.
- [ ] Graceful close releases DB and Redis connections.
