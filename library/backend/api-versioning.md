---
id: api-versioning
title: API versioning
category: backend
tags: [versioning, deprecation, breaking-changes, sunset]
summary: Evolve APIs without breaking clients using additive changes, URL or header versions, Deprecation and Sunset headers and usage tracking.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# API versioning

**Use when:** mobile apps in the wild and partner integrations depend on your API and you need to change it.

## Quick start: Rule zero: avoid new versions
Non-breaking (ship any time):
- Add an optional field to a request, add a field to a response, add an endpoint, add an enum value only if clients were told to tolerate unknowns.

Breaking (needs a version):
- Remove or rename a field, change a type, make an optional field required, change status codes or error types, change default sort or page size.

## Strategies
```http
GET /v1/orders                                  # URL major version: simplest, cache friendly, most common
GET /orders  Accept: application/vnd.shop.v2+json  # media type versioning
GET /orders  Stripe-Version: 2026-12-01         # date-pinned versions per account (Stripe style)
```

## Deprecate politely
```ts
app.use('/v1', (req, res, next) => {
  res.set('Deprecation', '@1767225600');                       // RFC 9745: deprecated since 2026-01-01
  res.set('Sunset', 'Wed, 30 Jun 2027 23:59:59 GMT');          // RFC 8594
  res.set('Link', '<https://docs.example.sa/migrate-v2>; rel="deprecation"');
  metrics.increment('api.v1.calls', { client: req.apiKey?.clientId ?? 'unknown' });
  next();
}, v1Router);
app.use('/v2', v2Router);
```

## Core moves
- Major versions in the URL (`/v1`, `/v2`), never minor; additive changes need no version.
- Implement v1 as an adapter on top of v2 services so business logic exists once.
- Date-based versions: store the pinned version on the API key and transform responses through a chain of version changes.
- Mobile apps: send `X-App-Version`; return 426 Upgrade Required with a store link below the minimum supported build.
- Track calls per version and per client; email owners still on the old version 90, 30 and 7 days before sunset.
- Contract tests (Pact or OpenAPI diff with `oasdiff breaking`) catch accidental breaks in CI.

## Pitfalls
- Shipping v2 by copying the whole codebase doubles every bug fix.
- Versioning each endpoint separately (`/orders/v3`, `/users/v1`) confuses everyone.
- Turning off v1 on the sunset date without checking traffic breaks the biggest customer.

## Done when
- [ ] CI blocks breaking changes to a published version.
- [ ] Deprecated versions return `Deprecation`, `Sunset` and `Link` headers.
- [ ] Dashboards show traffic per version and per client.
- [ ] Migration guide exists with before and after examples.
