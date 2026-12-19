---
id: shop-zid
title: Zid Store Setup and API
category: ecommerce
tags: [zid, store-setup, api, webhooks, saudi, partner]
summary: Launch and automate a Zid store: setup order, payments and shipping, plus Zid API calls and webhooks through a partner app.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Zid Store Setup and API

**Use when:** the merchant uses Zid (zid.sa), or is comparing Zid with Salla, and needs setup or integration help.

## Quick start
Dashboard setup order (web.zid.sa):
1. Store identity: Arabic and English name, logo, colours, contact channels.
2. Legal documents: CR or freelance document, e-commerce authentication certificate, VAT number if registered.
3. Payments: activate Zid Pay (Mada, cards, Apple Pay), add Tabby or Tamara, set COD rules and fees.
4. Shipping: Zid Ship or direct carriers, zones and rates by city, free shipping threshold.
5. Theme: choose from the theme store, set colours, fonts, homepage sections.
6. Products: categories, variants, weights, SEO fields, inventory locations.
7. Policies and pages, then a full test order and refund.

## Snippet
Zid API calls need two headers: the partner authorization token and the store manager token.
```bash
curl -s "https://api.zid.sa/v1/products/" \
  -H "Authorization: Bearer $ZID_AUTHORIZATION" \
  -H "X-Manager-Token: $ZID_MANAGER_TOKEN" \
  -H "Store-Id: $ZID_STORE_ID" -H "Role: Manager" \
  -H "Accept-Language: ar"
```
```javascript
// Node 18+, list recent orders
const r = await fetch("https://api.zid.sa/v1/managers/store/orders?page=1&per_page=50", {
  headers: { Authorization: `Bearer ${process.env.ZID_AUTHORIZATION}`,
             "X-Manager-Token": process.env.ZID_MANAGER_TOKEN, "Accept-Language": "ar" } });
const { orders } = await r.json();
```

## Core moves
- Create an app in the Zid Partner Dashboard to get OAuth credentials; the merchant installs it and you receive the tokens via the OAuth callback.
- Store tokens encrypted server-side; refresh before expiry with the refresh token.
- Subscribe to webhooks (order create, order status update, product update) instead of polling; respond 200 within a few seconds and process in a queue.
- Rate limits apply per store: batch reads with `per_page` and back off on HTTP 429.
- Salla vs Zid quick view: both offer local payments, shipping aggregation and Arabic-first themes; choose by theme fit, app ecosystem, fees on the current plan and support experience. Compare current plan prices on each site before deciding.
- Keep an export of products (CSV) before any migration between platforms.

## Pitfalls
- Using only the Authorization header. Store endpoints fail without `X-Manager-Token`, and product endpoints also expect `Store-Id` and `Role`.
- Doing heavy work inside the webhook request and timing out, which causes retries and duplicates. Make handlers idempotent by order ID.
- Assuming endpoint paths from Salla or Shopify. Check the Zid API reference for each resource.

## Done when
- [ ] Store passes a full test order with each payment method.
- [ ] API test call returns products with both headers.
- [ ] Webhook handler is idempotent and logs each event ID.
