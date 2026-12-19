---
id: app-mobile-performance
title: Mobile app performance
category: apps
tags: [performance, startup, fps, memory, bundle-size, profiling]
summary: Make mobile apps start fast, scroll at 60 fps and stay light on memory and battery, with measured budgets and the right profilers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Mobile app performance

**Use when:** users complain about slow launch, janky scrolling, heat or crashes on low-end Android phones, or before a big release.

## Quick start: Budgets to hold
- Cold start to first meaningful screen: under 2 s on a mid-range Android (for example a 3 year old Samsung A-series).
- Frame time: under 16.7 ms (60 Hz) or 8.3 ms (120 Hz); jank below 1 percent of frames.
- Memory: steady state under 200 MB, no growth after navigating back and forth 20 times.
- APK/AAB download size under 30 MB; IPA under 50 MB.

## Measure
```bash
adb shell am start -W -n sa.example.shop/.MainActivity        # TotalTime = cold start ms
adb shell dumpsys gfxinfo sa.example.shop framestats           # jank stats
adb shell dumpsys meminfo sa.example.shop
npx react-native-bundle-visualizer                             # RN bundle contents
flutter run --profile                                          # then DevTools performance tab
```
Xcode Instruments: Time Profiler, Allocations, Leaks, App Launch. Android Studio: Profiler and Perfetto system traces.

## React Native moves
```tsx
import { FlashList } from '@shopify/flash-list';
const Row = memo(({ item }: { item: Product }) => <ProductCard product={item} />);
<FlashList data={items} renderItem={({ item }) => <Row item={item} />} estimatedItemSize={88} keyExtractor={(p) => p.id} />
```
- Hermes engine on (default), New Architecture enabled, inline requires for lazy module loading.
- Animations with Reanimated worklets on the UI thread; never animate with `setState`.
- `expo-image` or FastImage with resized server images (request `?w=400` from the CDN).

## Flutter moves
- `const` widgets, `ListView.builder` for long lists, `RepaintBoundary` around heavy animated parts.
- Move JSON parsing of large payloads to `compute()` or an isolate.
- Precache hero images with `precacheImage`; use `cacheWidth` to decode at display size.

## Native moves
- Android: Baseline Profiles, R8 full mode, lazy init with App Startup, avoid work in `Application.onCreate`.
- iOS: defer SDK initialization until after first frame, use `os_signpost` to time phases, avoid main-thread disk I/O.

## Core moves
- Profile release builds on real low-end devices; debug builds and simulators lie.
- Defer non-critical SDKs (analytics, chat widgets) to after first render.
- Paginate and virtualize every list; never render 1000 rows.
- Cache API responses and images; show cached content first, refresh in background.
- Track performance in production: Firebase Performance, Sentry Performance or Android vitals.

## Pitfalls
- Oversized images are the number one cause of memory crashes. Decode at display size.
- Console logging in release builds slows JS apps; strip with `babel-plugin-transform-remove-console`.
- Too many re-renders from global state updates; select narrow slices.

## Done when
- [ ] Cold start measured and under budget on a low-end Android device.
- [ ] Main lists scroll without dropped frames in a profile trace.
- [ ] No memory growth across repeated navigation.
- [ ] App size within budget and tracked in CI.
