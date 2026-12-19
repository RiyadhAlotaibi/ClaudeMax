---
id: shop-payments-ksa
title: Payment Gateways in KSA
category: ecommerce
tags: [payments, mada, apple-pay, stc-pay, tabby, tamara, moyasar, bnpl]
summary: Accept Mada, Apple Pay, STC Pay, cards and Tabby/Tamara BNPL in a Saudi store, with server-side verification and safe webhooks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Payment Gateways in KSA

**Use when:** choosing a payment provider for a custom store, or integrating payments with code.

## Quick start
Providers that support Mada, Visa, Mastercard and Apple Pay in KSA include Moyasar, HyperPay, Tap, PayTabs and Checkout.com; Salla and Zid have their own built-in payments. BNPL: Tabby and Tamara (pay in 4, also longer plans).

Moyasar payment form (hosted fields, card data never touches your server):
```html
<link rel="stylesheet" href="https://cdn.moyasar.com/mpf/1.15.0/moyasar.css">
<script src="https://cdn.moyasar.com/mpf/1.15.0/moyasar.js"></script>
<!-- pin the current version from the Moyasar docs -->
<div class="mysr-form"></div>
<script>
Moyasar.init({
  element: ".mysr-form",
  amount: 24000,                       // halalas: SAR 240.00
  currency: "SAR",
  description: "Order #10041",
  publishable_api_key: "pk_test_xxx",  // test key, live key only in production config
  callback_url: "https://example-shop.sa/checkout/return",
  methods: ["creditcard", "applepay", "stcpay"],
  apple_pay: { country: "SA", label: "RiyadhShop", validate_merchant_url: "https://api.moyasar.com/v1/applepay/initiate" },
  metadata: { order_id: "10041" }
});
</script>
```
Verify on the server before marking paid (Node 18+):
```javascript
const r = await fetch(`https://api.moyasar.com/v1/payments/${paymentId}`, {
  headers: { Authorization: "Basic " + Buffer.from(process.env.MOYASAR_SECRET + ":").toString("base64") } });
const p = await r.json();
const ok = p.status === "paid" && p.amount === order.totalHalala && p.currency === "SAR"
        && p.metadata?.order_id === String(order.number);
```

## Core moves
- Show Mada first for Saudi debit cards; Mada is the most used card scheme locally. Apple Pay is a must on mobile.
- Amounts in halalas (SAR x 100) for most APIs.
- Mark an order paid only after server verification or a signed webhook, never from the redirect URL alone.
- Webhooks: verify the signature or shared secret, check amount and currency, store the payment ID with a unique constraint to stay idempotent.
- Apple Pay on the web needs domain verification: host the provider's file at `/.well-known/apple-developer-merchantid-domain-association`.
- BNPL: show the instalment on product and cart pages ("4 x SAR 60"), pass full order items to Tabby or Tamara, and handle their authorise then capture flow per their docs.
- Compare providers on: fees per method (Mada usually cheaper than credit cards), settlement time, refunds API, tokenisation, and onboarding documents (CR or freelance document, IBAN, ID).
- Use only hosted fields or redirects so the store stays in PCI DSS SAQ A scope.

## Pitfalls
- Live keys committed to Git or shipped in frontend code. Only the publishable key belongs in the browser.
- Trusting the amount from the client. Recompute from the server-side order.
- Not handling `failed` and `initiated` states, leaving stock reserved forever.

## Done when
- [ ] Mada, Apple Pay and one BNPL option work in sandbox and with a real low-value order.
- [ ] Orders are marked paid only by verified server calls or webhooks.
- [ ] Refund flow tested end to end.
- [ ] Secret keys stored in environment variables only.
