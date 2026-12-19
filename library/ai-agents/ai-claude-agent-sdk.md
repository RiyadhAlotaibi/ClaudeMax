---
id: ai-claude-agent-sdk
title: Claude Agent SDK
category: ai-agents
tags: [claude, agent-sdk, agents, claude-code, automation]
summary: Run the Claude Code harness as a library with built-in file, shell and web tools, permissions, hooks and subagents.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Claude Agent SDK

**Use when:** you want a coding or filesystem agent on your own machine or server (repo maintenance bot, report generator) without writing the tool loop.

## Quick start
```bash
pip install claude-agent-sdk                 # (ask first)
npm i @anthropic-ai/claude-agent-sdk         # (ask first)
```
```python
import anyio
from claude_agent_sdk import query, ClaudeAgentOptions

async def main():
    opts = ClaudeAgentOptions(
        allowed_tools=["Read", "Grep", "Glob"],     # read-only first
        cwd="./riyadhshop",
        system_prompt="You audit this repo for missing alt text and report file:line.",
        max_turns=20,
    )
    async for msg in query(prompt="Audit images in templates/", options=opts):
        print(msg)

anyio.run(main)
```
Check exact option names against the docs at code.claude.com/docs/en/agent-sdk before shipping.

## Core moves
- Agent SDK is Claude Code packaged as a library: Read, Write, Edit, Bash, Glob, Grep, WebSearch, WebFetch, MCP, subagents, hooks.
- It is harness only: you host it. For hosted loops and sandboxes, use Managed Agents.
- Not the same as the API Tool Runner, which loops only over tools you define.
- Start with read-only tools, then add Edit, then Bash behind a permission mode.
- Use hooks (PreToolUse) to block paths like `.env` and commands like `rm -rf`.
- Set `max_turns` and log every tool call for audit.
- Pass project rules via `CLAUDE.md` in `cwd` so humans and the agent share one source.

## Pitfalls
- Giving `Bash` with bypass permissions on a laptop with real credentials.
- Running in your home directory; always set `cwd` to the project.
- Expecting it to remember across runs. Persist state in files or a DB.
- Mixing it up with `anthropic` SDK code; they are separate packages.

## Done when
- [ ] Agent runs headless in CI or a cron with a fixed `cwd`.
- [ ] Tool allowlist and a deny hook are in place.
- [ ] Transcript or tool log is saved per run.
- [ ] A human reviews diffs before merge.
