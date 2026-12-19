---
id: sec-dns-email-security
title: DNS Security: DNSSEC, CAA, SPF, DKIM, DMARC
category: security
tags: [dns, dmarc, spf, dnssec]
summary: Lock down a domain with DNSSEC, CAA, SPF, DKIM and DMARC so nobody can spoof its email or get certificates for it.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# DNS Security: DNSSEC, CAA, SPF, DKIM, DMARC

**Use when:** Launching a domain, sending email from it, or receiving spoofed mail that pretends to be your brand.

## Quick start
```dns
example.sa.        TXT   "v=spf1 include:_spf.google.com include:sendgrid.net -all"
_dmarc.example.sa. TXT   "v=DMARC1; p=none; rua=mailto:dmarc@example.sa; adkim=s; aspf=s; pct=100"
example.sa.        CAA   0 issue "letsencrypt.org"
example.sa.        CAA   0 iodef "mailto:security@example.sa"
google._domainkey.example.sa. TXT "v=DKIM1; k=rsa; p=MIIBIjANBg..."
```
```bash
dig +short TXT example.sa; dig +short TXT _dmarc.example.sa; dig +short CAA example.sa
dig +dnssec example.sa SOA | grep -E "RRSIG|flags"     # ad flag = validated
```

## Core moves
- SPF: list every sender (Google Workspace, Microsoft 365, SendGrid, Salla notifications), end with `-all`, stay under 10 DNS lookups.
- DKIM: enable in each sending service with 2048-bit keys and publish the selector records they give you.
- DMARC rollout: `p=none` with `rua` reports for 2 to 4 weeks, fix legitimate senders, then `p=quarantine`, then `p=reject`.
- Parking domains that never send mail: `v=spf1 -all` and `v=DMARC1; p=reject;` plus a null MX `0 .`.
- CAA records limit which CAs may issue certificates for the domain.
- Enable DNSSEC at the registrar and DNS host (Cloudflare: one click, then add the DS record at the registrar).
- Turn on registrar lock and MFA on the registrar account; domain hijack beats every other control.
- Use MTA-STS and TLS-RPT for inbound mail transport security.

## Pitfalls
- Two SPF records on one name: both become invalid; merge into one.
- `~all` softfail left forever; move to `-all` once DMARC reports are clean.
- Dangling CNAMEs to deleted cloud resources enable subdomain takeover; audit records quarterly.
- DNSSEC DS mismatch after changing DNS provider takes the domain offline; remove DS first, migrate, then re-add.

## Done when
- [ ] SPF passes with one record and under 10 lookups.
- [ ] DKIM signs all outgoing mail (check headers: `dkim=pass`).
- [ ] DMARC is at `p=quarantine` or `p=reject` with reports flowing.
- [ ] CAA and DNSSEC are live; registrar has lock and MFA.
