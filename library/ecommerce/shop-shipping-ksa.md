---
id: shop-shipping-ksa
title: Shipping in Saudi Arabia
category: ecommerce
tags: [shipping, smsa, aramex, spl, torod, national-address, logistics]
summary: Set up Saudi shipping with SMSA, Aramex, SPL and aggregators like Torod: zones, rates, national address, labels and delivery SLAs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Shipping in Saudi Arabia

**Use when:** choosing carriers, setting shipping prices or fixing failed deliveries for a Saudi store.

## Quick start
Carrier map:
| Option | Good for | Notes |
| --- | --- | --- |
| SMSA Express | Nationwide parcels, COD | Wide branch network, common default |
| Aramex | Domestic and GCC/international | Strong cross-border, COD |
| SPL (Saudi Post) | Remote areas, cost, national address based | Uses the National Address system |
| Aggregators: Torod, OTO, Salla/Zid shipping | One contract, many carriers | Compare rates per shipment, one dashboard |
| Same-day local couriers | Riyadh, Jeddah, Dammam | Premium for urgent and perfume/gift orders |

Shipping price table example (VAT-inclusive to customer):
```text
Riyadh, Jeddah, Dammam, Makkah, Madinah   SAR 25   2 to 3 working days
Other cities                              SAR 30   3 to 5 working days
Remote areas                              SAR 35   5 to 7 working days
Free shipping on orders over              SAR 299
```

## Core moves
- National Address: collect the short address (4 letters + 4 digits, for example RRRD2929) or building number, street, district, city and postal code. It cuts failed deliveries.
- Phone validation: Saudi mobile `^(?:\+966|00966|0)?5\d{8}$`, normalise to +9665XXXXXXXX (carriers send OTP and driver calls to it).
- Weigh and measure every product. Carriers bill by the greater of actual weight and volumetric weight (L x W x H in cm / 5000 is a common divisor; confirm with your carrier).
- Use an aggregator API to create shipments and labels automatically on order paid, and push tracking numbers back to the order.
- Send the tracking link by WhatsApp or SMS at dispatch; it reduces "where is my order" tickets.
- Track per carrier: delivery success rate, average days to deliver, return to origin (RTO) rate, damage rate. Move volume to the best performer each quarter.
- Packaging: perfume and fragile items in double box with fillers, seal with branded tape, include an invoice copy.

## Pitfalls
- One flat rate for the whole country loses money on remote areas. Use at least 2 zones.
- Missing weights in the catalogue cause wrong rates and surcharges.
- Promising "next day" nationwide. Promise per zone what carriers actually achieve at the 90th percentile.
- Dangerous goods: perfumes and aerosols have carrier and air-freight restrictions; confirm with the carrier first.

## Done when
- [ ] At least two carriers or one aggregator configured.
- [ ] Zones, prices and promised delivery days published on the shipping policy page.
- [ ] Phone and national address validated at checkout.
- [ ] Carrier KPIs reviewed monthly.
