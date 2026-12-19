---
id: shop-salla-setup
title: Salla Store Setup and Theme Settings
category: ecommerce
tags: [salla, store-setup, theme, payments, shipping, saudi]
summary: Set up a Salla store end to end: store identity, domain, payments, shipping, VAT, theme settings, and API access for automation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Salla Store Setup and Theme Settings

**Use when:** launching or tidying a store on Salla (salla.sa) without custom theme code.

## Quick start
Order of setup in the merchant dashboard (s.salla.sa):
1. Store settings: name in Arabic and English, logo (square, transparent PNG, at least 512 x 512), favicon, store description, contact WhatsApp and email.
2. Legal: add CR number or freelance document, and the e-commerce authentication certificate from the Saudi Business Center (see shop-maroof-sbc). Show them in the footer.
3. Domain: connect a custom domain via DNS records shown in Salla, keep the `salla.sa` subdomain as a fallback.
4. Payments: activate Salla Payments (Mada, Visa, Mastercard, Apple Pay, STC Pay) with CR or freelance document and an IBAN in the same name; enable Tabby and Tamara from the app store if wanted; set COD rules.
5. Shipping: activate carriers (Salla shipping policies, SMSA, Aramex, SPL and others), set zones and prices per city, free shipping threshold.
6. Taxes: enable VAT 15% with the VAT number if registered, choose "prices include tax".
7. Policies pages: return and exchange, privacy, shipping, terms.
8. Theme: Appearance, pick a theme (default Raed), edit components, colours, fonts.
9. Marketing: Google and Snapchat pixels, abandoned cart reminders, coupons.
10. Test: place a real low-value order with every payment method, then refund it.

## Core moves
- Theme settings to set first: primary colour (for RiyadhShop style use bronze #B07A45 on white), Arabic font (IBM Plex Sans Arabic or similar from the theme list), header layout, homepage components order: hero, categories, best sellers, reviews, trust bar.
- Product data: Arabic name under 60 characters, SKU, weight in kg (needed for shipping rates), quantity, cost price for margin reports, SEO title and description.
- Images square 1:1, at least 1200 x 1200, same background for all products.
- Use product options (size, colour) instead of duplicate products.
- Automation via the Salla Merchant API with an app token:
```bash
curl -s -H "Authorization: Bearer $SALLA_TOKEN" "https://api.salla.dev/admin/v2/products?per_page=50"
curl -s -H "Authorization: Bearer $SALLA_TOKEN" "https://api.salla.dev/admin/v2/orders?status=payment_pending"
```
- Turn on two-factor login for every staff account and give staff only the roles they need.

## Pitfalls
- Payment activation stalls when the IBAN name does not match the CR or freelance document name.
- Missing product weights make carriers charge the minimum or reject the shipment.
- Too many homepage components slow mobile load. Keep 6 to 8.
- Changing the theme without previewing on mobile. Over 80% of Saudi shoppers buy on phones.

## Done when
- [ ] Legal numbers visible in the footer.
- [ ] Every payment method tested with a real order and refund.
- [ ] Shipping prices correct for Riyadh, Jeddah, Dammam and a remote city.
- [ ] Theme colours and fonts match the brand on mobile and desktop.
