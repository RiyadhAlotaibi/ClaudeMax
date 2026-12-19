---
id: api-openapi-first
title: OpenAPI-first development
category: backend
tags: [openapi, swagger, contract, codegen, validation]
summary: Write the OpenAPI 3.1 contract first, lint it, mock it, generate typed clients and validate requests against it at runtime.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OpenAPI-first development

**Use when:** frontend, mobile and backend teams need to agree on an API before code exists, or you want typed clients generated instead of hand-written.

## Quick start
```yaml
# openapi.yaml
openapi: 3.1.0
info: { title: Shop API, version: 1.0.0 }
paths:
  /orders/{id}:
    get:
      operationId: getOrder
      parameters:
        - { name: id, in: path, required: true, schema: { type: string, pattern: '^ord_' } }
      responses:
        '200': { description: OK, content: { application/json: { schema: { $ref: '#/components/schemas/Order' } } } }
        '404': { $ref: '#/components/responses/NotFound' }
components:
  schemas:
    Order:
      type: object
      required: [id, total, currency]
      properties:
        id: { type: string }
        total: { type: integer, minimum: 0 }
        currency: { type: string, enum: [SAR, USD] }
  responses:
    NotFound: { description: Not found, content: { application/problem+json: { schema: { type: object } } } }
```
```bash
npx @redocly/cli lint openapi.yaml                     # lint the contract
npx @stoplight/prism-cli mock openapi.yaml -p 4010     # mock server for the frontend
npx openapi-typescript openapi.yaml -o src/api.d.ts    # TS types for clients
```

## Core moves
- Every operation gets a stable `operationId`; generators use it for function names.
- Put shared shapes in `components/schemas` and reference them; never inline the same object twice.
- Add `examples` to every schema so the mock server returns realistic data (Arabic names are fine: `"name": "رياض"`).
- Validate requests at runtime from the same file: `express-openapi-validator`, Fastify schemas, or FastAPI (which generates the spec from code instead).
- Run `redocly lint` and `oasdiff breaking old.yaml new.yaml` in CI to block breaking changes.
- Publish docs with `npx @redocly/cli build-docs openapi.yaml -o docs/index.html`.

## Pitfalls
- Spec and code drift apart. Fix by generating one from the other, never maintaining both by hand.
- `nullable: true` is OpenAPI 3.0; in 3.1 use `type: [string, 'null']`.
- Missing `required` arrays make every generated field optional and every client defensive.
- Generic `200: object` responses defeat the purpose; describe real schemas.

## Done when
- [ ] `redocly lint` passes with zero errors.
- [ ] A mock server runs from the spec and the frontend can build against it.
- [ ] Client types are generated in CI, not committed by hand.
- [ ] Breaking-change check runs on every pull request.
