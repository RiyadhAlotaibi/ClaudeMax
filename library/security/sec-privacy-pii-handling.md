---
id: sec-privacy-pii-handling
title: Privacy and PII Handling in Code
category: security
tags: [privacy, pii, encryption, data-minimization]
summary: Minimize, classify, encrypt, mask and delete personal data in apps and logs, with retention jobs and data subject request support.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Privacy and PII Handling in Code

**Use when:** An app stores names, phone numbers, national ids, addresses, health or payment data, or you are preparing for a privacy review.

## Quick start
```python
# Field-level encryption for high-risk PII (cryptography, Fernet = AES-128-CBC + HMAC)
from cryptography.fernet import Fernet
f = Fernet(KEY_FROM_SECRETS_MANAGER)
row.national_id_enc = f.encrypt(national_id.encode())
row.national_id_last4 = national_id[-4:]          # for display and support lookups
# Masking helper for logs and UI
def mask_phone(p: str) -> str:  # +966512345678 -> +9665******78
    return p[:5] + "*" * (len(p) - 7) + p[-2:]
```

## Core moves
- Inventory: a data map table listing each PII field, purpose, legal basis, where stored, who accesses, retention.
- Collect less: do you need the birth date or only 'over 18'? Full national id or last 4?
- Classify fields (Public, Internal, Confidential, Restricted) and apply controls by class.
- Encrypt at rest (disk/DB) for all, plus field-level encryption for Restricted data such as national ids and health data.
- Mask in UIs and logs; use logger redaction (sec-owasp-logging-failures) and never send PII to analytics or error tools.
- Retention jobs: e.g. delete abandoned carts after 90 days, anonymize closed accounts after the legal period, run nightly and log counts.
- Support data subject rights: export (JSON/CSV) and delete per user, tested by a script.
- Use pseudonymous ids in analytics and test data; never copy production PII into staging.

## Pitfalls
- Backups keep deleted data; document backup retention and expiry.
- Free-text fields (notes, chat) collect PII you did not plan for; include them in the data map.
- Third-party scripts (pixels, chat widgets) receive PII through URLs and forms; audit what they get.
- Hashing phone numbers is not anonymization; the space is small enough to brute force.

## Done when
- [ ] A data map lists every PII field with purpose and retention.
- [ ] Restricted fields are encrypted at field level with keys in a secrets manager.
- [ ] Logs and analytics contain no raw PII.
- [ ] Export and delete-my-data flows work end to end.
