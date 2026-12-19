---
id: ops-server-cron
title: Scheduled jobs with cron and systemd timers
category: devops
tags: [cron, systemd-timers, scheduled-tasks, flock, linux, windows-task-scheduler]
summary: Run scheduled jobs reliably with cron or systemd timers, locking, logging, UTC times, heartbeats and Windows Task Scheduler.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Scheduled jobs with cron and systemd timers

**Use when:** a server must run reports, cleanups, backups or syncs on a schedule.

## Quick start
```cron
# crontab -e   (ask first)
# m  h  dom mon dow  command
CRON_TZ=UTC
*/15 *  *   *   *    flock -n /tmp/sync.lock /srv/app/bin/sync.sh >> /var/log/sync.log 2>&1
0    3  *   *   *    /srv/app/bin/cleanup.sh && curl -fsS https://hc-ping.com/<uuid> >/dev/null
```
systemd timer version:
```ini
# /etc/systemd/system/report.service
[Service]
Type=oneshot
User=deploy
ExecStart=/srv/app/bin/report.sh

# /etc/systemd/system/report.timer
[Timer]
OnCalendar=*-*-* 05:00:00 UTC
Persistent=true
RandomizedDelaySec=120
[Install]
WantedBy=timers.target
```
```bash
systemctl enable --now report.timer       # (ask first)
systemctl list-timers
journalctl -u report.service --since today
```

## Core moves
- Check expressions at crontab.guru before saving.
- `flock -n` prevents overlapping runs when a job runs longer than its interval.
- Cron has a tiny `PATH`; use absolute paths or set `PATH=` at the top of the crontab.
- Redirect output to a log or the journal; silent jobs fail silently.
- Prefer systemd timers for catch-up after downtime (`Persistent=true`), logs in journald and resource limits.
- Add a heartbeat ping (Healthchecks.io, Better Stack) after success so a missed run alerts you.
- Windows: `schtasks /Create /SC DAILY /ST 03:00 /TN "Cleanup" /TR "powershell -File C:\jobs\cleanup.ps1" /RU SYSTEM` (ask first).
- In containers or PaaS use the platform scheduler: Kubernetes CronJob, Cloud Scheduler, GitHub Actions `schedule`.

## Pitfalls
- `%` must be escaped as `\%` inside crontab lines (common with `date +%F`).
- Server timezone changes shift every job; pin UTC.
- Jobs that are not idempotent double-charge or double-send when retried; make them safe to rerun.
- GitHub Actions schedules can be delayed by 10 to 30 minutes and pause on inactive repos.

## Done when
- [ ] Each job has locking, logging and an absolute path.
- [ ] Schedules are in UTC and documented.
- [ ] Missed or failed runs trigger an alert.
- [ ] Jobs are safe to run twice.
