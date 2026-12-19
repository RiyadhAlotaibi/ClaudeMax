---
id: api-payments-stripe
title: Payments with Stripe
category: backend
tags: [stripe, payments, checkout, subscriptions, webhooks]
summary: Take one-off and subscription payments with Stripe Checkout or PaymentIntents, fulfil only from verified webhooks, and test with test cards.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Payments with Stripe

**Use when:** you sell globally or run SaaS subscriptions from a country Stripe supports (for example the UAE). For merchants registered in Saudi Arabia, see `api-payments-moyasar` and `api-payments-tap-hyperpay`.

## Quick start: Checkout Session (fastest path)
```bash
npm i stripe   # (ask first)
```
```ts
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

app.post('/checkout', auth, async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',            // or 'subscription' with a recurring price
    line_items: [{ price: 'price_123', quantity: 1 }],
    customer_email: req.user.email,
    client_reference_id: req.user.id,
    metadata: { orderId: req.body.orderId },
    success_url: 'https://app.example.com/thanks?session_id={CHECKOUT_SESSION_ID}',
    cancel_url: 'https://app.example.com/cart',
  }, { idempotencyKey: `checkout:${req.body.orderId}` });
  res.json({ url: session.url });
});
```

## Webhook: the only place you fulfil
```ts
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature']!, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch { return res.sendStatus(400); }
  if (!(await db.stripeEvent.insertIfAbsent(event.id))) return res.sendStatus(200); // dedupe
  switch (event.type) {
    case 'checkout.session.completed': await fulfil((event.data.object as Stripe.Checkout.Session).metadata!.orderId); break;
    case 'invoice.paid': await extendSubscription(event.data.object as Stripe.Invoice); break;
    case 'customer.subscription.deleted': await cancelAccess(event.data.object as Stripe.Subscription); break;
  }
  res.sendStatus(200);
});
```
```bash
stripe listen --forward-to localhost:3000/webhooks/stripe   # local webhook testing
stripe trigger checkout.session.completed
```

## Core moves
- Amounts are integers in the smallest unit (`2500` = 25.00); zero-decimal currencies differ, check the docs.
- Never trust the success redirect; fulfil from `checkout.session.completed` or `payment_intent.succeeded`.
- Pass `idempotencyKey` on every create call.
- Subscriptions: let Stripe Billing own state, mirror `status`, `current_period_end` from webhooks; give users the Customer Portal.
- Test cards: `4242 4242 4242 4242` success, `4000 0025 0000 3155` requires 3DS, `4000 0000 0000 9995` declined.
- Restricted API keys with minimum permissions for each service.

## Pitfalls
- Using the parsed JSON body for signature checks fails; use the raw body.
- Assuming webhook order; `invoice.paid` may arrive before `customer.subscription.created`.
- Leaving test keys in production or live keys in local `.env`.

## Done when
- [ ] Orders are fulfilled only from verified webhooks, once.
- [ ] 3DS card flow works end to end.
- [ ] Subscription cancel and renew update access correctly.
- [ ] Live and test keys are separated per environment.
