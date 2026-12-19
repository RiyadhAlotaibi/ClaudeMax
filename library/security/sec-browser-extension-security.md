---
id: sec-browser-extension-security
title: Browser Extension Security
category: security
tags: [browser-extensions, manifest-v3, chrome, permissions]
summary: Build Manifest V3 extensions with minimal permissions and strict CSP, and audit or restrict the extensions used in an organization.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Browser Extension Security

**Use when:** Developing a Chrome, Edge or Firefox extension, or managing which extensions staff may install.

## Quick start
```json
{
  "manifest_version": 3,
  "name": "RiyadhShop Helper",
  "version": "1.0.0",
  "permissions": ["storage", "activeTab"],
  "host_permissions": ["https://riyadhshop.sa/*"],
  "background": { "service_worker": "sw.js", "type": "module" },
  "content_security_policy": { "extension_pages": "script-src 'self'; object-src 'self'" },
  "externally_connectable": { "matches": ["https://riyadhshop.sa/*"] }
}
```

## Core moves
- Request the minimum: prefer `activeTab` and narrow `host_permissions` over `<all_urls>`; use `optional_permissions` requested at runtime.
- No remote code: MV3 forbids remotely hosted scripts; never `eval` or inject strings from network responses.
- Content scripts run in pages you do not control: validate every message from them in the service worker (`sender.id`, `sender.origin`).
- Insert page content with `textContent`, not `innerHTML`.
- Store tokens in `chrome.storage.session` (memory only) rather than `local` when possible.
- Organizations: enforce an allowlist with Chrome policy `ExtensionInstallAllowlist` and `ExtensionInstallBlocklist: ["*"]`, or Edge equivalents via Intune or GPO (ask first).
- Audit installed extensions on Windows you manage: `Get-ChildItem "$env:LOCALAPPDATA\Google\Chrome\User Data\Default\Extensions"` and review permissions in `chrome://extensions`.

## Pitfalls
- Popular extensions get sold and updated with adware; re-review when ownership or permissions change.
- `web_accessible_resources` exposed to all sites enables fingerprinting and clickjacking; scope with `matches`.
- Sending browsing data to your server without disclosure violates store policies and privacy law.
- Publishing with a personal account without 2FA; enable 2-step verification on the developer account.

## Done when
- [ ] Manifest requests only needed permissions and hosts.
- [ ] All messages and external data are validated before use.
- [ ] Developer account has 2FA.
- [ ] Managed browsers enforce an extension allowlist.
