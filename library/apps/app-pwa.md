---
id: app-pwa
title: Installable PWA
category: apps
tags: [pwa, service-worker, manifest, workbox, offline]
summary: Turn a website into an installable Progressive Web App with a manifest, a Workbox service worker, offline fallback and install prompts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Installable PWA

**Use when:** you want an app-like, installable experience with offline support and push, without app store review, or as a step before native apps.

## Quick start: Manifest
```json
// public/manifest.webmanifest
{
  "name": "متجر رياض",
  "short_name": "RiyadhShop",
  "lang": "ar", "dir": "rtl",
  "start_url": "/?source=pwa",
  "scope": "/",
  "display": "standalone",
  "background_color": "#faf8f5",
  "theme_color": "#a26b3c",
  "icons": [
    { "src": "/icons/192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ],
  "screenshots": [{ "src": "/shots/home.png", "sizes": "1080x1920", "type": "image/png", "form_factor": "narrow" }]
}
```
```html
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#a26b3c">
<link rel="apple-touch-icon" href="/icons/180.png">
```

## Service worker with Vite
```bash
npm i -D vite-plugin-pwa   # (ask first)
```
```ts
// vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';
export default { plugins: [VitePWA({
  registerType: 'prompt',
  manifest: false, // using public/manifest.webmanifest
  workbox: {
    globPatterns: ['**/*.{js,css,html,woff2,svg,png}'],
    navigateFallback: '/offline.html',
    runtimeCaching: [
      { urlPattern: /\/v1\/products/, handler: 'StaleWhileRevalidate', options: { cacheName: 'api-products', expiration: { maxEntries: 200, maxAgeSeconds: 86400 } } },
      { urlPattern: /\.(?:png|jpg|webp)$/, handler: 'CacheFirst', options: { cacheName: 'images', expiration: { maxEntries: 300, maxAgeSeconds: 30 * 86400 } } },
    ],
  },
})] };
```

## Custom install button
```js
let deferred;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; installBtn.hidden = false; });
installBtn.onclick = async () => { deferred.prompt(); await deferred.userChoice; deferred = null; installBtn.hidden = true; };
```

## Core moves
- Requirements: HTTPS, a manifest with 192 and 512 icons, `start_url`, `display: standalone`, and a registered service worker.
- Never cache API responses with private data in a shared cache name; never cache auth endpoints.
- `registerType: 'prompt'` shows "New version available, reload" instead of silently mixing old and new assets.
- iOS: install is manual (Share, Add to Home Screen); show a short hint on Safari. Web push works on iOS 16.4+ only for installed PWAs.
- Maskable icons need the logo inside the central 80 percent safe zone (check at maskable.app).
- Wrap for stores if needed: Bubblewrap or PWABuilder creates a Trusted Web Activity for Google Play.

## Pitfalls
- A broken service worker can pin users to an old version; always ship an update path and test `skipWaiting` flows.
- Caching `index.html` with CacheFirst; navigation should be NetworkFirst or precached with revisioning.
- Forgetting `scope`; links outside it open in the browser.

## Done when
- [ ] Chrome DevTools, Application, Manifest shows no errors and the app is installable.
- [ ] Offline navigation shows the offline page, cached products still render.
- [ ] Update prompt appears after a deploy.
- [ ] Lighthouse PWA and performance checks pass on mobile.
