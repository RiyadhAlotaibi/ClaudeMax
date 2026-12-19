---
id: sec-api-security
title: API Security (OWASP API Top 10)
category: security
tags: [api, owasp-api, bola, graphql]
summary: Secure REST and GraphQL APIs against broken object authorization, excessive data exposure, mass assignment and resource abuse.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# API Security (OWASP API Top 10)

**Use when:** Designing, reviewing or launching a public or mobile-facing API.

## Quick start
```ts
// zod: strict input schema blocks mass assignment and wrong types
import { z } from 'zod';
const UpdateProfile = z.object({ name: z.string().min(1).max(80), phone: z.string().regex(/^\+9665\d{8}$/) }).strict();
app.patch('/api/me', requireAuth, async (req, res) => {
  const body = UpdateProfile.parse(req.body);                       // unknown keys like "role" throw
  const user = await db.user.update({ where: { id: req.user.id }, data: body,
    select: { id: true, name: true, phone: true } });              // explicit output fields
  res.json(user);
});
```

## Core moves
- API1 BOLA: check object ownership on every request (see sec-owasp-access-control).
- API3: return explicit DTOs with `select`/serializers; never `res.json(dbRow)` which leaks hashes and internal flags.
- Validate every input with strict schemas (zod `.strict()`, pydantic `extra='forbid'`, FluentValidation).
- API4: paginate with a max page size (e.g. `limit` capped at 100), cap body size, set timeouts.
- GraphQL: disable introspection in production, set depth limit (e.g. 7) and query cost limits, and authorize in resolvers.
- Version and inventory every endpoint (OpenAPI); old `/v1` routes left running are a common hole.
- Authenticate with short-lived tokens (OAuth 2.1, PKCE for mobile) and scope them per client.
- Return consistent error bodies (RFC 9457 problem+json) with no stack traces.

## Pitfalls
- Mobile apps 'hide' endpoints; anyone can proxy the app and call them directly.
- Filtering sensitive fields in the frontend instead of the API response.
- Unbounded `?limit=100000` or GraphQL nested queries used for denial of service.
- API keys in mobile apps are public; treat them as identifiers, not secrets.

## Done when
- [ ] OpenAPI spec covers every live endpoint; unused versions are removed.
- [ ] All handlers validate input with strict schemas and return explicit fields.
- [ ] Pagination, body size and query cost are capped.
- [ ] Cross-user object access tests pass.
