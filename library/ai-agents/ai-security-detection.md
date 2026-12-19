---
id: ai-security-detection
title: AI for security detection
category: ai-agents
tags: [security, detection, logs, siem, llm-triage, defensive]
summary: Use ML and LLMs defensively to triage logs, flag suspicious logins and summarize alerts, with humans owning every response.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AI for security detection

**Use when:** you own a site or server and want faster detection and triage of suspicious activity in your own logs. Defensive use only.

## Quick start
```python
# 1 features per IP per 10 min from your own nginx logs
feats = logs.groupby(["ip", pd.Grouper(key="ts", freq="10min")]).agg(
    reqs=("path", "size"), errors=("status", lambda s: (s >= 400).mean()),
    login_posts=("path", lambda p: (p == "/login").sum()), uniq_paths=("path", "nunique"))
# 2 score
feats["suspicious"] = (feats.login_posts > 20) | (feats.errors > 0.6) & (feats.reqs > 100)
# 3 LLM triage summary for the human
summary = client.messages.create(model="claude-opus-5-5", max_tokens=2000, messages=[{"role": "user",
  "content": f"Summarize these flagged events for an on-call engineer. List likely cause, evidence, and safe next steps.\n{flagged.to_csv()}"}])
```

## Core moves
- Rules first for known patterns (brute-force logins, path scanning for `/wp-admin` on a non-WordPress site), ML for unknowns.
- Baseline per endpoint and hour; flag deviations, not absolute numbers.
- Use LLMs to summarize and explain alerts, map to MITRE ATT&CK tactics, and draft runbook steps. Humans decide.
- Treat log content as untrusted input to the LLM; attackers can plant text in user agents.
- Redact tokens, cookies and personal data before sending logs anywhere.
- Measure: time to triage, alert precision, missed incidents found in post-mortems.

## Pitfalls
- Auto-blocking on an LLM verdict. Use code rules with rate limits and human review.
- Sending raw logs with session cookies to a third party.
- Detection with no response plan. Pair each alert type with a runbook.
- Testing detections against systems you do not own. Use your own staging environment.

## Done when
- [ ] Top 5 attack patterns have rules and tests on your own logs.
- [ ] LLM summaries are labeled advisory and reviewed by a human.
- [ ] Sensitive fields are redacted before analysis.
- [ ] Each alert links to a runbook.
