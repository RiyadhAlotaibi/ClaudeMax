---
id: ops-backups-automation
title: Automated backups that restore
category: devops
tags: [backups, pg_dump, restic, rclone, s3, restore-test, 3-2-1]
summary: Automate encrypted database and file backups off-site with restic or pg_dump, retention rules and monthly restore tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Automated backups that restore

**Use when:** a production database, uploads folder or server has no tested off-site backup.

## Quick start
```bash
#!/usr/bin/env bash
# /usr/local/bin/backup-db.sh
set -euo pipefail
STAMP=$(date -u +%Y%m%dT%H%M%SZ)
pg_dump --format=custom --no-owner "$DATABASE_URL" > /var/backups/db-$STAMP.dump
restic backup /var/backups /srv/app/uploads --tag nightly
restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 12 --prune
find /var/backups -name 'db-*.dump' -mtime +2 -delete
curl -fsS https://hc-ping.com/<uuid> > /dev/null       # heartbeat on success
```
```bash
export RESTIC_REPOSITORY=s3:s3.amazonaws.com/acme-backups
export RESTIC_PASSWORD_FILE=/root/.restic-pass
restic init                                            # once (ask first)
echo "15 2 * * * root /usr/local/bin/backup-db.sh" > /etc/cron.d/backup   # (ask first)
```
Restore test:
```bash
restic restore latest --target /tmp/restore            # (ask first)
pg_restore --clean --if-exists -d "$STAGING_DB_URL" /tmp/restore/var/backups/db-*.dump   # (ask first)
```

## Core moves
- 3-2-1 rule: 3 copies, 2 different media, 1 off-site (another provider or region).
- Encrypt backups (restic encrypts by default); store the password in a password manager, not only on the server.
- Use object storage with versioning or object lock so ransomware or a bad script cannot delete history.
- Database: `pg_dump -Fc` for Postgres, `mysqldump --single-transaction` for MySQL, or managed point-in-time recovery.
- Define RPO (how much data you can lose, for example 24 h) and RTO (how fast you must be back, for example 2 h).
- Restore monthly into staging and record how long it took.
- Alert on missing heartbeats, not just on failed exit codes.

## Pitfalls
- Backups on the same disk or server are not backups.
- A backup never restored is a guess. Most failures show up only at restore time.
- Dumping a live MySQL without `--single-transaction` gives an inconsistent copy.
- Retention with no limit fills the bucket and the bill.

## Done when
- [ ] Nightly encrypted backups land off-site.
- [ ] Retention policy is applied automatically.
- [ ] A restore was tested this month and its duration is documented.
- [ ] A missed backup triggers an alert.
