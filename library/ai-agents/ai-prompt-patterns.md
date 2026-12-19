---
id: ai-prompt-patterns
title: Prompt engineering patterns
category: ai-agents
tags: [prompting, few-shot, xml, chaining, instructions]
summary: Reusable prompt patterns that work on current Claude models: context first, XML structure, examples, chaining and self-check.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Prompt engineering patterns

**Use when:** outputs are vague, inconsistent or off-format and you want a repeatable fix rather than random rewording.

## Quick start
```text
<role>You write product descriptions for a Saudi perfume store.</role>
<audience>Shoppers on mobile in Riyadh and Jeddah, mostly 20 to 40.</audience>
<product>{json}</product>
<examples>
<example>Oud Cambodi: "دخانية عميقة، تدوم على الشماغ يومين." (smoky, deep, lasts 2 days on a shemagh)</example>
</examples>
<task>Write 3 lines in Arabic and 3 in English. Mention longevity and one occasion.</task>
<format>Return JSON: {"ar": [..], "en": [..]}</format>
```

## Core moves
- Context beats commands: who reads it, why it matters, what good looks like.
- Use XML tags to separate instructions, data and examples. Refer to tags by name in the task.
- 2 to 5 diverse examples fix format and tone faster than paragraphs of rules. Vary them so the model does not copy one.
- Put long documents at the top, the question at the bottom.
- Chain hard tasks: extract -> analyze -> write, each its own call with a checkable output.
- Ask for a self-check step against explicit criteria ("verify every price appears in the product JSON").
- Say what to do, not only what to avoid ("write in short sentences" beats "don't be verbose").
- Specify length in units the model can count: "3 bullets", "under 60 words".

## Pitfalls
- ALL CAPS and threats. Current models follow calm, reasoned instructions better.
- One example only; the model clones its length and structure.
- Hidden assumptions ("make it on-brand") without saying what the brand is.
- Editing five things at once, then not knowing which change helped. Change one, run the eval.

## Done when
- [ ] Prompt has clear role, context, task, format sections.
- [ ] Examples cover at least two different cases.
- [ ] Output passes the format check on 20 of 20 test inputs.
- [ ] The prompt is versioned with its eval score.
