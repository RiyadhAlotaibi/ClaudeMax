---
id: pc-bios-firmware
title: BIOS and firmware updates done safely
category: pc-care
tags: [bios, uefi, firmware, secure-boot, tpm, fwupd, bitlocker]
summary: Identify BIOS version, Secure Boot and TPM state, and apply firmware updates only from the maker with BitLocker suspended and power secured.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# BIOS and firmware updates done safely

**Use when:** the maker publishes a security or stability BIOS fix, a new CPU or RAM needs support, or Windows 11 requirements (TPM, Secure Boot) need checking.

## Quick start (read only)
```powershell
Get-CimInstance Win32_ComputerSystem | Select-Object Manufacturer, Model, SystemSKUNumber
Get-CimInstance Win32_BIOS | Select-Object Manufacturer, SMBIOSBIOSVersion, ReleaseDate, SerialNumber
Get-CimInstance Win32_BaseBoard | Select-Object Manufacturer, Product, Version
Confirm-SecureBootUEFI            # True, False, or error on legacy BIOS (elevated)
Get-Tpm | Select-Object TpmPresent, TpmReady, ManufacturerVersion
manage-bde -status C:             # is BitLocker on?
```
Compare `SMBIOSBIOSVersion` and `ReleaseDate` with the support page for the exact model.

## Safe update procedure
1. Read the release notes. Update when they fix security (CVE), stability, or a problem the user has. Skip cosmetic releases.
2. Back up files (`pc-restore-backup`) and confirm the BitLocker recovery key is available to the user (stored in their Microsoft account or printed).
3. Plug in AC power; laptop battery above 50 percent. Close all apps.
4. Suspend BitLocker for one reboot: `Suspend-BitLocker -MountPoint 'C:' -RebootCount 1` (ask first).
5. Update with the maker's tool (ask first for each):
   - Dell: `"C:\Program Files\Dell\CommandUpdate\dcu-cli.exe" /applyUpdates -updateType=bios`
   - Lenovo: Lenovo Vantage or Commercial Vantage > System Update
   - HP: HP Support Assistant, or HP Image Assistant
   - Desktop boards (ASUS, MSI, Gigabyte): download from the board page, flash from the BIOS utility (EZ Flash, M-Flash, Q-Flash) with a FAT32 USB.
   - Windows Update also ships firmware as "Firmware" items on many OEM PCs.
6. Do not touch the machine during the flash; it can reboot several times.
7. After boot, verify the new version with `Get-CimInstance Win32_BIOS` and confirm BitLocker resumed: `manage-bde -status C:`.

## Core moves
- Linux: `fwupdmgr get-devices`, `fwupdmgr refresh`, `fwupdmgr get-updates`, then `fwupdmgr update` (ask first). Covers BIOS, SSD, docks and peripherals from LVFS.
- macOS: firmware comes with macOS updates (`pc-macos-updates`); there is no separate flash.
- SSD firmware: use the drive maker's tool (Samsung Magician, WD Dashboard, Crucial Storage Executive); back up first.
- Enabling Secure Boot or TPM changes BIOS settings; guide the user through the setup screens rather than scripting it.

## Pitfalls
- Power loss during a flash can brick the board. Never flash on battery alone or during storms.
- BIOS files from forums or third-party mirrors can be tampered with. Use only the maker's site or tool.
- Without suspending BitLocker, the next boot asks for the 48-digit recovery key.
- Downgrading is often blocked and can fail mid-way. Do not downgrade unless the maker documents it.

## Done when
- [ ] Current model, BIOS version, Secure Boot and TPM state are reported.
- [ ] An update was applied only from the maker's source after explicit approval.
- [ ] The new version is confirmed and BitLocker protection is back on.
