---
id: ai-claude-code-plugins
title: Claude Code plugins and marketplaces
category: ai-agents
tags: [claude-code, plugins, marketplace, distribution, skills]
summary: Package skills, commands, agents, hooks and MCP servers as a plugin and publish them through a Git-based marketplace.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Claude Code plugins and marketplaces

**Use when:** you want others to install your skills pack (like ClaudeMax) with one command and get updates.

## Quick start
```
claudemax/
  .claude-plugin/plugin.json
  skills/<skill>/SKILL.md
  commands/setup.md
  agents/reviewer.md
  hooks/hooks.json
  .mcp.json
```
```json
{ "name": "claudemax", "version": "1.0.0",
  "description": "All-in-one skill pack by Riyadh Alotaibi",
  "author": { "name": "Riyadh Alotaibi" }, "license": "MIT" }
```
Marketplace repo with `.claude-plugin/marketplace.json`:
```json
{ "name": "riyadh-tools", "owner": { "name": "Riyadh Alotaibi" },
  "plugins": [{ "name": "claudemax", "source": "./plugins/claudemax" }] }
```
```bash
/plugin marketplace add RiyadhAlotaibi/riyadh-tools     # (ask first)
/plugin install claudemax@riyadh-tools                  # (ask first)
```

## Core moves
- One plugin, one purpose. Bundle what users install together.
- Bump `version` on every release and keep a CHANGELOG; users update with `/plugin update`.
- Namespaced names avoid clashes: commands become `/claudemax:setup`.
- Test locally with a local marketplace path before pushing.
- Document every hook and MCP server in the README; users must trust what runs.
- Keep plugin size small: no node_modules, no large media in git.

## Pitfalls
- Hooks that run on install without explanation. Users will (rightly) remove the plugin.
- Absolute Windows paths in scripts. Use paths relative to the plugin root.
- Shipping secrets in `.mcp.json`. Use env var placeholders.
- Breaking renames without a major version bump.

## Done when
- [ ] Fresh install from the marketplace works on a clean machine.
- [ ] README lists every skill, command, hook and permission.
- [ ] Version, license and author are set.
- [ ] Update path tested from the previous version.
