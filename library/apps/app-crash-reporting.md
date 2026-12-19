---
id: app-crash-reporting
title: Crash reporting
category: apps
tags: [crash-reporting, sentry, crashlytics, symbolication, monitoring]
summary: Catch and fix crashes in mobile and desktop apps with Sentry or Firebase Crashlytics, uploaded symbols, release tracking and alert thresholds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Crash reporting

**Use when:** an app is in users' hands and you need to know about crashes, ANRs and errors before reviews do.

## Quick start: Sentry (React Native / Expo)
```bash
npx @sentry/wizard@latest -i reactNative   # adds SDK, config and source map upload (ask first)
```
```ts
import * as Sentry from '@sentry/react-native';
Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  release: `riyadhshop@${Application.nativeApplicationVersion}+${Application.nativeBuildVersion}`,
  environment: __DEV__ ? 'development' : 'production',
  tracesSampleRate: 0.2,
  sendDefaultPii: false,
  beforeSend(event) { delete event.user?.email; return event; },   // strip PII
});
Sentry.setUser({ id: user.id });                     // id only
Sentry.addBreadcrumb({ category: 'cart', message: 'checkout started', level: 'info' });
export default Sentry.wrap(App);
```

## Firebase Crashlytics (Android native)
```kotlin
// build.gradle.kts plugins: id("com.google.firebase.crashlytics")
// release buildType: configure<CrashlyticsExtension> { mappingFileUploadEnabled = true }
FirebaseCrashlytics.getInstance().setUserId(user.id)
FirebaseCrashlytics.getInstance().setCustomKey("store_id", storeId)
try { syncOrders() } catch (e: IOException) { FirebaseCrashlytics.getInstance().recordException(e) }
```

## Symbols (unreadable stacks without them)
```bash
# Flutter
flutter build appbundle --obfuscate --split-debug-info=build/symbols
firebase crashlytics:symbols:upload --app=1:123:android:abc build/symbols
sentry-cli debug-files upload --include-sources build/symbols
# iOS dSYMs: Xcode build phase runs the Crashlytics or Sentry upload script
# Electron and desktop: @sentry/electron uploads minidump symbols with sentry-cli
```

## Core moves
- Tag every event with release and build number so you can compare versions and spot regressions.
- Upload ProGuard/R8 mapping files, dSYMs, Flutter symbols and JS source maps in CI for every release build.
- Breadcrumbs for navigation and key actions show what the user did before the crash.
- Alert on: new issue in the latest release, crash-free sessions below 99.5 percent, ANR rate above 0.47 percent (Play bad behaviour threshold).
- Catch JS and Dart errors globally (`ErrorUtils.setGlobalHandler`, `FlutterError.onError`, `PlatformDispatcher.instance.onError`) and show a friendly recovery screen.
- Respect privacy: no emails, phone numbers or tokens in events; mention crash reporting in the privacy policy and store forms.

## Pitfalls
- Initializing the SDK late misses startup crashes; init first thing.
- Sampling errors (not only traces) hides rare but critical crashes; keep error sample rate at 1.0.
- Debug builds reporting to production projects pollute data; separate environments.

## Done when
- [ ] A test crash appears with a fully symbolicated stack trace on each platform.
- [ ] Symbols upload automatically in CI.
- [ ] Alerts fire to the team channel for new crashes in the latest release.
- [ ] Events contain no PII beyond an internal user id.
