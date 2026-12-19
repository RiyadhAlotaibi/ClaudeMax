---
id: api-rest-design
title: REST API design
category: backend
tags: [rest, http, resources, status-codes, json]
summary: Design predictable REST APIs with clean resource URLs, correct verbs and status codes, filtering, and consistent JSON shapes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# REST API design

**Use when:** you are designing or reviewing HTTP endpoints that clients (web, mobile, partners) will depend on for years.

## Quick start
```http
GET    /v1/orders?status=paid&limit=20        200 list
POST   /v1/orders                              201 + Location: /v1/orders/ord_9f2
GET    /v1/orders/ord_9f2                      200 | 404
PATCH  /v1/orders/ord_9f2   {"note":"gift"}    200
DELETE /v1/orders/ord_9f2                      204
POST   /v1/orders/ord_9f2/refunds              201  (sub-resource for actions)
```

## Core moves
- Nouns in plural for collections (`/orders`), ids for items (`/orders/{id}`), actions become sub-resources (`/refunds`), not verbs (`/refundOrder`).
- Use prefixed, opaque ids (`ord_9f2kq`, `usr_31x`) so logs and support tickets are self-describing and ids cannot be enumerated.
- Status codes: 200 read/update, 201 create, 202 accepted async, 204 no body, 400 malformed, 401 no auth, 403 forbidden, 404 missing, 409 conflict, 422 validation, 429 rate limited.
- One JSON envelope for lists: `{"data":[...],"next_cursor":"..."}`; single items return the object itself.
- Field names in `snake_case` or `camelCase`, pick one per API and never mix. Money as integer minor units plus currency: `{"amount":12500,"currency":"SAR"}`.
- Timestamps in ISO 8601 UTC (`2026-12-19T08:30:00Z`); let clients localize to `Asia/Riyadh`.
- Filtering via query params (`?status=paid&created_after=...`), sorting via `?sort=-created_at`, sparse fields via `?fields=id,total`.
- PATCH with JSON Merge Patch (`application/merge-patch+json`) for partial updates; PUT only when the client sends the full resource.
- Return `ETag` on reads and honor `If-Match` on writes to stop lost updates (412 on mismatch).

## Pitfalls
- 200 with `{"error":...}` in the body breaks every HTTP client and cache. Use real status codes.
- Offset pagination on large tables gets slow and skips rows; use cursors (see `api-pagination-cursor`).
- Leaking database column names and auto-increment ids couples clients to your schema.
- Booleans that later need a third state (`is_active`) should start as enums (`status: active|paused|archived`).
- Returning different shapes for the same resource on different endpoints. Define one schema and reuse it.

## Done when
- [ ] Every endpoint has a documented method, path, request schema, response schema and error codes.
- [ ] Creates return 201 with `Location`, deletes return 204.
- [ ] Lists are paginated with a hard max `limit` (for example 100).
- [ ] Errors follow one format (problem+json, see `api-errors-problem-json`).
- [ ] Money, dates and ids follow the conventions above across all endpoints.
