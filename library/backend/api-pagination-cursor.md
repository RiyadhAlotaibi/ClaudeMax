---
id: api-pagination-cursor
title: Cursor pagination
category: backend
tags: [pagination, cursor, keyset, postgres, performance]
summary: Paginate large lists with keyset cursors that stay fast at any depth and never skip or duplicate rows when data changes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cursor pagination

**Use when:** lists can grow past a few thousand rows, feed infinite scroll, or are written to while users page through them.

## Quick start: Query (Postgres keyset)
```sql
CREATE INDEX orders_store_created_id ON orders (store_id, created_at DESC, id DESC);

-- first page
SELECT id, created_at, total FROM orders
WHERE store_id = $1
ORDER BY created_at DESC, id DESC
LIMIT 21;                                   -- page size + 1 to know if there is more

-- next page, cursor = last row (created_at, id)
SELECT id, created_at, total FROM orders
WHERE store_id = $1 AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC
LIMIT 21;
```

## Encode the cursor
```ts
const encode = (row: { created_at: Date; id: string }) =>
  Buffer.from(JSON.stringify([row.created_at.toISOString(), row.id])).toString('base64url');
const decode = (c: string) => JSON.parse(Buffer.from(c, 'base64url').toString()) as [string, string];

export async function listOrders(storeId: string, cursor?: string, limit = 20) {
  limit = Math.min(Math.max(limit, 1), 100);
  const rows = cursor
    ? await sql`SELECT * FROM orders WHERE store_id=${storeId} AND (created_at, id) < (${decode(cursor)[0]}, ${decode(cursor)[1]})
                ORDER BY created_at DESC, id DESC LIMIT ${limit + 1}`
    : await sql`SELECT * FROM orders WHERE store_id=${storeId} ORDER BY created_at DESC, id DESC LIMIT ${limit + 1}`;
  const page = rows.slice(0, limit);
  return { data: page, next_cursor: rows.length > limit ? encode(page.at(-1)!) : null };
}
```

## Core moves
- Always add a unique tiebreaker (`id`) to the sort so the order is total.
- Index exactly the filter plus sort columns, in the same direction.
- Cursors are opaque base64url strings; clients must not build them. Optionally sign them with HMAC.
- Response shape: `{"data":[...],"next_cursor":"..."|null}`; GraphQL uses Relay `pageInfo { endCursor hasNextPage }`.
- Cap `limit` (for example 100) and default to 20.
- If users need "page 7 of 40", offer it only on small filtered sets; otherwise show "Load more".

## Pitfalls
- `OFFSET 100000` scans and throws away 100k rows; latency grows linearly.
- Sorting by a non-unique column alone duplicates or skips rows at page boundaries.
- Changing the sort order with the same cursor; encode sort field in the cursor and reject mismatches.

## Done when
- [ ] `EXPLAIN ANALYZE` shows an index scan for deep pages, under 10 ms.
- [ ] Inserting rows while paging causes no duplicates or gaps.
- [ ] `next_cursor` is null on the last page.
- [ ] `limit` above the max is clamped.
