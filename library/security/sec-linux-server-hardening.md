---
id: sec-linux-server-hardening
title: Linux Server Hardening: SSH, ufw, fail2ban
category: security
tags: [linux, ssh, ufw, fail2ban]
summary: Harden a fresh Ubuntu or Debian server: key-only SSH, ufw default deny, fail2ban, unattended upgrades and minimal services.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Linux Server Hardening: SSH, ufw, fail2ban

**Use when:** A new VPS or server goes online, or an existing one has password SSH, open ports or no automatic security updates.

## Quick start
```bash
# /etc/ssh/sshd_config.d/99-hardening.conf
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AllowUsers deploy
MaxAuthTries 3
X11Forwarding no
# apply (ask first), keep a second session open while testing
sudo sshd -t && sudo systemctl reload ssh
sudo ufw default deny incoming && sudo ufw default allow outgoing
sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw enable
sudo apt install fail2ban unattended-upgrades && sudo dpkg-reconfigure -plow unattended-upgrades
```

## Core moves
- Create a sudo user with an ed25519 key (`ssh-keygen -t ed25519`) before disabling root and passwords.
- fail2ban: `/etc/fail2ban/jail.local` with `[sshd] enabled = true, maxretry = 4, bantime = 1h, findtime = 10m`; add `recidive` jail for repeat offenders.
- List listening services and remove the unneeded: `sudo ss -tulpn`.
- Bind databases to localhost or a private network, never 0.0.0.0 (`bind-address = 127.0.0.1`).
- Unattended security upgrades on; reboot window for kernel updates (`needrestart`, `Unattended-Upgrade::Automatic-Reboot-Time "04:00"`).
- Kernel sysctl: `net.ipv4.conf.all.rp_filter=1`, `net.ipv4.tcp_syncookies=1`, `kernel.kptr_restrict=2`.
- Audit with Lynis: `sudo lynis audit system` and work through the suggestions.
- Docker note: published container ports bypass ufw; bind them to `127.0.0.1:8080:8080` or use `DOCKER-USER` chain rules.

## Pitfalls
- Locking yourself out: always test the new SSH config from a second session before closing the first.
- Moving SSH to a non-standard port is noise reduction only; key auth is the real control.
- Forgetting the cloud provider firewall or security group; configure both layers.
- Keeping the provider's default root password login enabled in cloud-init.

## Done when
- [ ] SSH accepts keys only, no root login.
- [ ] `ufw status verbose` shows default deny incoming and only needed ports.
- [ ] fail2ban is banning failed SSH attempts (`fail2ban-client status sshd`).
- [ ] Unattended upgrades are active and Lynis hardening index is 75 or higher.
