---
id: shop-marketplaces
title: Marketplace Selling (Amazon.sa, Noon)
category: ecommerce
tags: [marketplace, amazon, noon, fba, fbn, listings, saudi]
summary: Sell on Amazon.sa and Noon alongside your own store: account setup, listings, fulfilment by the marketplace, fees maths and price parity.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Marketplace Selling (Amazon.sa, Noon)

**Use when:** the store wants more reach, or the user asks whether to list products on Amazon.sa or Noon.

## Quick start
| | Amazon.sa | Noon |
| --- | --- | --- |
| Seller portal | Seller Central (sell.amazon.sa) | Noon Seller Lab |
| Fulfilment by marketplace | FBA (Fulfilment by Amazon) | FBN (Fulfilled by Noon) |
| Self fulfilment | FBM / Easy Ship | Direct ship (FBP) |
| Documents | CR or eligible ID, VAT if registered, IBAN, contact details | CR, VAT certificate if registered, IBAN |
| Brand protection | Amazon Brand Registry (needs a trademark) | Brand approval process |

Unit economics per marketplace order:
```python
def marketplace_profit(price, cost, referral=0.12, fulfil_fee=12.0, closing=0.0, vat=0.15, ads_share=0.08):
    net = price / (1 + vat)
    fees = price * referral + fulfil_fee + closing      # referral is usually charged on the VAT-inclusive price
    ads = net * ads_share
    profit = net - cost - fees - ads
    return round(profit, 2), round(profit / net * 100, 1)
print(marketplace_profit(240, 95))                     # SAR and margin %
```
Referral fees differ by category and change; take them from the current fee schedule in each portal.

## Core moves
- Start with 10 to 20 best sellers that have healthy margin after fees; not the full catalogue.
- Listings: Arabic and English titles, 5 bullet points, 6+ images on white (see shop-product-photos), correct category and attributes, barcode (GTIN) or exemption for own brand.
- Fulfilment by the marketplace (FBA, FBN) wins fast-delivery badges and the buy box more often; pay attention to storage fees and inbound labelling rules.
- Keep price parity or a small premium on marketplaces to cover fees; customers check both.
- Sync stock from one source of truth to avoid overselling; reserve a safety buffer of 2 to 5 units per SKU.
- Run marketplace ads (Sponsored Products) on exact-match Arabic and English keywords; target ACoS below your margin.
- Use marketplace buyers as a discovery channel: branded packaging and an insert with your store link, within each marketplace's policy on inserts.

## Pitfalls
- Listing products you have no rights to sell (brands, trademarks). Accounts get suspended.
- Ignoring account health: late shipments, cancellations and negative feedback thresholds can block selling.
- Forgetting VAT on fees: marketplace fees carry 15% VAT; recover it only if VAT registered.

## Done when
- [ ] Profit per SKU calculated with current fees before listing.
- [ ] Listings complete in Arabic and English with compliant images.
- [ ] Stock synced with a safety buffer.
- [ ] Account health metrics checked weekly.
