---
id: ops-dns-domains
title: DNS and domain setup
category: devops
tags: [dns, domains, a-record, cname, mx, spf, dkim, dmarc, ttl]
summary: Point domains at hosting and email correctly with A, AAAA, CNAME, MX, TXT, SPF, DKIM and DMARC, and verify with dig.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# DNS and domain setup

**Use when:** connecting a domain to a host, moving DNS to Cloudflare, setting up email, or debugging "site not found".

## Quick start
| Type | Name | Value | Purpose |
| --- | --- | --- | --- |
| A | @ | 203.0.113.10 | apex to server IPv4 |
| AAAA | @ | 2001:db8::10 | apex to server IPv6 |
| CNAME | www | example.com. | www alias |
| MX | @ | 10 mx1.mailhost.com. | email |
| TXT | @ | v=spf1 include:_spf.google.com ~all | SPF |
| TXT | _dmarc | v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com | DMARC |
| CAA | @ | 0 issue "letsencrypt.org" | who may issue certs |

```bash
dig +short example.com A
dig +short www.example.com CNAME
dig +short example.com MX
dig @1.1.1.1 example.com TXT
nslookup example.com 8.8.8.8          # Windows
```

## Core moves
- Lower TTL to 300 seconds a day before a migration, switch records, then raise back to 3600.
- Apex cannot be a CNAME in standard DNS; use A records or provider flattening (Cloudflare, ALIAS records).
- Moving DNS hosting means changing nameservers at the registrar; propagation can take up to 48 hours.
- Email needs SPF (one record only), DKIM (key from the mail provider) and DMARC. Start DMARC at `p=none`, move to `quarantine` after reports look clean.
- Add CAA records so only your chosen certificate authority can issue certificates.
- Enable DNSSEC at the DNS host and add the DS record at the registrar.
- Turn on registrar lock and auto renew; expired domains get sniped.

## Pitfalls
- Two SPF TXT records make SPF fail; merge includes into one record.
- Cloudflare orange cloud hides the origin IP but breaks non-HTTP services (SSH, mail); use grey cloud for those.
- Old AAAA record pointing to a dead IPv6 makes the site fail for some users only.
- Dangling CNAME to a deleted service (Heroku, S3, GitHub Pages) allows subdomain takeover; delete unused records.

## Done when
- [ ] `dig` returns the expected records from a public resolver.
- [ ] Apex and www both load and one redirects to the other.
- [ ] SPF, DKIM and DMARC pass (check a test mail's headers).
- [ ] No dangling records point to services you no longer use.
