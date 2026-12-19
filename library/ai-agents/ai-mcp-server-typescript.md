---
id: ai-mcp-server-typescript
title: Build an MCP server in TypeScript
category: ai-agents
tags: [mcp, typescript, model-context-protocol, tools, zod]
summary: Ship a Model Context Protocol server in TypeScript with typed tools, resources and stdio or HTTP transport for Claude.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Build an MCP server in TypeScript

**Use when:** you want Claude Code, Claude Desktop or any MCP client to use your own system (store DB, Salla orders, internal API) as tools.

## Quick start
```bash
npm init -y && npm i @modelcontextprotocol/sdk zod     # (ask first)
```
```ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "riyadhshop", version: "1.0.0" });

server.tool(
  "low_stock",
  "List products with stock at or below a threshold. Use for restock planning.",
  { threshold: z.number().int().min(0).default(5) },
  async ({ threshold }) => {
    const rows = await db.query("select sku,name,qty from products where qty <= $1", [threshold]);
    return { content: [{ type: "text", text: JSON.stringify(rows) }] };
  }
);

await server.connect(new StdioServerTransport());
```
```bash
claude mcp add riyadhshop -- node dist/server.js       # (ask first) register in Claude Code
```

## Core moves
- Tools do actions, resources expose read-only data (`server.resource`), prompts are reusable templates.
- Write tool descriptions for the model: what, when, units, limits.
- Validate every input with zod; never interpolate into SQL, use parameters.
- stdio for local tools; Streamable HTTP for remote servers with auth (OAuth or a bearer token).
- Log to stderr only. stdout is the protocol channel for stdio servers.
- Return small, structured text. Paginate with a `cursor` argument.
- Test with `npx @modelcontextprotocol/inspector node dist/server.js`.

## Pitfalls
- `console.log` in a stdio server corrupts the protocol. Use `console.error`.
- Exposing a `run_sql` tool with full write access. Offer narrow tools instead.
- Secrets in tool output. Strip tokens and emails you do not need.
- Long-running calls with no timeout. Wrap with `AbortSignal.timeout(20000)`.

## Done when
- [ ] Inspector lists tools and a call succeeds.
- [ ] Claude Code can call the tool in a real session.
- [ ] Inputs are validated and queries parameterized.
- [ ] README documents install and registration steps.
