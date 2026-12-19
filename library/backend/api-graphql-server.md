---
id: api-graphql-server
title: GraphQL servers
category: backend
tags: [graphql, yoga, apollo, dataloader, schema]
summary: Build a GraphQL server with GraphQL Yoga, DataLoader batching, depth and cost limits, and persisted queries for production.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GraphQL servers

**Use when:** many clients need different slices of a connected data graph and REST would mean dozens of bespoke endpoints.

## Quick start
```bash
npm i graphql graphql-yoga dataloader   # (ask first)
```
```ts
import { createSchema, createYoga } from 'graphql-yoga';
import { createServer } from 'node:http';
import DataLoader from 'dataloader';

const typeDefs = /* GraphQL */ `
  type User { id: ID!, name: String!, orders(first: Int = 10): [Order!]! }
  type Order { id: ID!, total: Int!, user: User! }
  type Query { me: User, order(id: ID!): Order }
`;

const resolvers = {
  Query: {
    me: (_: unknown, __: unknown, ctx: Ctx) => ctx.user,
    order: (_: unknown, { id }: { id: string }, ctx: Ctx) => ctx.db.order.findUnique({ where: { id } }),
  },
  Order: { user: (o: any, _: unknown, ctx: Ctx) => ctx.loaders.user.load(o.userId) },
};

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  context: ({ request }) => ({
    user: authFrom(request),
    db,
    loaders: { user: new DataLoader(async (ids: readonly string[]) => {
      const rows = await db.user.findMany({ where: { id: { in: [...ids] } } });
      return ids.map((id) => rows.find((r) => r.id === id) ?? null);
    }) },
  }),
});
createServer(yoga).listen(4000);
```

## Core moves
- Create DataLoaders per request in `context`; this turns N+1 queries into one `IN (...)` query.
- Cap query depth (7 to 10) and cost with `@escape.tech/graphql-armor`.
- Use persisted queries in production (`@graphql-yoga/plugin-persisted-operations`) so only known operations run.
- Authorize in resolvers or a directive, never only at the gateway: every field can be reached from many paths.
- Return typed errors in the union pattern (`union CreateOrderResult = Order | ValidationError`) for business errors.
- Use Relay cursor connections (`edges`, `pageInfo`) for any list that can grow.
- Disable introspection in production for private APIs.

## Pitfalls
- N+1 queries from naive nested resolvers. DataLoader fixes it.
- Unbounded lists (`orders: [Order!]!` without `first`) let one query pull the whole table.
- Caching is harder than REST: use response cache plugins keyed by user and operation, or cache at the DataLoader level.
- Mutations named like CRUD tables (`updateOrder`) instead of intents (`cancelOrder`) leak your schema.

## Done when
- [ ] No resolver issues more than one query per type per request (check SQL logs).
- [ ] Depth and cost limits reject a malicious nested query.
- [ ] All lists are paginated with a maximum page size.
- [ ] Schema is checked for breaking changes in CI (`graphql-inspector diff`).
