---
id: api-payments-tap-hyperpay
title: Payments with Tap and HyperPay
category: backend
tags: [tap, hyperpay, oppwa, mada, saudi, gcc, payments]
summary: Integrate Tap Payments charges and HyperPay COPYandPAY widgets for mada and cards in Saudi and the GCC, with server-side result checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Payments with Tap and HyperPay

**Use when:** your acquirer or client uses Tap (GCC-wide, KNET, Benefit, mada) or HyperPay (common with Saudi banks and enterprise merchants).

## Quick start: Tap: create a charge and redirect
```ts
const tap = (path: string, init: RequestInit = {}) => fetch(`https://api.tap.company/v2${path}`, {
  ...init, headers: { Authorization: `Bearer ${process.env.TAP_SECRET_KEY}`, 'content-type': 'application/json' },
});
const charge = await (await tap('/charges', { method: 'POST', body: JSON.stringify({
  amount: 125.00, currency: 'SAR', threeDSecure: true,
  customer: { first_name: 'Riyadh', email: user.email, phone: { country_code: '966', number: '5XXXXXXXX' } },
  source: { id: 'src_all' },                         // hosted page with all enabled methods
  reference: { order: order.id },
  redirect: { url: 'https://shop.example.sa/pay/tap/return' },
  post: { url: 'https://shop.example.sa/webhooks/tap' },
}) })).json();
res.redirect(charge.transaction.url);

// on return and on webhook: refetch, never trust the query
const c = await (await tap(`/charges/${req.query.tap_id}`)).json();
if (c.status === 'CAPTURED' && c.amount === order.total && c.reference.order === order.id) await markPaid(order.id, c.id);
```

## HyperPay: COPYandPAY widget
```ts
const base = 'https://eu-test.oppwa.com'; // live: https://eu-prod.oppwa.com
const entityId = method === 'MADA' ? process.env.HP_ENTITY_MADA : process.env.HP_ENTITY_CARDS; // mada needs its own entity
const r = await fetch(`${base}/v1/checkouts`, {
  method: 'POST', headers: { Authorization: `Bearer ${process.env.HP_TOKEN}` },
  body: new URLSearchParams({ entityId, amount: '125.00', currency: 'SAR', paymentType: 'DB',
    merchantTransactionId: order.id, 'customer.email': user.email }),
});
const { id: checkoutId } = await r.json();
```
```html
<script src="https://eu-test.oppwa.com/v1/paymentWidgets.js?checkoutId={{checkoutId}}"></script>
<form action="https://shop.example.sa/pay/hp/result" class="paymentWidgets" data-brands="MADA VISA MASTER"></form>
```
```ts
// result page: query status with the resourcePath
const s = await (await fetch(`${base}${req.query.resourcePath}?entityId=${entityId}`,
  { headers: { Authorization: `Bearer ${process.env.HP_TOKEN}` } })).json();
const success = /^(000\.000\.|000\.100\.1|000\.[36])/.test(s.result.code);
```

## Core moves
- Tap amounts are decimal numbers in the currency (125.00); HyperPay amounts are strings with two decimals ("125.00").
- HyperPay requires a separate entity id for mada; show the mada brand first on Saudi checkouts.
- Treat the server-side status query as the only truth; match amount, currency and your order reference.
- HyperPay pending codes (`000.200`) mean wait; poll or rely on the notification URL.
- Keep the 3DS redirect on the same domain to avoid lost sessions (use `SameSite=Lax` cookies).

## Pitfalls
- Calling the HyperPay status endpoint more than twice per checkout can be throttled; cache the result.
- Using the wrong entity id for mada cards produces confusing declines.
- Mixing test and live hosts with live tokens.

## Done when
- [ ] Test transactions pass for mada and Visa on each gateway.
- [ ] Return pages show success only after a server-side status check.
- [ ] Notification or webhook handler is idempotent.
- [ ] Gateway credentials live in the secret manager, per environment.
