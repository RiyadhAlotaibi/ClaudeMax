---
id: app-icons-splash
title: App icons and splash screens
category: apps
tags: [app-icon, splash-screen, adaptive-icon, assets, branding]
summary: Produce every app icon and splash size from one source for iOS, Android adaptive and themed icons, Windows and PWA, with correct safe zones.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# App icons and splash screens

**Use when:** setting up branding for a new app or refreshing icons, and you want every platform size generated and correct.

## Quick start: Source files
- `icon.svg` or a 1024x1024 PNG, no transparency for iOS, no rounded corners (the OS masks it).
- `adaptive-foreground.png` 1024x1024 with the logo inside the central 66 percent (safe zone), transparent background.
- `monochrome.png` single-color logo for Android 13 themed icons.
- `splash-logo.png` about 400x400, transparent, centered; background color from the brand (for example `#faf8f5` or `#0F1311`).

## Generate
```bash
# Expo: set in app.json, sizes are generated at build
#   "icon": "./assets/icon.png",
#   "android": { "adaptiveIcon": { "foregroundImage": "./assets/adaptive-foreground.png", "monochromeImage": "./assets/monochrome.png", "backgroundColor": "#A26B3C" } },
#   "plugins": [["expo-splash-screen", { "image": "./assets/splash-logo.png", "imageWidth": 200, "backgroundColor": "#faf8f5",
#                 "dark": { "image": "./assets/splash-logo-light.png", "backgroundColor": "#0F1311" } }]]

# Flutter
dart run flutter_launcher_icons        # config in pubspec: flutter_launcher_icons: { image_path: assets/icon.png, adaptive_icon_foreground: ..., adaptive_icon_background: "#A26B3C" }
dart run flutter_native_splash:create   # flutter_native_splash: { color: "#faf8f5", image: assets/splash-logo.png, android_12: { image: ..., color: ... } }

# Capacitor / Ionic
npx @capacitor/assets generate --iconBackgroundColor '#A26B3C' --splashBackgroundColor '#faf8f5'

# PWA and favicons from one SVG
npx pwa-asset-generator icon.svg public/icons --background "#faf8f5" --padding "15%" --manifest public/manifest.webmanifest
```
```powershell
# Windows .ico with several sizes (ImageMagick installed) (ask first to install)
magick icon.png -define icon:auto-resize=256,128,64,48,32,16 app.ico
```

## Android 12+ splash (native)
```xml
<!-- res/values/themes.xml -->
<style name="Theme.App.Starting" parent="Theme.SplashScreen">
  <item name="windowSplashScreenBackground">#FAF8F5</item>
  <item name="windowSplashScreenAnimatedIcon">@drawable/splash_logo</item>
  <item name="postSplashScreenTheme">@style/Theme.App</item>
</style>
```
```kotlin
override fun onCreate(savedInstanceState: Bundle?) { installSplashScreen().setKeepOnScreenCondition { !viewModel.ready.value }; super.onCreate(savedInstanceState) }
```

## Core moves
- One master SVG, everything else generated; commit the generator config, not hand-exported PNGs.
- iOS icon is a single 1024 PNG in the asset catalog (Xcode 14+ generates the rest); add dark and tinted variants for iOS 18.
- Android adaptive icon: 108dp canvas, 72dp visible; keep the logo in the inner 66dp circle.
- Splash should be the logo on a flat color only; no text, no loading bars, it shows for under a second.
- Hide the splash after the first screen has data, not on a fixed timer.
- Check contrast against both light and dark launchers and themed icon tinting.

## Pitfalls
- Text in icons becomes unreadable at 29pt; use a symbol or one Arabic letter.
- Logo touching the edges gets clipped by circle and squircle masks.
- Android 12+ ignores old full-screen splash images and shows the icon instead; use the SplashScreen API.

## Done when
- [ ] Icons look sharp on home screen, settings, notifications and the store.
- [ ] Adaptive icon survives circle, squircle and teardrop masks.
- [ ] Splash matches light and dark mode and hides when content is ready.
- [ ] Favicon, apple-touch-icon and PWA icons are present.
