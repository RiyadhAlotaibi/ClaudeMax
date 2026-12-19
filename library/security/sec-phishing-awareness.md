---
id: sec-phishing-awareness
title: Phishing Awareness and Reporting
category: security
tags: [phishing, awareness, email-security, training]
summary: Teach staff to spot and report phishing with short checklists, a one-click report flow, safe simulations and technical mail filters.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Phishing Awareness and Reporting

**Use when:** Training a team or family to resist phishing and smishing, or setting up email defences and a reporting process.

## Quick start
```text
STOP checklist (print it, Arabic and English):
S  Sender: is the address exactly right? (riyadhshop.sa vs riyadhsh0p.sa)
T  Tone: urgent, threatening, prize, or "CEO needs gift cards now"?
O  Open nothing: hover links, check the real domain; do not open unexpected attachments.
P  Phone back on a known number before paying, changing bank details or sharing codes.
"لا تشارك رمز التحقق مع أي شخص، حتى لو قال إنه من البنك"
```

## Core moves
- Give one obvious report path: Outlook 'Report phishing' button or Gmail 'Report phishing', forwarding to `phishing@yourdomain`.
- Thank every reporter quickly, even for false alarms; speed of reporting matters more than perfect judgement.
- Run simulations only on your own organization with approval, monthly and short; teach at the moment of the click, never shame.
- Technical layers: DMARC reject (sec-dns-email-security), external sender banner, attachment sandboxing, block macros from the internet.
- Payment change rule: any change of supplier bank details needs a call-back on a known number and a second approver.
- MFA with phishing-resistant methods (passkeys, FIDO2 keys) defeats most credential phishing.
- Smishing and WhatsApp: banks and Absher never ask for OTP codes; teach that one rule hard.
- Track two metrics: report rate (goal above 70 percent) and click rate (goal under 5 percent).

## Pitfalls
- Annual one-hour training only; short monthly touches work better.
- Punishing clickers makes people hide mistakes; reward fast reporting.
- Simulations impersonating real banks or government services without legal approval.
- Ignoring executives and finance, the most targeted roles.

## Done when
- [ ] Every mailbox has a report button routed to a monitored inbox.
- [ ] STOP checklist is shared in Arabic and English.
- [ ] Payment-change verification rule is written and followed.
- [ ] Report rate and click rate are tracked monthly.
