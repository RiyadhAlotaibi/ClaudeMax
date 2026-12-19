---
id: app-huawei-appgallery
title: Huawei AppGallery and HMS
category: apps
tags: [huawei, appgallery, hms, push-kit, android]
summary: Publish Android apps to Huawei AppGallery for devices without Google services, with HMS Push Kit, Map Kit and a GMS or HMS build flavor.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Huawei AppGallery and HMS

**Use when:** your audience includes Huawei phones sold without Google Play services (common in Saudi Arabia and the Gulf), so FCM, Google Maps and Play Billing do not work there.

## Quick start: Setup
1. Register at developer.huawei.com (identity verification takes a few days).
2. AppGallery Connect, create the app with the same package name, add the SHA-256 of your signing key.
3. Download `agconnect-services.json` into `app/`.

## Gradle with product flavors
```kotlin
// settings.gradle.kts
dependencyResolutionManagement { repositories { google(); mavenCentral(); maven("https://developer.huawei.com/repo/") } }
pluginManagement { repositories { gradlePluginPortal(); google(); maven("https://developer.huawei.com/repo/") } }

// app/build.gradle.kts
android {
    flavorDimensions += "services"
    productFlavors {
        create("gms") { dimension = "services" }
        create("hms") { dimension = "services"; applicationIdSuffix = "" }
    }
}
dependencies {
    "gmsImplementation"("com.google.firebase:firebase-messaging:24.1.0")
    "hmsImplementation"("com.huawei.hms:push:6.12.0.300")
}
```
```kotlin
// src/hms/java/.../PushService.kt
class HmsPush : HmsMessageService() {
    override fun onNewToken(token: String) { Api.registerDevice(token, provider = "hms") }
    override fun onMessageReceived(msg: RemoteMessage) { Notifier.show(msg.dataOfMap) }
}
```
```bash
./gradlew bundleHmsRelease     # or assembleHmsRelease for an APK
./gradlew bundleGmsRelease     # Google Play build
```

## Server push via HMS Push Kit
```bash
# 1. OAuth token
curl -s -X POST https://oauth-login.cloud.huawei.com/oauth2/v3/token \
  -d grant_type=client_credentials -d client_id=$HMS_APP_ID -d client_secret=$HMS_APP_SECRET
# 2. send
curl -s -X POST https://push-api.cloud.huawei.com/v1/$HMS_APP_ID/messages:send \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"message":{"token":["DEVICE_TOKEN"],"android":{"notification":{"title":"طلبك في الطريق","body":"الطلب ord_9f2","click_action":{"type":3}}}}}'
```

## Core moves
- Detect services at runtime: `HuaweiApiAvailability.getInstance().isHuaweiMobileServicesAvailable(ctx) == ConnectionResult.SUCCESS` versus `GoogleApiAvailability`.
- Store the push provider with each device token so the backend routes to FCM or HMS.
- Replace Google-only kits: Push Kit (FCM), Map Kit or a web map (Google Maps), Account Kit (Google Sign-In), IAP Kit (Play Billing), Location Kit.
- Cross-platform frameworks: `@hmscore/react-native-hms-push`, `huawei_push` for Flutter.
- Submit in AppGallery Connect with Arabic listing, privacy policy URL and screenshots; review usually takes 1 to 3 working days.

## Pitfalls
- Sending a GMS build to AppGallery: it installs but push, maps and login silently fail on Huawei devices.
- Forgetting the Huawei Maven repo in both plugin and dependency repositories breaks the build.
- SHA-256 in AppGallery Connect not matching the signing key makes HMS APIs return error 6003.

## Done when
- [ ] HMS build tested on a Huawei device without Google services.
- [ ] Push, maps and login work through HMS kits.
- [ ] Backend routes notifications by provider.
- [ ] App is published on AppGallery with Arabic metadata.
