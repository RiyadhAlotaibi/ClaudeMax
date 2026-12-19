---
id: ai-llm-evals
title: Evaluating LLM apps
category: ai-agents
tags: [evals, golden-set, llm-as-judge, testing, quality]
summary: Measure an LLM feature with a golden set, code graders and calibrated LLM-as-judge, and gate prompt or model changes on it.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Evaluating LLM apps

**Use when:** you change a prompt, model, effort or retrieval setting and need to know whether it got better or worse.

## Quick start
```python
import json, statistics
cases = [json.loads(l) for l in open("evals/support.jsonl", encoding="utf-8")]
# {"input": "...", "expect_intent": "return", "must_include": ["7 days"]}

def grade(case, out):
    s = 0
    s += out.intent == case["expect_intent"]
    s += all(k in out.reply for k in case.get("must_include", []))
    return s / 2

scores = [grade(c, run_app(c["input"])) for c in cases]
print("mean", round(statistics.mean(scores), 3), "n", len(scores))
```

## Core moves
- Start with 30 to 100 real cases from logs, not invented ones. Include Arabic dialect, typos, angry customers, edge cases.
- Prefer code graders (exact label, regex, JSON valid, contains fact). Use LLM-as-judge only for tone and helpfulness.
- Judge prompt: a rubric with 3 to 5 binary criteria, ask for a reason first, then pass or fail per criterion.
- Calibrate the judge: grade 30 cases by hand, require 85 percent or more agreement before trusting it.
- Use a different or stronger model as the judge than the one being tested where possible.
- Split train and test: tune on one half, report on the other.
- Run the eval in CI on every prompt change; fail the build on a drop over 3 points.

## Pitfalls
- Tiny sets (10 cases) where one flip swings the score 10 percent.
- Judges that prefer longer answers. Add "length is not quality" and check correlation with length.
- Overfitting the prompt to the golden set. Keep a held-out set.
- Ignoring cost and latency. Track them next to the quality score.

## Done when
- [ ] Golden set is versioned in `evals/` with at least 50 cases.
- [ ] Judge agreement with humans measured and recorded.
- [ ] CI shows score, cost and p95 latency per run.
- [ ] Every shipped prompt change has a before and after number.
