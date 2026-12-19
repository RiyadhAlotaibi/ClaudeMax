---
id: shop-full-store-build
title: Build a Full Store like RiyadhShop
category: ecommerce
tags: [store, nextjs, postgres, prisma, cart, checkout, admin]
summary: Build a custom store in the RiyadhShop style: catalogue, variants, cart, checkout with payment webhooks, reviews and an admin panel.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Build a Full Store like RiyadhShop

**Use when:** a hosted platform (Salla, Zid, Shopify) is not enough and the user wants a custom store with the RiyadhShop house design.

## Quick start
Scaffold (ask first): `npx create-next-app@latest riyadhshop --ts --app --tailwind && cd riyadhshop && npm i prisma @prisma/client zod`
```prisma
model Product {
  id        String    @id @default(cuid())
  slug      String    @unique
  nameAr    String
  nameEn    String
  descAr    String
  descEn    String
  status    String    @default("draft")   // draft | active | archived
  variants  Variant[]
  reviews   Review[]
  createdAt DateTime  @default(now())
}
model Variant {
  id         String  @id @default(cuid())
  productId  String
  product    Product @relation(fields: [productId], references: [id])
  sku        String  @unique
  option     String                       // "Size: M / Color: Black"
  priceHalala Int                         // VAT-inclusive, integer halalas
  stock      Int     @default(0)
  reserved   Int     @default(0)
}
model Order {
  id          String   @id @default(cuid())
  number      Int      @unique @default(autoincrement())
  status      String   @default("pending")  // pending | paid | shipped | delivered | cancelled | refunded
  totalHalala Int
  vatHalala   Int
  paymentId   String?  @unique
  idempotency String   @unique
  items       Json
  address     Json
  createdAt   DateTime @default(now())
}
model Review {
  id        String  @id @default(cuid())
  productId String
  product   Product @relation(fields: [productId], references: [id])
  orderId   String                        // verified buyer only
  rating    Int
  body      String
  approved  Boolean @default(false)
}
```

## Core moves
- Pages: home, category, product, cart, checkout, order status, account, policies, plus `/admin` behind role-based auth.
- Money as integer halalas, VAT-inclusive for display; compute VAT as `Math.round(total * 15 / 115)`.
- Cart in a signed cookie or a `Cart` table for logged-in users; reprice every line on the server at checkout, never trust client prices.
- Stock: reserve on checkout start (`reserved += qty`) with a 15 minute expiry, decrement on payment webhook, release on timeout.
- Checkout creates the order as `pending` with an idempotency key, opens the payment form, and marks `paid` only from a verified webhook (see shop-payments-ksa).
- Reviews only from delivered orders, moderated in admin, rendered with AggregateRating schema.
- Admin: products and variants CRUD, image upload to object storage, orders list with status changes, CSV export, coupon management.
- RTL-first layout with `dir="rtl"`, logical CSS, house theme `shop`, Arabic and English slugs.

## Pitfalls
- Marking orders paid from the browser redirect. Redirects can be faked or lost; trust only server-to-server verification.
- Overselling during flash sales without reservations or a `stock >= qty` conditional update.
- Building everything at once. Ship catalogue, cart and checkout first; reviews and loyalty after first sales.

## Done when
- [ ] A test order goes from cart to paid via webhook in the payment sandbox.
- [ ] Stock cannot go negative under 50 concurrent checkouts.
- [ ] Admin can create a product with variants and images without code.
- [ ] Arabic RTL and English pages both pass a mobile check.
