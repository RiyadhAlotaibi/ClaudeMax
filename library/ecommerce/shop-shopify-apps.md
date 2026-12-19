---
id: shop-shopify-apps
title: Shopify Apps
category: ecommerce
tags: [shopify, app, graphql, admin-api, webhooks, remix]
summary: Build Shopify apps with Shopify CLI: Admin GraphQL API, scoped access, verified webhooks, mandatory privacy webhooks and app extensions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Shopify Apps

**Use when:** a store needs custom logic Shopify does not provide (sync with an ERP, custom discounts, Arabic invoice generation) packaged as an app.

## Quick start
```bash
shopify app init                 # (ask first) choose the React Router or Remix template
cd my-app && shopify app dev     # tunnels, installs on a dev store, hot reloads
shopify app generate extension   # theme app extension, checkout UI, discount function
shopify app deploy               # release a new app version (ask first)
```
Query products with the Admin GraphQL API inside a route loader:
```javascript
export async function loader({ request }) {
  const { admin } = await authenticate.admin(request);
  const res = await admin.graphql(`#graphql
    query { products(first: 20, query: "status:active") {
      nodes { id title handle totalInventory
        variants(first: 5) { nodes { sku price inventoryQuantity } } } } }`);
  const { data } = await res.json();
  return data.products.nodes;
}
```
Verify a webhook manually (outside the template helpers):
```javascript
import crypto from "node:crypto";
function verifyShopify(rawBody, hmacHeader, secret) {
  const digest = crypto.createHmac("sha256", secret).update(rawBody, "utf8").digest("base64");
  const a = Buffer.from(digest), b = Buffer.from(hmacHeader || "");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
```

## Core moves
- Request the fewest access scopes in `shopify.app.toml` (`scopes = "read_products,write_orders"`).
- Pin an API version in config (quarterly releases, for example `2025-10`) and upgrade before it leaves support (about 12 months).
- Use GraphQL bulk operations for exports over a few thousand records instead of paging.
- Respect cost-based rate limits: read `extensions.cost.throttleStatus` and back off.
- Mandatory compliance webhooks for public apps: `customers/data_request`, `customers/redact`, `shop/redact`.
- Webhooks: respond 200 fast, verify `X-Shopify-Hmac-Sha256` on the raw body, deduplicate by `X-Shopify-Webhook-Id`.
- Prefer extensions (theme app extensions, Shopify Functions, checkout UI) over editing theme code.

## Pitfalls
- Parsing JSON before HMAC verification changes the bytes; verify the raw body.
- Storing access tokens in the browser. Keep them server-side in the session storage.
- Using REST Admin API for new work. GraphQL is the primary API now.

## Done when
- [ ] App installs on a dev store with minimal scopes.
- [ ] Webhooks verified and idempotent.
- [ ] Compliance webhooks implemented.
- [ ] API version pinned and documented.
