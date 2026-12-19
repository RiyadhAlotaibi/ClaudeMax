---
id: shop-security
title: Store Security
category: ecommerce
tags: [security, hardening, 2fa, webhooks, pci, fraud, defensive]
summary: Harden an online store: admin 2FA and roles, rate limits and bot checks, signed webhooks, security headers, PCI scope and fraud controls.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Store Security

**Use when:** before launch, after an incident, or as a quarterly check on a store the user owns.

## Quick start
Rate limit login, OTP and coupon endpoints (Express, ask first to install `express-rate-limit`):
```javascript
import rateLimit from "express-rate-limit";
const strict = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: "draft-7", legacyHeaders: false });
app.use(["/login", "/otp/verify", "/cart/coupon"], strict);
```
Verify any HMAC-signed webhook on the raw body:
```javascript
import crypto from "node:crypto";
app.post("/webhooks/payments", express.raw({ type: "application/json" }), (req, res) => {
  const sig = req.get("X-Signature") || "";
  const mac = crypto.createHmac("sha256", process.env.WEBHOOK_SECRET).update(req.body).digest("hex");
  const ok = sig.length === mac.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(mac));
  if (!ok) return res.sendStatus(401);
  queue.add(JSON.parse(req.body));            // process async, idempotent by event id
  res.sendStatus(200);
});
```
Header names differ per provider (Salla, Shopify, Moyasar, Tabby); read each provider's docs.

## Core moves
- Admin: 2FA for every staff account, one account per person, least-privilege roles, remove ex-staff the same day, review the staff list monthly.
- Never store card numbers. Use hosted payment fields or redirects to stay in PCI DSS SAQ A.
- Security headers: `Strict-Transport-Security: max-age=31536000; includeSubDomains`, a Content-Security-Policy allowing only your payment and analytics domains, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `frame-ancestors 'self'`.
- Bots: Cloudflare Turnstile or similar on login, signup and checkout; WAF rules for credential stuffing; rate limits as above.
- Input: server-side validation with a schema (zod), parameterised queries, escape output, sanitize rich text in product descriptions and reviews.
- Secrets in environment variables or a secret manager, rotated when staff leave; scan the repo with `gitleaks detect` (ask first to install).
- Fraud signals: mismatched billing and shipping cities, many cards on one account, high-value first orders, many failed payments; hold for review rather than auto-ship.
- Backups daily with a tested restore; dependency updates weekly (`npm audit`, Dependabot).

## Pitfalls
- Hosted platforms (Salla, Zid, Shopify) secure the core, but staff accounts, installed apps and API tokens are your responsibility. Audit installed apps and their permissions.
- Discount and price endpoints trusting client input (see shop-coupons).
- Admin panel on a guessable URL without IP or 2FA protection.

## Done when
- [ ] 2FA on all admin accounts and roles reviewed.
- [ ] Webhooks verified and idempotent.
- [ ] Security headers score A on a header scan of your own domain.
- [ ] Backups restored successfully in a test.
