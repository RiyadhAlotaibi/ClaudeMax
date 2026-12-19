---
id: sec-backups-restore-testing
title: Backups and Restore Testing
category: security
tags: [backups, restore, rpo-rto, databases]
summary: Set RPO and RTO, automate encrypted database and file backups, and prove them with scheduled restore tests that alert on failure.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Backups and Restore Testing

**Use when:** Any system with data you cannot lose: store databases, uploads, configs, or a home or office file server.

## Quick start
```bash
# PostgreSQL nightly logical backup, encrypted, to object storage (ask first before scheduling)
pg_dump -Fc -d shop | age -r "$AGE_PUBKEY" > /backup/shop_$(date +%F).dump.age
restic -r s3:s3.me-south-1.amazonaws.com/shop-backups backup /backup /var/www/uploads
restic -r s3:... forget --keep-daily 7 --keep-weekly 4 --keep-monthly 12 --prune
# Weekly restore test into a scratch database
age -d -i key.txt /backup/shop_latest.dump.age | pg_restore -d shop_restore_test --clean --if-exists
psql -d shop_restore_test -c "select count(*) from orders where created_at > now() - interval '2 days';"
```

## Core moves
- Define RPO (max data loss, e.g. 1 hour) and RTO (max downtime, e.g. 4 hours) per system; they drive the backup method.
- Databases: logical dumps nightly plus point-in-time recovery (WAL archiving, managed PITR, MySQL binlogs) for low RPO.
- Encrypt backups (age, restic built-in, KMS) and keep keys separate from the backup storage.
- Follow 3-2-1 with one immutable copy (sec-ransomware-readiness).
- Automate restore tests weekly: restore, run sanity queries (row counts, latest order date), and alert if they fail.
- Monitor the backup job itself: alert when the newest backup is older than 26 hours or smaller than 80 percent of the previous.
- Document the restore runbook step by step so someone other than the author can do it.
- Windows: `wbadmin start backup` or Veeam Agent; macOS: Time Machine plus an offsite copy.

## Pitfalls
- Backups succeed silently while being empty or corrupt; only a restore proves them.
- Forgetting secrets, env files and DNS/config needed to rebuild.
- Retention so short that a slow-detected corruption is already in every copy.
- Backup credentials with delete rights stored on the production server.

## Done when
- [ ] RPO and RTO are written per system.
- [ ] Automated restore test ran successfully in the last 7 days.
- [ ] Backup freshness and size alerts exist.
- [ ] A second person executed the restore runbook successfully.
