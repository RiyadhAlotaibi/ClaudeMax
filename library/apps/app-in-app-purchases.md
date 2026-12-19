---
id: app-in-app-purchases
title: In-app purchases and subscriptions
category: apps
tags: [iap, storekit2, google-play-billing, revenuecat, subscriptions]
summary: Sell digital goods and subscriptions with StoreKit 2 and Google Play Billing, verify receipts on the server and handle renewals and refunds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# In-app purchases and subscriptions

**Use when:** you sell digital content, premium features or subscriptions inside an iOS or Android app. Physical goods (store orders) use normal payment gateways instead.

## Quick start: Fastest path: RevenueCat (wraps both stores)
```bash
npx expo install react-native-purchases   # (ask first)
```
```ts
import Purchases from 'react-native-purchases';
Purchases.configure({ apiKey: Platform.OS === 'ios' ? 'appl_xxx' : 'goog_xxx', appUserID: user.id });

const offerings = await Purchases.getOfferings();
const pkg = offerings.current?.availablePackages.find((p) => p.packageType === 'MONTHLY');
try {
  const { customerInfo } = await Purchases.purchasePackage(pkg!);
  if (customerInfo.entitlements.active['pro']) unlockPro();
} catch (e: any) { if (!e.userCancelled) showError(e.message); }

await Purchases.restorePurchases();   // required "Restore" button on iOS
```
Server side: RevenueCat webhooks (`INITIAL_PURCHASE`, `RENEWAL`, `CANCELLATION`, `EXPIRATION`, `BILLING_ISSUE`) update your `entitlements` table.

## Native StoreKit 2 (iOS)
```swift
let products = try await Product.products(for: ["sa.example.pro.monthly"])
let result = try await products[0].purchase(options: [.appAccountToken(userUUID)])
if case .success(let verification) = result, case .verified(let tx) = verification {
    await grantPro(tx.originalID)          // also send tx.jwsRepresentation to your server to verify
    await tx.finish()
}
for await update in Transaction.updates { if case .verified(let tx) = update { await refreshEntitlements(); await tx.finish() } }
```

## Google Play Billing
```kotlin
val params = BillingFlowParams.newBuilder().setProductDetailsParamsList(listOf(
    BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(details)
        .setOfferToken(details.subscriptionOfferDetails!![0].offerToken).build()))
    .setObfuscatedAccountId(userIdHash).build()
billingClient.launchBillingFlow(activity, params)
// onPurchasesUpdated: send purchase.purchaseToken to the server, server verifies with
// purchases.subscriptionsv2.get and then acknowledges within 3 days or Google refunds it
```

## Core moves
- The server is the source of truth: verify Apple JWS transactions (App Store Server API) and Google tokens (Play Developer API) before granting.
- Subscribe to App Store Server Notifications V2 and Google Real-time Developer Notifications (Pub/Sub) for renewals, refunds and grace periods.
- Model entitlements (`pro` until `expires_at`), not products; several products can grant the same entitlement.
- Link purchases to your user with `appAccountToken` (Apple) and `obfuscatedAccountId` (Google).
- Test with StoreKit configuration files in Xcode, Sandbox testers, and Play license testers on internal testing tracks.
- Show price from the store (`product.displayPrice`), never hard-code SAR prices; stores localize currency and tax.

## Pitfalls
- Not acknowledging Google purchases within 3 days triggers automatic refunds.
- Missing "Restore Purchases" or unclear subscription terms gets iOS apps rejected (Guideline 3.1.2).
- Selling digital goods through an external gateway inside the app violates store rules in most regions.

## Done when
- [ ] Purchase, restore, renewal, cancellation and refund are tested in sandbox on both platforms.
- [ ] Server verifies every transaction and processes store notifications.
- [ ] Entitlements survive reinstall and new devices after login.
- [ ] Paywall shows localized store prices and legal links.
