---
id: pc-driver-updates
title: Driver updates done safely
category: pc-care
tags: [windows, drivers, pnputil, device-manager, gpu, oem]
summary: Find broken or outdated drivers, back them up, and update from Windows Update, the OEM tool or the vendor site without driver-updater junk.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Driver updates done safely

**Use when:** a device shows a yellow mark, Wi-Fi or audio misbehaves, a game needs a newer GPU driver, or the user asks to "update all drivers".

## Quick start
```powershell
# Devices with problems
Get-PnpDevice -PresentOnly | Where-Object Status -ne 'OK' |
  Select-Object Status, Class, FriendlyName, InstanceId

# Installed driver versions and dates
Get-CimInstance Win32_PnPSignedDriver | Where-Object DeviceName |
  Sort-Object DriverDate | Select-Object DeviceName, DriverVersion, DriverDate, Manufacturer -First 25

# Back up all third-party drivers before changing anything (ask first: writes a folder)
Export-WindowsDriver -Online -Destination "D:\DriverBackup\$(Get-Date -f yyyy-MM-dd)"
```

## Core moves
- Source order: 1) Windows Update drivers, 2) the PC maker's tool, 3) the chip vendor (NVIDIA, AMD, Intel) for GPUs only. Never use "driver updater" utilities from ads.
- Windows Update drivers: Settings > Windows Update > Advanced options > Optional updates, or the COM search with `Type='Driver'` from `pc-windows-update`.
- OEM tools: Dell `dcu-cli.exe /scan` then `/applyUpdates` (ask first); Lenovo System Update or Vantage; HP Support Assistant or HP Image Assistant; ASUS MyASUS.
- Intel generic: Intel Driver and Support Assistant. GPU: NVIDIA App, AMD Adrenalin. Install via `winget install Nvidia.GeForceExperience` only if the user wants it (ask first).
- Install a downloaded INF package: `pnputil /add-driver "C:\Drivers\net\*.inf" /subdirs /install` (ask first).
- List third-party driver packages: `pnputil /enum-drivers`. Remove an old bad one: `pnputil /delete-driver oem42.inf /uninstall` (ask first).
- Roll back: Device Manager > device > Properties > Driver > Roll Back Driver. Restore from backup with `pnputil /add-driver "D:\DriverBackup\...\*.inf" /subdirs /install` (ask first).

## Pitfalls
- Newer is not always better: laptop audio and touchpad drivers from the chip vendor can lose OEM tuning. Prefer the OEM build.
- GPU driver swaps can blank the screen briefly; warn the user and keep a restore point (`pc-restore-backup`).
- Never install chipset or storage (RAID, NVMe) drivers on a working system without a reason and a backup.
- Do not disable driver signature enforcement to install something.

## Done when
- [ ] `Get-PnpDevice` shows no device with status Error or Unknown.
- [ ] A driver backup folder exists before any change.
- [ ] Each updated driver came from Windows Update, the OEM or the chip vendor.
- [ ] The device that prompted the work is tested (sound plays, Wi-Fi connects).
