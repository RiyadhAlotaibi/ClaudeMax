---
id: api-payments-moyasar
title: Payments with Moyasar
category: backend
tags: [moyasar, mada, stc-pay, apple-pay, saudi, payments]
summary: Accept mada, Visa, Mastercard, Apple Pay and STC Pay in Saudi Arabia with the Moyasar form, server-side verification and refunds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Payments with Moyasar

**Use when:** a Saudi-registered business needs local card schemes (mada), Apple Pay and STC Pay with SAR settlement.

## Quick start: Payment form (frontend)
```html
<link rel="stylesheet" href="https://cdn.moyasar.com/mpf/1.15.0/moyasar.css" />
<script src="https://cdn.moyasar.com/mpf/1.15.0/moyasar.js"></script>
<div class="mysr-form"></div>
<script>
  Moyasar.init({
    element: '.mysr-form',
    amount: 12500,                       // halalas: 125.00 SAR
    currency: 'SAR',
    description: 'Order ord_9f2',
    publishable_api_key: 'pk_test_xxx',  // publishable only, never the secret
    callback_url: 'https://shop.example.sa/pay/callback',
    methods: ['creditcard', 'applepay', 'stcpay'],
    apple_pay: { country: 'SA', label: 'RiyadhShop', validate_merchant_url: 'https://api.moyasar.com/v1/applepay/initiate' },
    metadata: { order_id: 'ord_9f2' },
    language: 'ar',
  });
</script>
```

## Verify on the server (callback and webhook)
```ts
const auth = 'Basic ' + Buffer.from(process.env.MOYASAR_SECRET_KEY + ':').toString('base64');

app.get('/pay/callback', async (req, res) => {
  const r = await fetch(`https://api.moyasar.com/v1/payments/${req.query.id}`, { headers: { Authorization: auth } });
  const p = await r.json();
  const order = await db.order.findUnique({ where: { id: p.metadata?.order_id } });
  const ok = p.status === 'paid' && p.amount === order.totalHalalas && p.currency === 'SAR';
  if (ok) await markPaid(order.id, p.id);          // idempotent: unique on payment id
  res.redirect(ok ? `/orders/${order.id}?paid=1` : `/checkout?error=${encodeURIComponent(p.source?.message ?? 'failed')}`);
});

// webhook: compare the secret_token you set in the dashboard, then refetch the payment as above
app.post('/webhooks/moyasar', express.json(), async (req, res) => {
  if (req.body.secret_token !== process.env.MOYASAR_WEBHOOK_TOKEN) return res.sendStatus(401);
  await queue.add('moyasar-sync', { paymentId: req.body.data.id });
  res.sendStatus(200);
});

// refund (full or partial, in halalas)
await fetch(`https://api.moyasar.com/v1/payments/${paymentId}/refund`, {
  method: 'POST', headers: { Authorization: auth, 'content-type': 'application/json' }, body: JSON.stringify({ amount: 5000 }),
});
```

## Core moves
- Amounts are integers in halalas (1 SAR = 100 halalas).
- Always refetch the payment server-side and compare `status`, `amount`, `currency` and your order id before fulfilling.
- Use both the callback (fast UX) and the webhook (covers closed tabs) with the same idempotent `markPaid`.
- Apple Pay on web requires domain verification in the Moyasar dashboard (upload the association file Moyasar gives you).
- Statuses to handle: `initiated`, `paid`, `failed`, `authorized` (capture later), `refunded`, `voided`.
- Test cards from the Moyasar docs for success, 3DS and failure; switch to `pk_live` and `sk_live` only in production.

## Pitfalls
- Trusting `status=paid` in the callback query string; it can be forged.
- Putting the secret key in frontend code. Only the publishable key goes to the browser.
- Floats for money (`125.5 * 100` can be `12549.999`). Store integers.

## Done when
- [ ] mada, Visa, Apple Pay and STC Pay succeed in test mode.
- [ ] Forged callback URLs do not mark orders paid.
- [ ] Webhook and callback together never double-fulfil.
- [ ] Refunds work from the admin panel and are logged.
