---
id: shop-abandoned-cart
title: Abandoned Cart Recovery
category: ecommerce
tags: [abandoned-cart, whatsapp, email, sms, recovery, automation]
summary: Recover abandoned carts with a timed WhatsApp, SMS and email sequence, consent rules, and measured recovery rate.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Abandoned Cart Recovery

**Use when:** many shoppers reach checkout and leave (typical cart abandonment is around 70%), and the store has their phone or email.

## Quick start
Find carts to remind (custom store, run every 15 minutes):
```sql
SELECT c.id, c.customer_phone, c.customer_email, c.total_halala, c.updated_at
FROM carts c
LEFT JOIN orders o ON o.cart_id = c.id
WHERE o.id IS NULL
  AND c.contact_consent = true
  AND c.total_halala >= 5000                                -- at least SAR 50
  AND c.updated_at < now() - interval '60 minutes'
  AND c.updated_at > now() - interval '7 days'
  AND c.reminders_sent < 3;
```
Sequence:
```text
+1 hour   WhatsApp: reminder with product image and a one-tap link back to the cart. No discount.
+24 hours Email or SMS: social proof (reviews), answer objections (delivery time, returns, Tabby/Tamara).
+72 hours WhatsApp: unique 10% code, single use, expires in 48 hours (only for carts over SAR 150).
```
WhatsApp message template (submitted for approval in WhatsApp Business):
```text
هلا {{1}}، سلتك محفوظة لك.
منتجك {{2}} ما زال متوفر. أكمل طلبك من هنا: {{3}}
للإلغاء من التذكيرات أرسل: إيقاف
```

## Core moves
- Salla and Zid have built-in abandoned cart reminders; turn them on first and tune timing before building custom flows.
- WhatsApp has the highest open rates in KSA; use the WhatsApp Business Platform with approved templates, not personal numbers.
- Get consent at checkout ("أوافق على استلام تذكيرات الطلب") and offer opt-out in every message.
- Restore link must rebuild the exact cart and land on checkout, prefilled.
- Do not discount in the first message; most recovery happens without one.
- Stop the sequence immediately when an order is placed or the customer opts out.
- Measure: recovered orders / reminded carts (5 to 15% is a common range), revenue recovered, discount cost, opt-out rate.

## Pitfalls
- Messaging people who never gave contact consent. It breaks platform rules and Saudi personal data protection law (PDPL).
- Sending at night. Keep sends between 10:00 and 22:00 Riyadh time.
- Training customers to abandon carts for a code. Limit codes to one per customer per 60 days.

## Done when
- [ ] Consent captured and stored with the cart.
- [ ] Three-step sequence running with stop conditions.
- [ ] Recovery rate and discount cost reported monthly.
