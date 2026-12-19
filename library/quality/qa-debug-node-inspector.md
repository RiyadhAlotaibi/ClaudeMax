---
id: qa-debug-node-inspector
title: Debugging Node.js with the Inspector
category: quality
tags: [nodejs, debugging, inspector, vscode]
summary: Debug Node.js apps and tests with --inspect, Chrome DevTools and VS Code breakpoints, including TypeScript source maps and async stacks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Debugging Node.js with the Inspector

**Use when:** A Node, Express, NestJS or Next.js server bug needs stepping through, or console.log debugging is going in circles.

## Quick start
```bash
node --inspect-brk server.js                 # pause on first line, open chrome://inspect
node --inspect=127.0.0.1:9229 server.js      # attach later
npx vitest --inspect-brk --no-file-parallelism src/cart.test.ts
node --enable-source-maps --inspect dist/server.js
```
```json
// .vscode/launch.json
{ "version": "0.2.0", "configurations": [
  { "type": "node", "request": "launch", "name": "Debug server", "program": "${workspaceFolder}/src/server.ts",
    "runtimeArgs": ["--import", "tsx"], "skipFiles": ["<node_internals>/**", "**/node_modules/**"] } ] }
```

## Core moves
- In VS Code, the 'JavaScript Debug Terminal' auto-attaches to any `node` or `npm run` command you start in it.
- Use conditional breakpoints (`order.total < 0`) and logpoints (`total={order.total}`) instead of editing code.
- Add `debugger;` temporarily when you cannot find the file in the debugger; remove before commit.
- Async stack traces are on by default in DevTools; turn on 'Pause on caught exceptions' to find swallowed errors.
- TypeScript: enable `sourceMap: true` or run via tsx; start with `--enable-source-maps` for readable production stacks.
- Remote containers: expose 9229 only to localhost and tunnel (`ssh -L 9229:localhost:9229 host`); never bind the inspector to 0.0.0.0 on a server.
- Quick inspection without a debugger: `node --trace-warnings`, `NODE_DEBUG=http,net`, `DEBUG=express:*`.

## Pitfalls
- An inspector open on a public interface gives remote code execution; keep it on 127.0.0.1.
- Breakpoints that never hit because source maps are missing or paths differ; check the 'Loaded Scripts' view.
- Debugging the bundled `.next` output instead of the source; use the framework's debug config.
- Tests timing out while paused at a breakpoint; raise the test timeout during debug sessions.

## Done when
- [ ] A launch config for the app and the tests is committed.
- [ ] Breakpoints map to TypeScript sources.
- [ ] The root cause was confirmed by stepping, not guessed.
- [ ] No `debugger;` statements remain (lint rule `no-debugger`).
