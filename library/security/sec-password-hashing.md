---
id: sec-password-hashing
title: Password Hashing: argon2id, bcrypt, PBKDF2
category: security
tags: [passwords, argon2, bcrypt, pbkdf2]
summary: Store passwords with argon2id, bcrypt or PBKDF2 at current OWASP parameters and rehash old hashes transparently on login.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Password Hashing: argon2id, bcrypt, PBKDF2

**Use when:** Storing user passwords, migrating away from MD5/SHA1/unsalted hashes, or choosing cost parameters.

## Quick start
```js
import argon2 from 'argon2';
const hash = await argon2.hash(pw, { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 });
const ok = await argon2.verify(hash, pw);
if (ok && argon2.needsRehash(hash, { memoryCost: 19456, timeCost: 2 })) await saveHash(await argon2.hash(pw));
```
```python
from argon2 import PasswordHasher          # pip install argon2-cffi (ask first)
ph = PasswordHasher(time_cost=2, memory_cost=19456, parallelism=1)
h = ph.hash(pw); ph.verify(h, pw)          # raises on mismatch
if ph.check_needs_rehash(h): h = ph.hash(pw)
```

## Core moves
- First choice argon2id: m=19456 KiB (19 MiB), t=2, p=1 (OWASP minimum); raise memory if the server allows.
- bcrypt: cost 12 or higher (min 10); it truncates input at 72 bytes, so reject longer passwords or pre-hash with HMAC.
- PBKDF2 only when FIPS is required: PBKDF2-HMAC-SHA256 with 600,000 iterations (SHA512: 210,000).
- Salts are automatic in these libraries; never use a fixed salt.
- Optional pepper: HMAC the password with a key from a secrets manager before hashing; store the key outside the DB.
- Tune so one hash takes about 250 to 500 ms on production hardware; benchmark with a quick loop.
- Migrate legacy MD5/SHA1 by wrapping: store `argon2(md5_hash)` now, then replace with `argon2(password)` at next login.
- .NET: `PasswordHasher<TUser>` in ASP.NET Identity (PBKDF2 100k+), or Konscious.Security.Cryptography for argon2.

## Pitfalls
- Plain SHA-256 even with salt is too fast; GPUs try billions per second.
- Comparing hashes with `==` leaks timing; the library `verify` is constant time.
- Huge memory costs on small containers cause OOM under login bursts; load test and rate limit.
- Logging the password or the request body on failed login.

## Done when
- [ ] Every stored password is argon2id, bcrypt (cost 12+) or PBKDF2 (600k+).
- [ ] Old hashes are upgraded on login via needsRehash.
- [ ] A single hash takes 250 ms or more on production hardware.
- [ ] No password appears in logs or error reports.
