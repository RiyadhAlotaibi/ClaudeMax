---
id: app-deep-links
title: Deep links, Universal Links and App Links
category: apps
tags: [deep-links, universal-links, app-links, routing, attribution]
summary: Open the right app screen from web links, emails, SMS and push with iOS Universal Links, Android App Links and a web fallback.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Deep links, Universal Links and App Links

**Use when:** links like `https://shop.example.sa/product/123` should open the app if installed and the website otherwise.

## Quick start: iOS Universal Links
```json
// https://shop.example.sa/.well-known/apple-app-site-association  (no extension, Content-Type: application/json, no redirects)
{
  "applinks": {
    "details": [{
      "appIDs": ["ABCDE12345.sa.example.shop"],
      "components": [
        { "/": "/product/*" },
        { "/": "/orders/*" },
        { "/": "/admin/*", "exclude": true }
      ]
    }]
  },
  "webcredentials": { "apps": ["ABCDE12345.sa.example.shop"] }
}
```
Xcode, Signing and Capabilities, Associated Domains: `applinks:shop.example.sa` and `webcredentials:shop.example.sa`.

## Android App Links
```json
// https://shop.example.sa/.well-known/assetlinks.json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": { "namespace": "android_app", "package_name": "sa.example.shop",
    "sha256_cert_fingerprints": ["AB:CD:...:EF"] }
}]
```
```xml
<!-- AndroidManifest.xml -->
<intent-filter android:autoVerify="true">
  <action android:name="android.intent.action.VIEW" />
  <category android:name="android.intent.category.DEFAULT" />
  <category android:name="android.intent.category.BROWSABLE" />
  <data android:scheme="https" android:host="shop.example.sa" android:pathPrefix="/product" />
</intent-filter>
```
```bash
keytool -list -v -keystore release.keystore | grep SHA256          # fingerprint (also add the Play App Signing one)
adb shell pm get-app-links sa.example.shop                          # verification state
adb shell am start -a android.intent.action.VIEW -d "https://shop.example.sa/product/123"
xcrun simctl openurl booted "https://shop.example.sa/product/123"
```

## Expo Router config
```json
{ "expo": { "scheme": "riyadhshop",
  "ios": { "associatedDomains": ["applinks:shop.example.sa"] },
  "android": { "intentFilters": [{ "action": "VIEW", "autoVerify": true,
    "data": [{ "scheme": "https", "host": "shop.example.sa", "pathPrefix": "/product" }],
    "category": ["BROWSABLE", "DEFAULT"] }] } } }
```

## Core moves
- Prefer https links (Universal and App Links) over custom schemes (`riyadhshop://`), which any app can claim.
- Use the same paths on web and app so one link works everywhere; the website must render real content as fallback.
- Validate and sanitize every incoming link parameter; never let a link trigger payments or deletes without confirmation.
- Handle cold start and warm start: read the initial URL and subscribe to URL events.
- Deferred deep links (open the right screen after install) need Branch, AppsFlyer, Adjust or your own install referrer flow.
- Add the Google Play App Signing SHA-256 to assetlinks, not only your upload key.

## Pitfalls
- AASA served with a redirect, wrong content type or behind auth fails silently; Apple caches it through its CDN, so changes take time.
- Universal Links do not trigger when typed into Safari's address bar or from the same domain; test from Notes or Messages.
- Firebase Dynamic Links is shut down; migrate to App Links plus a link service.

## Done when
- [ ] Links open the app on iOS and Android when installed, website otherwise.
- [ ] `adb shell pm get-app-links` shows `verified`.
- [ ] Cold and warm start both route correctly.
- [ ] Unknown paths fall back to a safe screen.
