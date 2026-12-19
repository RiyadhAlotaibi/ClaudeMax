---
id: auto-builtin-browser
title: Claude built-in browser for previews
category: automation
tags: [preview, built-in-browser, dev-server, launch-json, responsive, console]
summary: Start a project's dev server in the built-in browser pane, check layout, console and network, and test mobile sizes without the user's Chrome.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Claude built-in browser for previews

**Use when:** checking a website Claude is building, testing responsive layouts, or reading public docs, where the user's personal sign-ins are not needed.

## Quick start
Create `.claude/launch.json` in the project:
```json
{
  "version": "0.0.1",
  "configurations": [
    { "name": "site", "runtimeExecutable": "npm", "runtimeArgs": ["run", "dev"], "port": 5173 }
  ]
}
```
Then:
1. `preview_start` with `name: "site"` (starts the server and opens the pane).
2. `read_page` or `get_page_text` to confirm content.
3. `read_console_messages` with `onlyErrors: true` to catch runtime errors.
4. `resize_window` with `preset: "mobile"`, reload, `computer` screenshot; then `preset: "desktop"` to reset.

## Core moves
- Static HTML without a server: `preview_start` with `url` pointing at the file or `navigate` to it.
- `preview_logs` with `level: "error"` shows build errors from the dev server.
- `read_network_requests` with `urlPattern: "/api/"` confirms API calls and status codes.
- Dark mode check: `resize_window` with `colorScheme: "dark"`.
- Batch predictable steps with `browser_batch` (navigate, click, screenshot) to save round trips.
- Use `find` with visible text ("Add to cart") to get a ref instead of guessing coordinates.
- Arabic and RTL pages: check `document.dir` and font loading with `javascript_tool`: `document.fonts.ready.then(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family))`.

## Pitfalls
- `localhost` URLs in `launch.json` must be the bare origin; navigate to paths after the pane opens.
- Leaving a mobile viewport set confuses later screenshots. Reset with `preset: "desktop"`.
- The built-in browser has no access to the user's accounts. For signed-in tasks use `auto-claude-in-chrome`.
- `javascript_tool` is for inspection; fix bugs in source code, not by patching the live page.

## Done when
- [ ] The page renders with no console errors.
- [ ] Desktop and mobile layouts were checked.
- [ ] Key network requests return 2xx.
- [ ] The viewport was reset to desktop.
