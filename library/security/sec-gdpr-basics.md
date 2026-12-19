---
id: sec-gdpr-basics
title: GDPR Basics for Developers
category: security
tags: [gdpr, privacy, consent, eu]
summary: Meet core GDPR engineering duties: lawful basis, consent banners that work, data subject rights, DPAs, transfers and 72-hour breach notice.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GDPR Basics for Developers

**Use when:** An app or store has users in the EU or UK, or sells to them, and you need the developer-side GDPR checklist.

## Quick start
```js
// Consent-gated loading: nothing non-essential runs before opt-in
const consent = JSON.parse(localStorage.getItem('consent') || '{}');
if (consent.analytics === true) {
  const s = document.createElement('script');
  s.src = 'https://plausible.io/js/script.js'; s.defer = true; s.dataset.domain = 'example.com';
  document.head.appendChild(s);
}
// Banner: "Accept all" and "Reject all" equally prominent, plus per-category toggles
```

## Core moves
- Six lawful bases: consent, contract, legal obligation, vital interests, public task, legitimate interests; record which one each processing uses.
- Cookie consent (ePrivacy): non-essential cookies and trackers load only after opt-in; reject must be as easy as accept.
- Rights to implement: access, rectification, erasure, restriction, portability (machine-readable export), objection; answer within one month.
- Sign a Data Processing Agreement with every processor (hosting, email, analytics).
- Transfers out of the EEA need a mechanism: adequacy decision, EU-US Data Privacy Framework certification, or SCCs.
- Report qualifying breaches to the supervisory authority within 72 hours.
- Privacy by design: minimization, pseudonymization, retention limits (sec-privacy-pii-handling).
- Do a DPIA for high-risk processing (large-scale sensitive data, systematic monitoring).

## Pitfalls
- Cookie walls and pre-ticked boxes are not valid consent.
- Loading Google Fonts, analytics or pixels before consent sends IPs to third parties; self-host fonts.
- Keeping data 'just in case' with no retention period.
- Deleting a user from the app but not from the email tool and data warehouse.

## Done when
- [ ] Lawful basis recorded per processing activity.
- [ ] Consent banner blocks trackers until opt-in and is logged.
- [ ] Export and erasure flows work across all systems.
- [ ] DPAs are signed with all processors.
