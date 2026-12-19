---
id: ai-claude-code-hooks
title: Claude Code hooks
category: ai-agents
tags: [claude-code, hooks, automation, guardrails, settings-json]
summary: Run your own scripts on Claude Code events to block risky commands, auto-format edits, log activity and notify you.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Claude Code hooks

**Use when:** something must happen every time, not when Claude remembers: format after edits, block `.env` reads, ping you when a long task ends.

## Quick start
`.claude/settings.json` (ask first, this changes project configuration):
```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Bash",
        "hooks": [{ "type": "command", "command": "node .claude/hooks/block-danger.mjs" }] }
    ],
    "PostToolUse": [
      { "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npx prettier --write \"$CLAUDE_FILE_PATHS\"" }] }
    ]
  }
}
```
```js
// .claude/hooks/block-danger.mjs  reads the event JSON on stdin
let s = ""; for await (const c of process.stdin) s += c;
const cmd = JSON.parse(s).tool_input?.command ?? "";
if (/rm\s+-rf\s+\/|git\s+push\s+--force|\.env\b/.test(cmd)) {
  console.error("Blocked by project hook: " + cmd);
  process.exit(2);          // exit 2 blocks the tool call and shows stderr to Claude
}
```

## Core moves
- Events: `PreToolUse`, `PostToolUse`, `UserPromptSubmit`, `Stop`, `SubagentStop`, `Notification`, `SessionStart`, `PreCompact`.
- Exit code 0 = allow, 2 = block with stderr fed back to Claude, other = non-blocking error.
- Matchers are tool names or regex (`Edit|Write`, `mcp__github__.*`).
- Hooks run with your user permissions. Keep them short, fast (under 2 s) and reviewed.
- Use `SessionStart` to inject context (current branch, open tickets) instead of a long CLAUDE.md.
- Check field names against the current hooks docs; print the stdin JSON once while developing.

## Pitfalls
- A slow formatter on every edit making sessions crawl. Scope the matcher and paths.
- Hooks that silently modify files Claude just read, causing edit conflicts. Log what you change.
- Using hooks to weaken safety (auto-approving everything). Hooks should add checks, not remove them.
- Committing personal hooks to the team repo. Use `settings.local.json` for those.

## Done when
- [ ] A dangerous test command is blocked with a clear message.
- [ ] Edited files are formatted automatically.
- [ ] Hook scripts are in git and reviewed.
- [ ] Hooks run under 2 seconds each.
