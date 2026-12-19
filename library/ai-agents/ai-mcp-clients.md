---
id: ai-mcp-clients
title: MCP clients and the MCP connector
category: ai-agents
tags: [mcp, client, connector, claude-code, desktop]
summary: Connect Claude Code, Claude Desktop, the API MCP connector or your own client to MCP servers, and scope what they can do.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# MCP clients and the MCP connector

**Use when:** you need to plug existing MCP servers (GitHub, Postgres, filesystem, your own) into Claude Code, Claude Desktop, an API app or a custom client.

## Quick start
```bash
claude mcp add github -- npx -y @modelcontextprotocol/server-github     # (ask first)
claude mcp add --transport http shop https://mcp.example.com/mcp        # (ask first)
claude mcp list
```
API side, remote server through the MCP connector:
```python
resp = client.beta.messages.create(
    model="claude-opus-5-5", max_tokens=8000,
    betas=["mcp-client-2025-11-20"],
    mcp_servers=[{"type": "url", "url": "https://mcp.example.com/mcp", "name": "shop"}],
    tools=[{"type": "mcp_toolset", "mcp_server_name": "shop"}],
    messages=[{"role": "user", "content": "How many orders shipped today?"}],
)
```

## Core moves
- Scopes in Claude Code: `--scope local` (you, this project), `project` (shared `.mcp.json` in git), `user` (all your projects).
- Commit `.mcp.json` for team servers; keep tokens in env vars referenced as `${GITHUB_TOKEN}`.
- The API connector needs both halves: `mcp_servers` and an `mcp_toolset` tool with the same name.
- Custom client in Python: `ClientSession` from `mcp` over `stdio_client` or streamable HTTP; call `list_tools()` then `call_tool()`.
- Allow only the tools you need; deny write tools in settings permissions until trusted.
- Treat tool output as untrusted data. It can carry prompt injection.

## Pitfalls
- Installing random community servers with broad file or shell access. Read the source first.
- Same server added at two scopes with different configs; `claude mcp list` shows which wins.
- Long tool lists slow every call. Remove servers you are not using.
- Forgetting the beta header on the API connector.

## Done when
- [ ] `claude mcp list` shows servers as connected.
- [ ] Team servers are in `.mcp.json`, secrets are not.
- [ ] A smoke prompt calls each server once successfully.
- [ ] Write-capable tools need approval.
