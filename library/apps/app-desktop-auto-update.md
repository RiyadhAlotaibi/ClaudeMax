---
id: app-desktop-auto-update
title: Desktop auto-update and code signing
category: apps
tags: [auto-update, electron-updater, tauri-updater, velopack, code-signing, msix]
summary: Ship signed desktop releases that update themselves safely with electron-updater, the Tauri updater, Velopack for .NET, or MSIX App Installer.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Desktop auto-update and code signing

**Use when:** a Windows or macOS app is installed on many PCs and you must deliver fixes without asking users to download installers again.

## Quick start: Electron (electron-builder + electron-updater)
```yaml
# electron-builder.yml
appId: sa.example.riyadhdesk
publish: { provider: github, owner: riyadh, repo: riyadh-desk }   # or s3 / generic https
win: { target: nsis, signtoolOptions: { publisherName: "Riyadh Alotaibi" } }
mac: { target: [dmg, zip], hardenedRuntime: true, notarize: true }
```
```ts
import { autoUpdater } from 'electron-updater';
import log from 'electron-log';
autoUpdater.logger = log;
autoUpdater.autoDownload = true;
app.whenReady().then(() => autoUpdater.checkForUpdatesAndNotify());
autoUpdater.on('update-downloaded', (info) => {
  dialog.showMessageBox({ message: `الإصدار ${info.version} جاهز. إعادة التشغيل الآن؟`, buttons: ['إعادة التشغيل', 'لاحقاً'] })
    .then(({ response }) => { if (response === 0) autoUpdater.quitAndInstall(); });
});
```
```bash
GH_TOKEN=... npx electron-builder --win --mac --publish always   # CI release (ask first)
```

## Tauri updater
```bash
npm run tauri signer generate -- -w ~/.tauri/riyadh.key   # keep the private key secret
```
```json
// tauri.conf.json
{ "bundle": { "createUpdaterArtifacts": true },
  "plugins": { "updater": { "pubkey": "dW50cnVzdGVkIGNvbW1lbnQ6...", "endpoints": ["https://releases.example.sa/{{target}}/{{arch}}/{{current_version}}"] } } }
```
```ts
import { check } from '@tauri-apps/plugin-updater';
import { relaunch } from '@tauri-apps/plugin-process';
const update = await check();
if (update) { await update.downloadAndInstall(); await relaunch(); }
```

## .NET (WPF, WinForms, WinUI) with Velopack
```bash
dotnet tool install -g vpk   # (ask first)
dotnet publish -c Release -r win-x64 --self-contained -o publish
vpk pack --packId RiyadhPos --packVersion 1.4.0 --packDir publish --mainExe RiyadhPos.exe --signParams "/fd sha256 /tr http://timestamp.digicert.com /td sha256 /a"
```
```csharp
// Program.Main first line: VelopackApp.Build().Run();
var mgr = new UpdateManager("https://releases.example.sa/riyadhpos");
var info = await mgr.CheckForUpdatesAsync();
if (info != null) { await mgr.DownloadUpdatesAsync(info); mgr.ApplyUpdatesAndRestart(info); }
```
MSIX alternative: publish an `.appinstaller` file with `<UpdateSettings><OnLaunch HoursBetweenUpdateChecks="12"/></UpdateSettings>` and Windows handles updates.

## Code signing
- Windows: an OV or EV certificate on a hardware token or cloud HSM, or Azure Trusted Signing (low cost, cloud). Unsigned apps hit SmartScreen "Windows protected your PC".
- Sign with timestamps (`/tr ... /td sha256`) so signatures stay valid after the certificate expires.
- macOS: Developer ID Application certificate, hardened runtime, notarization (`xcrun notarytool submit app.zip --keychain-profile riyadh --wait`) and staple.

## Core moves
- Updates must be signed and verified (electron-updater checks the signature on Windows, Tauri uses its own key pair, Velopack verifies packages).
- Serve updates over HTTPS only; never from a plain HTTP endpoint.
- Stage rollouts: release to a beta channel first (`autoUpdater.channel = 'beta'`), then stable.
- Delta updates (Velopack, MSIX) save bandwidth on big apps.
- Never interrupt the user mid-task; download in the background and apply on next launch or with consent.
- Keep a rollback path: the previous version stays available and installers are versioned.

## Pitfalls
- Losing the Tauri updater private key means no future updates for installed users. Back it up in the vault.
- Changing the app id or install location between versions breaks the update chain.
- Antivirus false positives on unsigned or freshly signed binaries; sign consistently and submit to Microsoft for analysis if flagged.

## Done when
- [ ] Version N installs, then updates itself to N+1 from the real update server.
- [ ] Installers and updates are signed; SmartScreen and Gatekeeper show the publisher name.
- [ ] Beta and stable channels exist.
- [ ] Signing keys are stored in a vault with documented owners.
