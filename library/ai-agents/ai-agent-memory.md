---
id: ai-agent-memory
title: Memory for agents
category: ai-agents
tags: [memory, context, compaction, profiles, persistence]
summary: Give agents useful memory: per-user profiles, project notes, compaction for long runs, and rules for what never to store.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Memory for agents

**Use when:** an assistant must remember across sessions (customer preferences, project decisions) or a long run outgrows the context window.

## Quick start
```
memory/
  users/riyadh.md        # preferences, style, recurring tasks
  users/tamim.md         # separate person, separate file
  projects/riyadhshop.md # decisions with dates
```
```python
tools = [{"type": "memory_20250818", "name": "memory"}]   # Claude reads and writes files under /memories
# Your backend maps /memories to memory/users/<current_user>/ and enforces that root.
```
For very long runs: server-side compaction (beta `compact-2026-01-12`) and append the full `response.content` each turn.

## Core moves
- Three layers: working context (this conversation), episodic notes (what happened), semantic profile (stable facts).
- Separate memory per person. On a shared machine, key by who is speaking and never mix folders.
- Write memory as short dated facts: "2026-12-01: prefers gold and emerald palettes, Arabic first."
- Read at session start, write at decision points, not every turn.
- Expire or review: a monthly pass that merges duplicates and deletes stale facts.
- Compaction or context editing (`clear_tool_uses_20250919`) for long tool loops; keep your own copy of history.

## Pitfalls
- Storing secrets, card numbers, health data or other people's private info. Never.
- One global memory file for every user; it leaks between people.
- Memory that contradicts itself. Newer dated facts must replace older ones.
- Letting retrieved memory override the current user's explicit request.

## Done when
- [ ] Each user has an isolated memory root enforced in code.
- [ ] A forbidden-data filter runs before writes.
- [ ] Memory entries are dated and deduplicated.
- [ ] A user can view and delete their memory.
