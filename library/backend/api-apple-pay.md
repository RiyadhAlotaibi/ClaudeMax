---
id: api-apple-pay
title: Apple Pay on the web and in apps
category: backend
tags: [apple-pay, payments, merchant-validation, mada, wallet]
summary: Add Apple Pay to websites and iOS apps with domain verification, merchant validation, mada support and a payment provider token.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Apple Pay on the web and in apps

**Use when:** you want one-tap checkout on Safari and iOS, which is a large share of Saudi online payments, through Moyasar, Tap, HyperPay, Checkout.com or Stripe.

## Quick start: Setup checklist
1. Apple Developer: create a Merchant ID (`merchant.sa.example.shop`).
2. Get the Payment Processing certificate CSR from your provider and upload it (provider decrypts tokens).
3. Register and verify your domain: serve `/.well-known/apple-developer-merchantid-domain-association` exactly as given, over HTTPS, no redirect.
4. For self-managed merchant validation, create a Merchant Identity certificate too.

## Web (ApplePaySession)
```js
if (window.ApplePaySession?.canMakePayments()) showApplePayButton();

function pay() {
  const session = new ApplePaySession(3, {
    countryCode: 'SA', currencyCode: 'SAR',
    supportedNetworks: ['mada', 'visa', 'masterCard'],
    merchantCapabilities: ['supports3DS', 'supportsDebit', 'supportsCredit'],
    total: { label: 'RiyadhShop', amount: '125.00' },
  });
  session.onvalidatemerchant = async (e) => {
    const r = await fetch('/applepay/validate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ url: e.validationURL }) });
    session.completeMerchantValidation(await r.json());
  };
  session.onpaymentauthorized = async (e) => {
    const r = await fetch('/applepay/charge', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: e.payment.token, orderId }) });
    session.completePayment(r.ok ? ApplePaySession.STATUS_SUCCESS : ApplePaySession.STATUS_FAILURE);
  };
  session.begin(); // must run inside the click handler
}
```
```ts
// server: merchant validation with the Merchant Identity cert (mTLS)
import https from 'node:https';
const agent = new https.Agent({ cert: fs.readFileSync('merchant_id.pem'), key: fs.readFileSync('merchant_id.key') });
app.post('/applepay/validate', async (req, res) => {
  const host = new URL(req.body.url).hostname;
  if (!host.endsWith('.apple.com')) return res.sendStatus(400);   // block SSRF
  const r = await axios.post(req.body.url, { merchantIdentifier: 'merchant.sa.example.shop',
    displayName: 'RiyadhShop', initiative: 'web', initiativeContext: 'shop.example.sa' }, { httpsAgent: agent });
  res.json(r.data);
});
// /applepay/charge forwards e.payment.token to your provider's "applepay" source and checks the result
```

## Core moves
- Use the official button (`<apple-pay-button buttonstyle="black" type="buy" locale="ar-SA">`) and Apple's guidelines.
- Include `mada` in `supportedNetworks` and list it first for Saudi customers.
- Providers like Moyasar and Tap can do merchant validation for you; then you skip the identity certificate.
- iOS apps: `PKPaymentRequest` with the same merchant id, networks `[.mada, .visa, .masterCard]`, and the Apple Pay capability in Xcode.
- Compute the total on the server; the client total is display only.

## Pitfalls
- Calling `session.begin()` after an `await` breaks the user-gesture requirement.
- Domain association file served with a redirect or wrong content type fails verification.
- Certificates expire after about 25 months; put renewal on the calendar.

## Done when
- [ ] Domain shows Verified in the Apple or provider dashboard.
- [ ] Test payment succeeds in Safari on macOS and iPhone with a sandbox tester account.
- [ ] mada cards in Wallet appear as eligible.
- [ ] Certificate expiry dates are tracked.
