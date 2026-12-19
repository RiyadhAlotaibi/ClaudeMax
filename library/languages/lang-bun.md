---
id: lang-bun
title: Bun
category: languages
tags: [bun, runtime, typescript, bundler, test-runner, fast]
summary: Use Bun as an all-in-one fast runtime, package manager, bundler and test runner for TypeScript and JavaScript projects.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Bun

**Use when:** you want very fast installs, native TypeScript and JSX, a Jest-compatible test runner and a bundler in one binary, or you need a single-file executable.

## Quick start
```bash
# (ask first) install
powershell -c "irm bun.sh/install.ps1 | iex"     # Windows
curl -fsSL https://bun.sh/install | bash          # macOS / Linux
bun init
bun add zod               # (ask first) adds a dependency
bun run index.ts
bun --watch run index.ts
bun test
bun build ./index.ts --compile --outfile app     # single executable
```

## Snippet
```ts
// index.ts
const server = Bun.serve({
  port: Number(Bun.env.PORT ?? 3000),
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/upload" && req.method === "POST") {
      const body = await req.arrayBuffer();
      await Bun.write(`./uploads/${crypto.randomUUID()}.bin`, body);
      return Response.json({ bytes: body.byteLength }, { status: 201 });
    }
    return new Response("Not found", { status: 404 });
  },
});
console.log(`listening on ${server.url}`);
```
```ts
// index.test.ts
import { expect, test } from "bun:test";
test("math", () => expect(2 + 2).toBe(4));
```

## Core moves
- `bun install` reads `package.json` and writes the text lockfile `bun.lock` (Bun 1.2+); commit it.
- `bunx <pkg>` runs a package binary like `npx`.
- `Bun.file(path)` is lazy; read with `.text()`, `.json()`, `.arrayBuffer()`.
- Built-in SQLite: `import { Database } from "bun:sqlite"` with prepared statements.
- `bun test --coverage` and `--watch`; `mock()` and `spyOn` come from `bun:test`.
- Bundle for the browser: `bun build ./src/main.ts --outdir dist --minify --sourcemap=linked`.

## Pitfalls
- A few Node APIs and native addons are still incomplete; run the full test suite under Bun before switching production.
- Dependency lifecycle scripts are blocked unless the package is listed in `trustedDependencies`; that is a security feature, keep the list short.
- Never write uploads to a path built from user input; generate the file name as above.
- `Bun.env` and `process.env` read `.env` automatically, so do not commit `.env`.

## Done when
- [ ] `bun test` passes and `bun run` starts the app from a fresh `bun install --frozen-lockfile`.
- [ ] `bun.lock` is committed.
- [ ] Compiled binary (if any) starts on the target OS.
- [ ] No secrets in committed `.env` files.
