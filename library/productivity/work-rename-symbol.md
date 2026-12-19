---
id: work-rename-symbol
title: Renaming symbols safely
category: productivity
tags: [rename, refactor, lsp, ts-morph, rope, ide]
summary: Rename functions, classes, variables and files with language-aware tools so every reference updates and nothing unrelated changes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Renaming symbols safely

**Use when:** a function, type, component, variable or module gets a better name and all references must follow.

## Quick start by language
- Any language with an editor: put the cursor on the symbol and press `F2` (VS Code Rename Symbol). It uses the language server, so it follows imports and skips unrelated text.
- TypeScript and JavaScript from a script (ts-morph):
```js
// rename.mjs   npm i -D ts-morph (ask first); run: node rename.mjs
import { Project } from 'ts-morph';
const project = new Project({ tsConfigFilePath: 'tsconfig.json' });
const file = project.getSourceFileOrThrow('src/lib/user.ts');
file.getFunctionOrThrow('getUsr').rename('getUser');       // updates all references
file.move('src/lib/users.ts');                              // renames file and fixes imports
await project.save();
```
- Python (rope):
```python
# pip install rope   (ask first)
from rope.base.project import Project
from rope.refactor.rename import Rename
proj = Project('.'); res = proj.get_resource('app/models.py')
offset = res.read().index('def calc_ttl') + len('def ')
proj.do(Rename(proj, res, offset).get_changes('calc_total')); proj.close()
```
- Go: `gopls rename -w internal/cart/cart.go:#1234 NewName` (byte offset) or `gorename`. Rust: rust-analyzer rename in the editor. C# and Java: IDE rename (Rider, Visual Studio, IntelliJ).

## Core moves
- Check the old name's reach first: `rg -n "\bgetUsr\b"` lists code, tests, docs and config.
- Language-aware rename covers code; then search for leftovers in strings, docs, routes, CSS classes and JSON with `rg -n "getUsr"` and fix by hand.
- Public APIs: keep the old name as a deprecated alias for one release: `export const getUsr = getUser; // @deprecated use getUser`.
- File and folder renames: use `git mv old new` so history follows, and update imports with the language tool.
- Case-only file renames on Windows and macOS: `git mv User.ts user.tmp.ts` then `git mv user.tmp.ts user.ts`.
- Run type check and tests immediately after the rename, before other edits.

## Pitfalls
- Plain text replace renames unrelated things that share the name (`id`, `data`, `user`). Use the language server.
- Dynamic access (`obj["getUsr"]`, reflection, templates) is invisible to tools. Search strings separately.
- Database columns and API fields are contracts; renaming them needs a migration plan, not just a code rename.

## Done when
- [ ] `rg -w oldName` finds only intended leftovers (changelog, deprecation alias).
- [ ] Type check, build and tests pass.
- [ ] The rename is in its own commit.
