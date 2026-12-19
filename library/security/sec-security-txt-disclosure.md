---
id: sec-security-txt-disclosure
title: security.txt and Vulnerability Disclosure
category: security
tags: [security-txt, vdp, disclosure, bug-bounty]
summary: Publish /.well-known/security.txt and a vulnerability disclosure policy so researchers can report issues safely, then triage them.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# security.txt and Vulnerability Disclosure

**Use when:** Launching a public site or product and you need a clear, legal way for people to report security bugs to you.

## Quick start
```text
# https://example.sa/.well-known/security.txt  (RFC 9116)
Contact: mailto:security@example.sa
Contact: https://example.sa/security/report
Expires: 2027-12-31T23:59:59.000Z
Encryption: https://example.sa/.well-known/pgp-key.txt
Preferred-Languages: ar, en
Policy: https://example.sa/security/policy
Acknowledgments: https://example.sa/security/thanks
Canonical: https://example.sa/.well-known/security.txt
```

## Core moves
- `Contact` and `Expires` are required; keep `Expires` under one year out and renew it on a calendar reminder.
- Serve as `text/plain` over HTTPS at `/.well-known/security.txt`; optionally sign with PGP (`gpg --clearsign`).
- Policy page states scope (domains in and out), safe harbour for good-faith research, what not to do (no DoS, no data access beyond proof, no social engineering), and response timelines.
- Response targets: acknowledge within 3 business days, triage within 10, fix Critical within 30 days.
- Use a dedicated mailbox monitored by at least two people, or a platform form with tracking.
- Credit reporters on an acknowledgments page with their permission.
- Severity with CVSS 4.0 so priorities are consistent.

## Pitfalls
- An expired `Expires` date tells researchers nobody is home.
- Threatening reporters legally; it stops future reports and damages trust.
- Contact address that bounces or lands in a shared inbox no one reads.
- Promising bounties you cannot pay; start with a no-bounty VDP.

## Done when
- [ ] `curl -s https://example.sa/.well-known/security.txt` returns valid content with a future Expires.
- [ ] Disclosure policy page is live in Arabic and English.
- [ ] Security inbox is monitored with response SLAs.
- [ ] A test report was sent and triaged end to end.
