---
id: sec-pci-dss-stores
title: PCI DSS for Online Stores
category: security
tags: [pci-dss, payments, ecommerce, skimming]
summary: Keep an online store in the smallest PCI DSS 4.0 scope with hosted payment fields, script integrity controls and the right SAQ.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PCI DSS for Online Stores

**Use when:** Running a store that takes card payments through Salla, Shopify, Stripe, Moyasar, HyperPay, Tap or a custom checkout.

## Quick start
```text
Scope decision
- Full redirect or hosted payment page (gateway domain)   -> usually SAQ A
- Gateway iframe/hosted fields inside your page            -> SAQ A, plus 6.4.3 and 11.6.1 script controls
- Your server receives card numbers (direct post or API)   -> SAQ A-EP or SAQ D (avoid)
Never store: full track data, CVV/CVC, PIN. Store tokens from the gateway instead of card numbers.
```
```http
Content-Security-Policy: script-src 'self' https://js.stripe.com; frame-src https://js.stripe.com; report-to csp
```

## Core moves
- Use the gateway's hosted checkout or iframe fields so card data never touches your servers.
- PCI DSS 4.0 req 6.4.3: inventory every script on payment pages, justify each, and ensure integrity (CSP, SRI `integrity="sha384-..."`).
- Req 11.6.1: detect unauthorized changes to payment page scripts and headers at least weekly (CSP reports, change monitoring).
- MFA for all admin access to the store and the gateway dashboard (req 8.4).
- Store only gateway tokens and last 4 digits; tokens let you refund and do repeat charges.
- Platforms like Salla and Shopify are PCI-certified for checkout, but your account security, apps and custom scripts are still your job.
- Complete the SAQ annually and run ASV external scans quarterly if your SAQ requires them.

## Pitfalls
- Marketing tags (analytics, chat, heatmaps) on the checkout page are the main Magecart skimming path; remove them from payment pages.
- Logging full request bodies that contain card data during debugging.
- Custom 'card on file' tables in your own DB pull you into SAQ D.
- Shared admin accounts on the store platform with no MFA.

## Done when
- [ ] Card data never reaches your servers (verified by request inspection).
- [ ] Payment page scripts are inventoried and locked by CSP and SRI.
- [ ] All admin and gateway logins use MFA.
- [ ] The correct SAQ is completed and filed.
