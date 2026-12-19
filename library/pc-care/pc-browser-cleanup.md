---
id: pc-browser-cleanup
title: Browser cache cleanup and extensions audit
category: pc-care
tags: [browser, chrome, edge, firefox, extensions, cache, hijack]
summary: Clear browser caches without losing logins and audit installed extensions for risky permissions, hijacks and unknown publishers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Browser cache cleanup and extensions audit

**Use when:** the browser is slow or full of ads, the search engine or homepage changed by itself, or cache takes gigabytes of disk.

## Quick start: measure caches (read only)
```powershell
$paths = @{
  Chrome = "$env:LOCALAPPDATA\Google\Chrome\User Data"
  Edge   = "$env:LOCALAPPDATA\Microsoft\Edge\User Data"
  Brave  = "$env:LOCALAPPDATA\BraveSoftware\Brave-Browser\User Data"
}
foreach ($b in $paths.Keys) { if (Test-Path $paths[$b]) {
  $gb = (Get-ChildItem $paths[$b] -Recurse -Force -File -Include * -ErrorAction SilentlyContinue |
    Where-Object FullName -match '\\(Cache|Code Cache|GPUCache|Service Worker\\CacheStorage)\\' |
    Measure-Object Length -Sum).Sum / 1GB
  '{0,-7} cache {1:N2} GB' -f $b, $gb } }
```

## Clear caches only (keeps passwords, cookies, history)
```powershell
if (Get-Process chrome, msedge -ErrorAction SilentlyContinue) { "Close the browsers first"; return }
Get-ChildItem "$env:LOCALAPPDATA\Google\Chrome\User Data\*\Cache",
              "$env:LOCALAPPDATA\Google\Chrome\User Data\*\Code Cache",
              "$env:LOCALAPPDATA\Google\Chrome\User Data\*\GPUCache" -Directory -ErrorAction SilentlyContinue |
  Remove-Item -Recurse -Force -ErrorAction SilentlyContinue        # (ask first)
```
Same pattern for Edge and Brave paths. Inside the browser the user can press `Ctrl+Shift+Delete` and tick only "Cached images and files".

## Extensions audit
```powershell
Get-ChildItem "$env:LOCALAPPDATA\Google\Chrome\User Data\Default\Extensions\*\*\manifest.json" -ErrorAction SilentlyContinue |
  ForEach-Object { $m = Get-Content $_ -Raw | ConvertFrom-Json
    [pscustomobject]@{ Id = $_.Directory.Parent.Name; Name = $m.name; Version = $m.version
      Perms = (@($m.permissions) + @($m.host_permissions)) -join ', ' } } | Format-Table -Wrap
```
Names like `__MSG_appName__` are localized; check the Id at `chrome://extensions` or the Web Store.

## Core moves
- High-risk permissions: `<all_urls>`, `*://*/*`, `webRequest`, `debugger`, `nativeMessaging`, `cookies`, `management`, `proxy`. Fine for a password manager or ad blocker from a known publisher; suspicious for a "PDF converter".
- Remove what the user does not recognize from `chrome://extensions` or `edge://extensions` (ask first).
- "Managed by your organization" on a home PC means a policy was planted: check `HKLM:\SOFTWARE\Policies\Google\Chrome` and `HKLM:\SOFTWARE\Policies\Microsoft\Edge` and show the values to the user before removing them (ask first).
- Hijacked search or homepage: Settings > Reset settings > Restore settings to their original defaults (ask first; disables extensions and clears temporary data, keeps bookmarks and passwords).
- Firefox: extensions in `about:addons`; cache at `%LOCALAPPDATA%\Mozilla\Firefox\Profiles\*\cache2`.

## Pitfalls
- Deleting `Cookies`, `Login Data` or `Web Data` signs the user out everywhere and can lose saved passwords. Never delete them in a cache cleanup.
- Cleaning while the browser runs corrupts the cache index. Close it first.
- Some malicious extensions reinstall via a scheduled task or policy. Pair with `pc-scheduled-tasks-audit`.

## Done when
- [ ] Cache size before and after is reported.
- [ ] Every extension is listed with permissions and a keep or remove verdict.
- [ ] Unrecognized extensions and planted policies were removed with approval.
