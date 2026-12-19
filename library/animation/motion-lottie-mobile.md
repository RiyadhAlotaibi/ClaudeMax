---
id: motion-lottie-mobile
title: Lottie for mobile apps
category: animation
tags: [lottie, react-native, flutter, ios, android, splash]
summary: Play Lottie and dotLottie animations in React Native, Flutter, iOS and Android with control, caching and small files.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Lottie for mobile apps

**Use when:** a mobile app needs onboarding illustrations, a splash animation, pull-to-refresh,
success checkmarks or empty states delivered as Lottie files.

## Quick start: React Native / Expo
```bash
npx expo install lottie-react-native   # (ask first)
```
```tsx
import LottieView from "lottie-react-native";
import { useRef } from "react";

export function Success({ onDone }: { onDone: () => void }) {
  const ref = useRef<LottieView>(null);
  return (
    <LottieView ref={ref} source={require("../assets/anim/success.json")}
      autoPlay loop={false} speed={1.1} resizeMode="contain"
      style={{ width: 160, height: 160 }} onAnimationFinish={onDone}
      colorFilters={[{ keypath: "circle", color: "#22C9A0" }]} />
  );
}
// Segments: ref.current?.play(0, 45);  reset: ref.current?.reset();
```

## Flutter
```yaml
dependencies:
  lottie: ^3.1.0
```
```dart
Lottie.asset('assets/anim/success.json', width: 160, repeat: false,
  controller: _ctrl, onLoaded: (c) { _ctrl..duration = c.duration..forward(); });
```

## Native
- iOS (Swift Package `lottie-ios`): `let v = LottieAnimationView(name: "success"); v.loopMode = .playOnce; v.play()`.
- Android (`com.airbnb.android:lottie`): `<com.airbnb.lottie.LottieAnimationView app:lottie_rawRes="@raw/success" app:lottie_autoPlay="true" />`.

## Core moves
- Bundle small, frequently used animations locally (`require` or `assets`). Fetch large, rarely used ones by URL and cache.
- `.lottie` files are zipped and smaller. Use `@lottiefiles/dotlottie-react-native` or Flutter `dotlottie_loader` when size matters.
- Change colors at runtime with `colorFilters` keypaths (RN) or `ValueDelegate.color` (Flutter) to follow light and dark themes.
- Control playback from state: play a segment for idle, another for success, rather than shipping two files.
- Native splash: keep the static splash as the first frame of the Lottie, then hide the native splash and play.
- Stop loops when the screen loses focus (`useFocusEffect` in React Navigation).

## Pitfalls
- Huge JSON with embedded PNGs bloats the app. Keep under 100 KB and vector only.
- Some AE features (mattes on many layers, expressions) render slowly on Android. Test on a low-end device.
- Text layers need the font in the app bundle, and Arabic text should be converted to shapes before export.
- Autoplaying looped Lotties in long lists (FlashList) kill scroll performance. Play only the visible item.

## Done when
- [ ] Files under 100 KB and vector only.
- [ ] Colors adapt to light and dark mode.
- [ ] Loops stop offscreen and when the screen blurs.
- [ ] Reduced motion shows the final frame (`progress={1}`).
