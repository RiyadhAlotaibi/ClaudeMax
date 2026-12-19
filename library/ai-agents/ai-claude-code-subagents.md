---
id: ai-claude-code-subagents
title: Claude Code subagents and parallel work
category: ai-agents
tags: [claude-code, subagents, parallel, delegation, agents]
summary: Define subagents with focused prompts and tools, and fan out independent work in parallel without losing quality.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Claude Code subagents and parallel work

**Use when:** a task splits into independent parts (audit 6 folders, write 40 product pages, review security and performance separately) or exploration would flood the main context.

## Quick start
`.claude/agents/security-reviewer.md`:
```markdown
---
name: security-reviewer
description: Reviews diffs for injection, XSS, auth and secret leaks. Use after backend or form changes.
tools: Read, Grep, Glob
model: sonnet
---
You review code defensively. Report each finding as file:line, risk, fix. No edits.
```
Then in a session: "Use the security-reviewer subagent on the checkout diff while you keep working on the UI."

## Core moves
- A subagent gets only its prompt: brief it like a new colleague (goal, files, what is ruled out, output format).
- Fan out only independent work. Shared files edited by two agents cause conflicts.
- Give read-only tools to reviewers and explorers; give Edit only to builders with a narrow scope.
- Use a cheaper model for reading-heavy workers, the main model for synthesis and verification.
- Ask workers for compact results (lists, paths, counts), not file dumps.
- Verify worker output yourself before reporting it as done. Workers can be confidently wrong.
- Use git worktrees for parallel builders so each has its own checkout.

## Pitfalls
- Spawning agents for a 3-command task. Overhead beats the gain.
- Handing a worker your hypothesis; it tends to confirm it. Give the evidence, ask for a verdict.
- Two agents writing the same file. Split by file or folder.
- Forgetting that worker summaries drop detail. Ask for exact paths and line numbers.

## Done when
- [ ] Each subagent file has a sharp description and minimal tools.
- [ ] Parallel tasks touch disjoint files.
- [ ] Results were spot-checked before merge.
- [ ] Total time beat the sequential baseline.
