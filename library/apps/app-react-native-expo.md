---
id: app-react-native-expo
title: React Native with Expo
category: apps
tags: [react-native, expo, expo-router, eas, ios, android]
summary: Ship iOS and Android apps from one TypeScript codebase with Expo, Expo Router, RTL Arabic support, EAS Build and over-the-air updates.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# React Native with Expo

**Use when:** a web or React team wants native iOS and Android apps fast, with shared logic and native feel.

## Quick start
```bash
npx create-expo-app@latest riyadh-shop && cd riyadh-shop   # (ask first)
npx expo start                     # press i (iOS sim), a (Android emulator), or scan with Expo Go
npx expo install expo-secure-store expo-image expo-localization   # (ask first)
```
```tsx
// app/_layout.tsx  (Expo Router: files in app/ are routes)
import { Stack } from 'expo-router';
import { I18nManager } from 'react-native';
import { getLocales } from 'expo-localization';

const isArabic = getLocales()[0]?.languageCode === 'ar';
I18nManager.allowRTL(true);
I18nManager.forceRTL(isArabic);     // takes effect after a reload

export default function RootLayout() {
  return <Stack screenOptions={{ headerTitleAlign: 'center', contentStyle: { backgroundColor: '#faf8f5' } }} />;
}

// app/product/[id].tsx
import { useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
export default function Product() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data } = useQuery({ queryKey: ['product', id], queryFn: () => api.product(id) });
  return <Image source={data?.image} style={{ width: '100%', aspectRatio: 1 }} contentFit="cover" transition={200} />;
}
```
```bash
npm i -g eas-cli && eas login            # (ask first)
eas build:configure
eas build --platform all --profile production
eas submit --platform ios                # (ask first)
eas update --branch production --message "Fix cart total"   # OTA JS update (ask first)
```

## Core moves
- Expo Router for file-based navigation and typed routes; deep links work automatically from the `scheme` in `app.json`.
- Use development builds (`npx expo run:ios` or `eas build --profile development`) once you add native modules; Expo Go is only for quick starts.
- Store tokens in `expo-secure-store` (Keychain and Keystore), never AsyncStorage.
- Server state with TanStack Query; lists with FlashList; animations with Reanimated 3 on the UI thread.
- Use `start` and `end` (not `left` and `right`) in styles so layouts flip in RTL automatically.
- Config plugins modify native projects from `app.json`; keep `ios/` and `android/` out of git with Continuous Native Generation (`npx expo prebuild --clean`).
- EAS Update for JS-only fixes; native changes need a new store build and a bumped `runtimeVersion`.

## Pitfalls
- `I18nManager.forceRTL` needs an app reload (`Updates.reloadAsync()`); plan the language switch flow.
- Shipping an OTA update that depends on a new native module crashes old builds. Use `runtimeVersion: { policy: 'fingerprint' }`.
- Huge images from the API; request resized variants and let `expo-image` cache them.

## Done when
- [ ] Production builds pass on real iOS and Android devices.
- [ ] Arabic layout mirrors correctly and fonts render (see `app-icons-splash` for assets).
- [ ] Tokens are in secure storage.
- [ ] EAS Update channel matches the build profile and runtime version.
