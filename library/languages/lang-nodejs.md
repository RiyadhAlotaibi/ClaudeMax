---
id: lang-nodejs
title: Node.js runtime
category: languages
tags: [nodejs, runtime, npm, esm, streams, server, cli]
summary: Build reliable Node.js servers, CLIs and scripts with ESM, built-in test runner, env files, streams and graceful shutdown.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Node.js runtime

**Use when:** the code runs on Node.js (LTS 22 or 24): an HTTP service, a CLI, a build script, or a worker, and you need runtime-specific APIs rather than language basics.

## Quick start
```bash
# (ask first) install a version manager and Node LTS
winget install Schniz.fnm      # Windows   |   curl -fsSL https://fnm.vercel.app/install | bash
fnm install --lts && fnm use lts-latest
npm init -y && npm pkg set type=module
node --watch --env-file=.env server.js    # dev loop with .env loading (20.6+)
node --test                               # built-in test runner
npm ci                                    # (ask first) reproducible install from lockfile
```

## Snippet
```js
// server.js
import { createServer } from "node:http";

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ ok: true, uptime: process.uptime() }));
  }
  res.writeHead(404).end();
});

server.listen(process.env.PORT ?? 3000);

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => server.close(() => process.exit(0)));
}
```

## Core moves
- Use the `node:` prefix for built-ins (`node:fs/promises`, `node:path`, `node:crypto`).
- In ESM use `import.meta.dirname` and `import.meta.filename` (20.11+) instead of `__dirname`.
- Stream large files with `pipeline` from `node:stream/promises`; never `readFile` a multi-GB file.
- Move CPU-heavy work to `worker_threads` so the event loop stays responsive.
- Tests: `import { test } from "node:test"` plus `node:assert/strict`; run `node --test --watch`.
- Pin the engine in `package.json` (`"engines": { "node": ">=22" }`) and keep `.nvmrc`.
- Run `npm audit --omit=dev` before release and fix high findings.

## Pitfalls
- Sync APIs (`readFileSync`, `execSync`) inside request handlers block every user.
- An unhandled promise rejection crashes the process since Node 15; always `await` or `.catch`.
- `npm install` in CI can change the lockfile; use `npm ci`.
- Mixing CommonJS `require` and ESM `import` without `"type"` set causes `ERR_REQUIRE_ESM`.
- Opening thousands of files at once hits `EMFILE`; limit concurrency (for example with `p-limit`).

## Done when
- [ ] `node --test` passes and the app starts with `node server.js` from a clean `npm ci`.
- [ ] SIGTERM closes the server and exits 0.
- [ ] No sync I/O in hot paths and `npm audit --omit=dev` shows no high issues.
- [ ] Node version is pinned in `engines` and `.nvmrc`.
