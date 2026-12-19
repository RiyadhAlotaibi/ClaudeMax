---
id: sec-mobile-app-masvs
title: Mobile App Security (OWASP MASVS)
category: security
tags: [mobile, masvs, android, ios]
summary: Apply OWASP MASVS to Android and iOS apps: secure storage, network security config, auth, code hardening and MASTG testing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Mobile App Security (OWASP MASVS)

**Use when:** Building or reviewing an Android, iOS, Flutter or React Native app, especially with login, payments or personal data.

## Quick start
```xml
<!-- Android res/xml/network_security_config.xml : HTTPS only -->
<network-security-config>
  <base-config cleartextTrafficPermitted="false">
    <trust-anchors><certificates src="system" /></trust-anchors>
  </base-config>
</network-security-config>
<!-- AndroidManifest: android:networkSecurityConfig="@xml/network_security_config" android:allowBackup="false" -->
```
```ts
// React Native: tokens in Keychain/Keystore, never AsyncStorage
import * as SecureStore from 'expo-secure-store';
await SecureStore.setItemAsync('refresh_token', token, { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY });
```

## Core moves
- MASVS groups: STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY; use MASTG test cases to verify each.
- Storage: secrets in Android Keystore / iOS Keychain; no tokens in SharedPreferences, UserDefaults, AsyncStorage or logs.
- Network: TLS only (ATS on iOS, network security config on Android); consider certificate pinning with backup pins for high-risk apps.
- Auth is server-side: the app is a client the attacker controls; never trust client checks for price, role or entitlement.
- Biometrics: bind to a Keystore/Keychain key (`setUserAuthenticationRequired(true)`), not a boolean callback.
- Exported Android components: set `android:exported="false"` unless needed, and validate intent extras and deep link parameters.
- Release builds: R8/ProGuard on, debuggable false, no test endpoints, strip logs.
- Scan with MobSF on your own builds and review findings.

## Pitfalls
- API keys embedded in the APK/IPA are extractable; keep secrets server-side.
- WebViews with `setJavaScriptEnabled(true)` plus `addJavascriptInterface` loading remote content.
- Screenshots of sensitive screens in the app switcher; use `FLAG_SECURE` on Android and blur on iOS.
- Pinning without a rotation plan bricks the app when the certificate changes.

## Done when
- [ ] No secrets or tokens in plain storage (verified on a test device).
- [ ] Cleartext traffic is blocked.
- [ ] MobSF scan has no high findings left unexplained.
- [ ] MASVS checklist reviewed for the app's risk level.
