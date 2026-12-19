---
id: app-chrome-extension-mv3
title: Chrome extension (Manifest V3)
category: apps
tags: [chrome-extension, manifest-v3, service-worker, content-script, webextensions]
summary: Build Manifest V3 browser extensions with a service worker, content scripts, messaging, storage and minimal permissions, then publish to the store.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Chrome extension (Manifest V3)

**Use when:** you want a toolbar tool, page enhancer or productivity helper in Chrome, Edge, Brave or Opera (Firefox supports MV3 with small differences).

## Quick start: Files
```json
// manifest.json
{
  "manifest_version": 3,
  "name": "__MSG_appName__",
  "default_locale": "ar",
  "version": "1.0.0",
  "description": "__MSG_appDesc__",
  "action": { "default_popup": "popup.html", "default_icon": { "16": "icons/16.png", "48": "icons/48.png", "128": "icons/128.png" } },
  "background": { "service_worker": "background.js", "type": "module" },
  "permissions": ["storage", "activeTab", "scripting"],
  "host_permissions": ["https://*.salla.sa/*"],
  "content_scripts": [{ "matches": ["https://*.salla.sa/*"], "js": ["content.js"], "run_at": "document_idle" }],
  "icons": { "128": "icons/128.png" }
}
```
```js
// background.js: service worker, no DOM, can be stopped any time
chrome.runtime.onInstalled.addListener(() => chrome.storage.sync.set({ enabled: true }));
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'PRICE_FOUND') {
    chrome.action.setBadgeText({ tabId: sender.tab.id, text: String(msg.count) });
    sendResponse({ ok: true });
  }
  return true; // keep the channel open for async sendResponse
});
```
```js
// content.js: runs in the page, isolated world
const prices = [...document.querySelectorAll('[data-price]')].map((el) => Number(el.dataset.price));
chrome.runtime.sendMessage({ type: 'PRICE_FOUND', count: prices.length });
```
```js
// popup.js: act on the current tab only when clicked (activeTab)
document.querySelector('#scan').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: () => document.title });
  document.querySelector('#out').textContent = result;
});
```
```json
// _locales/ar/messages.json
{ "appName": { "message": "مساعد رياض" }, "appDesc": { "message": "أدوات سريعة لأصحاب المتاجر" } }
```

## Core moves
- Load for development: `chrome://extensions`, Developer mode, Load unpacked. Reload after changes.
- Service workers sleep after about 30 s idle: keep state in `chrome.storage`, not globals; use `chrome.alarms` for timers.
- Request the narrowest permissions: `activeTab` instead of `<all_urls>`, optional permissions requested at runtime.
- No remote code: all JS must ship in the package; `eval` and remote scripts are rejected.
- Use `chrome.declarativeNetRequest` rules for blocking or modifying requests (webRequest blocking is gone in MV3).
- Build with Vite plus CRXJS or WXT for TypeScript, hot reload and cross-browser builds.
- Publish: zip the folder, Chrome Web Store developer dashboard (one-time fee), privacy practices form, single purpose description.

## Pitfalls
- Injecting UI into pages without Shadow DOM lets site CSS break it; mount in a shadow root.
- Trusting messages from content scripts in privileged code; validate them, the page can influence content scripts.
- Broad host permissions trigger long reviews and scary install warnings.

## Done when
- [ ] Extension loads without errors in `chrome://extensions` and the service worker console.
- [ ] Works after the service worker is stopped and restarted.
- [ ] Permissions are minimal and justified in the store listing.
- [ ] Arabic and English locales display correctly.
