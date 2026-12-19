---
id: sec-nca-ecc-controls
title: NCA Essential Cybersecurity Controls (ECC)
category: security
tags: [nca, ecc, saudi, compliance]
summary: Map the Saudi NCA Essential Cybersecurity Controls to concrete technical tasks and evidence for a gap assessment.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# NCA Essential Cybersecurity Controls (ECC)

**Use when:** An organization in Saudi Arabia (government, critical sector or their suppliers) must comply with NCA ECC, or wants a solid control baseline.

## Quick start
```text
ECC main domains -> example evidence to collect
1 Governance        -> approved cybersecurity strategy, policies, roles, risk register, awareness plan
2 Defence           -> asset inventory, IAM with MFA, hardening baselines, patch reports, email and web
                       protection, network segmentation, encryption standard, backups, VA/PT reports,
                       logging and SIEM, incident management, physical security, web app protection
3 Resilience        -> business continuity plans that cover cybersecurity
4 Third-party/cloud -> supplier security requirements, cloud hosting and data location controls
5 ICS               -> OT security controls where industrial systems exist
```

## Core moves
- Get the current ECC document from nca.gov.sa; it is published in Arabic and English with numbered subcontrols.
- Build a spreadsheet: control id, requirement, owner, current state (Implemented/Partial/Missing), evidence link, target date.
- Technical quick wins usually cover many controls: MFA for remote and privileged access, central logging, patch SLAs, EDR, backups with restore tests.
- Asset inventory first; many controls depend on knowing systems, owners and data classification.
- Use related playbooks as implementation guides: sec-windows-hardening, sec-linux-server-hardening, sec-incident-response-runbook, sec-ransomware-readiness.
- Check sector-specific add-ons: CCC for cloud, CSCC for critical systems, DCC for data, OTCC for OT.
- Plan periodic reviews: ECC expects controls to be reviewed and tested regularly, not set once.
- Treat this as an engineering map; the official text and your compliance team decide applicability.

## Pitfalls
- Writing policies with no technical implementation or evidence.
- Treating compliance as a one-time project before an audit.
- Ignoring data hosting location requirements for government data.
- Using an outdated ECC version; NCA updates the framework.

## Done when
- [ ] A control matrix with owners and evidence exists for every ECC subcontrol in scope.
- [ ] MFA, logging, patching and backups are implemented with evidence.
- [ ] Gaps have dated remediation plans.
- [ ] A review cadence is scheduled.
