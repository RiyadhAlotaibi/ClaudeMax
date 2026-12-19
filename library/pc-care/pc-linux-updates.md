---
id: pc-linux-updates
title: Linux updates with apt, dnf and pacman
category: pc-care
tags: [linux, apt, dnf, pacman, flatpak, snap, updates]
summary: Update Debian, Ubuntu, Fedora and Arch systems correctly, including Flatpak and Snap, and detect when a reboot is required.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Linux updates with apt, dnf and pacman

**Use when:** a Linux desktop, WSL distro or server needs patches, or the user asks "update everything".

## Quick start
Detect the family first: `cat /etc/os-release`.
```bash
# Debian, Ubuntu, Mint, WSL Ubuntu
sudo apt update                      # refresh lists (ask first: needs sudo)
apt list --upgradable
sudo apt upgrade -y                  # (ask first)
sudo apt full-upgrade                # (ask first) allows removals for dependency changes
sudo apt autoremove --purge          # (ask first)
[ -f /var/run/reboot-required ] && cat /var/run/reboot-required.pkgs

# Fedora, RHEL, Alma, Rocky
sudo dnf check-update
sudo dnf upgrade --refresh           # (ask first)
sudo dnf needs-restarting -r         # exit 1 means reboot needed (dnf-plugins-core)

# Arch, Manjaro, EndeavourOS
checkupdates                         # from pacman-contrib, safe preview
sudo pacman -Syu                     # (ask first) always a full upgrade
```

## Core moves
- Universal formats: `flatpak update` (ask first) and `sudo snap refresh` (ask first); list with `flatpak remote-ls --updates` and `snap refresh --list`.
- Read what `apt full-upgrade` wants to remove before confirming. Removals of `ubuntu-desktop` or kernel packages you use mean stop.
- Automatic security patches on Ubuntu: `sudo apt install unattended-upgrades` then `sudo dpkg-reconfigure -plow unattended-upgrades` (ask first).
- Fedora automatic: `sudo dnf install dnf-automatic` and `sudo systemctl enable --now dnf-automatic.timer` (ask first).
- Arch: read https://archlinux.org/news/ before `-Syu` when the update touches the kernel, glibc or GPU drivers.
- Services needing restart after library updates: `sudo needrestart -r l` on Debian family.
- Release upgrades (`do-release-upgrade`, `dnf system-upgrade`) are a separate, planned task with a backup first.

## Pitfalls
- `pacman -Sy <pkg>` without `-u` creates a partial upgrade that breaks Arch. Always `-Syu`.
- A held lock (`Could not get lock /var/lib/dpkg/lock-frontend`) usually means another update is running. Wait, do not delete the lock file.
- Mixing PPAs or third-party repos causes held packages. Check with `apt-mark showhold` and `apt policy <pkg>`.
- On servers, updating during business hours restarts services. Schedule it.

## Done when
- [ ] The package manager reports no pending upgrades.
- [ ] Flatpak and Snap (when used) are refreshed.
- [ ] Reboot or service-restart needs were reported to the user.
- [ ] No unexpected package removals happened.
