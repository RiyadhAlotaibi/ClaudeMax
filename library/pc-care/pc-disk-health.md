---
id: pc-disk-health
title: Disk health with SMART and chkdsk
category: pc-care
tags: [disk, smart, smartctl, chkdsk, ssd, nvme, hardware]
summary: Read SMART health, wear and error counters for SSDs and HDDs, run chkdsk safely, and decide when a drive must be replaced.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Disk health with SMART and chkdsk

**Use when:** the PC freezes on file access, files go corrupt, the drive makes clicking sounds, or before trusting an old drive with backups.

## Quick start (Windows, read only)
```powershell
Get-PhysicalDisk | Select-Object FriendlyName, MediaType, BusType, HealthStatus, OperationalStatus,
  @{n='GB';e={[math]::Round($_.Size/1GB)}}
Get-PhysicalDisk | Get-StorageReliabilityCounter |
  Select-Object DeviceId, Temperature, Wear, PowerOnHours, ReadErrorsUncorrected, WriteErrorsUncorrected
Repair-Volume -DriveLetter C -Scan      # online scan, reports errors without fixing
```

## smartctl (all platforms)
```bash
# Windows: winget install smartmontools.smartmontools (ask first); run elevated
smartctl --scan
smartctl -H /dev/sda          # overall PASSED or FAILED
smartctl -a /dev/sda          # full attributes
smartctl -t short /dev/sda    # (ask first) 2 minute self-test, then check with -a
```
NVMe drives appear as `/dev/nvme0` on Linux and as `/dev/sdX` from `--scan` on Windows.

## Core moves
- Replace soon when any of these is true: SMART overall FAILED; HDD attributes 5 (Reallocated), 197 (Current Pending) or 198 (Offline Uncorrectable) above 0 and rising; NVMe `Percentage Used` above 90 percent or `Media and Data Integrity Errors` above 0; `Available Spare` below the threshold.
- Temperature: SSDs under 70 C under load, HDDs under 50 C. Higher means airflow problems.
- GUI for the user: CrystalDiskInfo (`winget install CrystalDewWorld.CrystalDiskInfo`, ask first) shows Good, Caution or Bad.
- Fix file system errors: `chkdsk D: /f` (ask first) on data drives. For C:, it schedules at next reboot. `/r` also scans for bad sectors and can take hours on HDDs; avoid `/r` on SSDs unless asked.
- Quick online fix without full reboot scan: `Repair-Volume -DriveLetter C -SpotFix` (ask first).
- macOS: `diskutil info disk0 | grep -i smart` and `diskutil verifyVolume /`. Linux: `sudo smartctl -a /dev/nvme0` and `sudo fsck -n /dev/sdb1` only on unmounted partitions.
- Back up first whenever any warning appears. A failing drive can die during a long scan.

## Pitfalls
- USB enclosures often hide SMART. Try `smartctl -d sat -a /dev/sdX` or connect the drive internally.
- Running `fsck` or `chkdsk /f` on a mounted, in-use volume can cause damage. Unmount or schedule at boot.
- Defragmenting SSDs is unnecessary; Windows runs TRIM instead (`Optimize-Volume -DriveLetter C -ReTrim -Verbose`, ask first).

## Done when
- [ ] Every drive has a health verdict (Healthy, Watch, Replace) with the numbers behind it.
- [ ] File system scan finished with no remaining errors, or a fix was scheduled with approval.
- [ ] A backup plan exists for any drive marked Watch or Replace.
