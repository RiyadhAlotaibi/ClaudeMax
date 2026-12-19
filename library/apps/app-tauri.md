---
id: app-tauri
title: Tauri
category: apps
tags: [tauri, rust, desktop, mobile, webview, small-binary]
summary: Build tiny, secure desktop and mobile apps with a web frontend and a Rust backend using Tauri 2 commands, capabilities and the updater.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Tauri

**Use when:** you want a desktop app with a web UI but installers around 3 to 10 MB instead of Electron's 100 MB, with a Rust core for speed and safety.

## Quick start
```bash
npm create tauri-app@latest riyadh-tool -- --template react-ts   # (ask first, needs Rust: rustup)
cd riyadh-tool && npm install && npm run tauri dev   # (ask first)
```
```rust
// src-tauri/src/lib.rs
use serde::Serialize;

#[derive(Serialize)]
struct Stats { files: usize, bytes: u64 }

#[tauri::command]
async fn folder_stats(path: String) -> Result<Stats, String> {
    let mut stats = Stats { files: 0, bytes: 0 };
    for entry in walkdir::WalkDir::new(&path).into_iter().filter_map(Result::ok) {
        if entry.file_type().is_file() {
            stats.files += 1;
            stats.bytes += entry.metadata().map(|m| m.len()).unwrap_or(0);
        }
    }
    Ok(stats)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![folder_stats])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```
```ts
// frontend
import { invoke } from '@tauri-apps/api/core';
import { open } from '@tauri-apps/plugin-dialog';
const dir = await open({ directory: true });
if (dir) {
  const s = await invoke<{ files: number; bytes: number }>('folder_stats', { path: dir });
  console.log(`${s.files} ملف، ${(s.bytes / 1e6).toFixed(1)} MB`);
}
```
```json
// src-tauri/capabilities/default.json: least privilege per window
{ "identifier": "default", "windows": ["main"], "permissions": ["core:default", "dialog:allow-open"] }
```
```bash
cargo add walkdir --manifest-path src-tauri/Cargo.toml   # (ask first)
npm run tauri add dialog                                 # (ask first)
npm run tauri build      # msi/nsis on Windows, dmg/app on macOS, deb/AppImage on Linux
npm run tauri android init && npm run tauri android dev  # Tauri 2 mobile
```

## Core moves
- Commands are the bridge: typed Rust functions, called with `invoke`, returning `Result` so errors reach JS.
- Capabilities and permissions scope what each window can do; grant only needed plugin permissions and filesystem scopes.
- Uses the system webview (WebView2 on Windows, WKWebView on macOS); test on each, CSS support differs slightly.
- Long tasks: `async` commands or `tauri::async_runtime::spawn`, and emit progress with `app.emit("progress", pct)`.
- Official plugins: fs, dialog, shell, store, updater, notification, global-shortcut, deep-link, sql.
- Sign the updater artifacts with `npm run tauri signer generate` and set the public key in config.

## Pitfalls
- Windows 10 machines without WebView2 need the bootstrapper in the installer (default `webviewInstallMode`).
- Blocking sync commands freeze the UI; make heavy commands async.
- Over-broad `fs` scopes (`**`) undo Tauri's security model.

## Done when
- [ ] Installer size and memory use measured and acceptable.
- [ ] Capabilities list only needed permissions.
- [ ] Builds tested on Windows and macOS webviews.
- [ ] Updater signature verification works (see `app-desktop-auto-update`).
