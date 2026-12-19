---
id: lang-graphql
title: GraphQL SDL
category: languages
tags: [graphql, sdl, schema, api, codegen, pagination]
summary: Design GraphQL schemas in SDL with clear types, nullability, cursor pagination, safe evolution, codegen and query cost limits.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GraphQL SDL

**Use when:** designing or changing a GraphQL API schema, generating typed clients, or reviewing a schema for breaking changes and abuse risks.

## Quick start
```bash
npm i -D graphql @graphql-codegen/cli @graphql-inspector/cli    # (ask first)
npx graphql-inspector validate "src/**/*.graphql" schema.graphql
npx graphql-inspector diff old-schema.graphql schema.graphql     # flags breaking changes
npx graphql-codegen --config codegen.ts                          # typed resolvers and clients
```

## Snippet
```graphql
"""A product in the store."""
type Product implements Node {
  id: ID!
  name: String!
  price: Money!
  images(first: Int = 4): [Image!]!
  category: Category
  legacySku: String @deprecated(reason: "Use `sku` instead.")
  sku: String!
}

interface Node { id: ID! }

type Money { amount: Int!  currency: CurrencyCode! }   # amount in halalas
enum CurrencyCode { SAR USD }

type ProductEdge { cursor: String!  node: Product! }
type PageInfo { hasNextPage: Boolean!  endCursor: String }
type ProductConnection { edges: [ProductEdge!]!  pageInfo: PageInfo! }

input ProductFilter { categoryId: ID  minPrice: Int  search: String }

union AddToCartResult = Cart | OutOfStock | InvalidQuantity

type Query {
  node(id: ID!): Node
  products(first: Int! = 20, after: String, filter: ProductFilter): ProductConnection!
}

type Mutation {
  addToCart(productId: ID!, qty: Int!): AddToCartResult!
}
```

## Core moves
- Non-null (`!`) only when the server can always return it; nullable fields let partial results survive errors.
- Lists as `[Item!]!` (never null, no null items) unless you truly need nullability.
- Cursor pagination (connections with `edges`, `node`, `pageInfo`) for any list that can grow.
- One `input` type per mutation and union or typed error results for expected failures.
- Evolve without versions: add fields, deprecate with `@deprecated(reason:)`, remove only after usage hits zero.
- Use DataLoader (batch plus per-request cache) in resolvers to avoid N+1 queries.
- Generate types for resolvers and clients with graphql-codegen so the schema is the single source of truth.

## Pitfalls
- Unlimited depth and list sizes let one query overload the server; enforce depth limits, max `first`, and query cost analysis.
- Authorisation belongs in resolvers or the business layer for every field, not only at the gateway.
- Exposing database IDs and internal errors in messages leaks details; mask errors in production.
- Nullability changes break in opposite directions: making an output field nullable breaks clients, making an input argument required breaks callers; let `graphql-inspector diff` decide.
- Persisted queries or an allowlist stop arbitrary expensive queries from public clients.

## Done when
- [ ] Schema validates and `graphql-inspector diff` shows no unintended breaking changes.
- [ ] Every list field is paginated or bounded.
- [ ] Depth and cost limits configured and tested with a hostile query.
- [ ] Generated types compile in server and client.
