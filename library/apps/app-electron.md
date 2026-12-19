---
id: app-electron
title: Electron
category: apps
tags: [electron, desktop, nodejs, ipc, electron-builder, security]
summary: Build secure cross-platform desktop apps with Electron using context isolation, a typed preload bridge, electron-builder packaging and signing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Electron

**Use when:** you have a web app or web team and need a desktop app on Windows, macOS and Linux with full Node and OS access.

## Quick start
```bash
npm create @quick-start/electron@latest riyadh-desk -- --template react-ts   # electron-vite scaffold (ask first)
cd riyadh-desk && npm install && npm run dev   # (ask first)
```
```ts
// src/main/index.ts
import { app, BrowserWindow, ipcMain, shell, dialog } from 'electron';
import { join } from 'node:path';
import { readFile } from 'node:fs/promises';

function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 800, show: false, titleBarStyle: 'hidden',
    webPreferences: { preload: join(__dirname, '../preload/index.js'), contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://') && !url.startsWith(process.env.ELECTRON_RENDERER_URL ?? '')) e.preventDefault(); });
  process.env.ELECTRON_RENDERER_URL ? win.loadURL(process.env.ELECTRON_RENDERER_URL) : win.loadFile(join(__dirname, '../renderer/index.html'));
}

ipcMain.handle('file:open', async (event) => {
  if (new URL(event.senderFrame!.url).protocol !== 'file:' && !process.env.ELECTRON_RENDERER_URL) throw new Error('blocked');
  const { canceled, filePaths } = await dialog.showOpenDialog({ filters: [{ name: 'CSV', extensions: ['csv'] }] });
  return canceled ? null : readFile(filePaths[0], 'utf8');
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
```
```ts
// src/preload/index.ts: expose a tiny, explicit API, never ipcRenderer itself
import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('api', { openCsv: (): Promise<string | null> => ipcRenderer.invoke('file:open') });
```
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; connect-src 'self' https://api.example.sa">
```
```bash
npm run build:win     # electron-builder: NSIS installer
npm run build:mac     # dmg, needs signing + notarization
```

## Core moves
- Security baseline: `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`, strict CSP, deny new windows, validate IPC senders.
- IPC: `invoke`/`handle` with narrow, named channels; validate arguments in main.
- Keep heavy work out of the main process; use a `utilityProcess` or worker so the UI never freezes.
- Sign Windows builds (Authenticode, or Azure Trusted Signing) and notarize macOS builds, or users get scary warnings.
- Auto update with `electron-updater` (see `app-desktop-auto-update`).
- Check `npx @electron/fuses read --app <path>` and disable `RunAsNode` and `EnableNodeCliInspectArguments` fuses in production.

## Pitfalls
- Loading remote URLs with Node access enabled turns any XSS into remote code execution.
- Exposing `ipcRenderer` or `require` to the renderer.
- Large bundles from shipping `node_modules` dev deps; keep runtime deps in `dependencies` only.

## Done when
- [ ] Electron security checklist items pass (`npx electronegativity -i .` finds no high issues).
- [ ] Installers are signed on Windows and notarized on macOS.
- [ ] Startup under 2 seconds on a mid-range PC.
- [ ] IPC handlers validate input and sender.
