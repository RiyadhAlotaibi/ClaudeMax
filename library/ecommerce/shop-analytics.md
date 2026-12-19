---
id: shop-analytics
title: Store Analytics
category: ecommerce
tags: [analytics, ga4, pixels, snapchat, tiktok, roas, ltv]
summary: Track a store end to end with GA4 ecommerce events and ad pixels (Snapchat, TikTok, Meta), then read CR, AOV, CAC, ROAS and LTV.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Store Analytics

**Use when:** setting up tracking for a new store, or when ad platforms and store orders disagree.

## Quick start
GA4 purchase event (fire once, on the confirmed order page or server-side):
```javascript
gtag("event", "purchase", {
  transaction_id: "10041", currency: "SAR", value: 208.70, tax: 31.30, shipping: 25,
  coupon: "NOURA10",
  items: [{ item_id: "OUD-100", item_name: "Oud Royal 100 ml", item_category: "Perfume",
            item_variant: "100 ml", price: 240, quantity: 1 }]
});
```
Full event list to implement: `view_item_list`, `view_item`, `add_to_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase`, `refund`.

KPIs:
```text
Conversion rate  = orders / sessions
AOV              = revenue / orders
CAC              = marketing spend / new customers
ROAS             = attributed revenue / ad spend      (break-even ROAS = 1 / gross margin)
LTV (simple)     = AOV x orders per customer per year x gross margin x years retained
LTV:CAC          healthy at 3:1 or better
```

## Core moves
- Saudi ad mix: Snapchat and TikTok are major channels, plus Instagram, Google Search and Shopping, and influencers. Install Snap Pixel, TikTok Pixel, Meta Pixel and Google Ads tag with the same purchase value and order ID.
- Use server-side events (Snap Conversions API, TikTok Events API, Meta CAPI, GA4 Measurement Protocol) to recover conversions lost to iOS and ad blockers; deduplicate with the order ID as event ID.
- Salla and Zid: add pixel IDs in the marketing settings rather than injecting code.
- Send `value` net of VAT and shipping to ad platforms for a true ROAS, and say so in reports.
- UTM rules: `utm_source=snapchat&utm_medium=paid&utm_campaign=whitefriday26`; influencers get their own `utm_content` plus a coupon code.
- Reconcile weekly: GA4 purchases vs store orders should be within 5 to 10%.
- Consent: show a cookie and tracking notice and respect it; Saudi PDPL applies to personal data.

## Pitfalls
- Purchase event firing on every thank-you page reload. Guard with a `sent` flag tied to the order ID.
- Comparing platform-reported ROAS across channels; each claims the same sale. Use GA4 or a blended ROAS (total revenue / total spend).
- Tracking only the purchase. Without funnel events you cannot find drop-offs (see report-funnel-analysis).

## Done when
- [ ] All ecommerce events fire with SAR currency and item data.
- [ ] Pixels and server-side events deduplicated by order ID.
- [ ] GA4 and store orders reconcile within 10%.
- [ ] Weekly KPI sheet shows CR, AOV, CAC, ROAS and LTV:CAC.
