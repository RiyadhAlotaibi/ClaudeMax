---
id: ai-mcp-server-python
title: Build an MCP server in Python
category: ai-agents
tags: [mcp, python, fastmcp, tools, model-context-protocol]
summary: Build a Python MCP server with FastMCP decorators, typed tools and resources, and connect it to Claude Code or Desktop.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Build an MCP server in Python

**Use when:** your data or scripts live in Python (pandas reports, a Django store, local files) and you want Claude to call them as tools.

## Quick start
```bash
uv init shop-mcp && cd shop-mcp && uv add "mcp[cli]"      # (ask first)
```
```python
# server.py
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("riyadhshop-reports")

@mcp.tool()
def daily_sales(date: str) -> dict:
    """Total sales in SAR and order count for one day. date is YYYY-MM-DD (Riyadh time)."""
    total, count = report.sales_for(date)
    return {"date": date, "total_sar": total, "orders": count}

@mcp.resource("policy://returns")
def returns_policy() -> str:
    """Current return policy text."""
    return open("policies/returns.md", encoding="utf-8").read()

if __name__ == "__main__":
    mcp.run()          # stdio by default
```
```bash
uv run mcp dev server.py                                   # inspector
claude mcp add shop-reports -- uv run server.py            # (ask first)
```

## Core moves
- Type hints become the JSON schema; the docstring becomes the description. Write both carefully.
- Return dicts or Pydantic models; FastMCP serializes them.
- Use `mcp.run(transport="streamable-http")` for a remote server, behind auth.
- Keep tools idempotent where possible; mark write tools clearly in the name (`create_coupon`).
- Read config from env (`os.environ["SHOP_DB_URL"]`), never hardcode.
- Use `encoding="utf-8"` everywhere so Arabic text survives on Windows.

## Pitfalls
- `print()` in a stdio server breaks the stream. Use `logging` to stderr.
- Blocking network calls with no timeout. Use `httpx` with `timeout=15`.
- Huge dataframes returned whole. Aggregate or paginate.
- Relative paths that break when the client starts the server from another directory. Resolve from `__file__`.

## Done when
- [ ] `mcp dev` shows tools and resources with clean descriptions.
- [ ] Claude calls the tool and gets correct numbers.
- [ ] Arabic content round-trips without mojibake.
- [ ] Secrets only come from environment variables.
