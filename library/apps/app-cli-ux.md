---
id: app-cli-ux
title: CLI tools with great UX
category: apps
tags: [cli, terminal, node, python, go, ux]
summary: Build command line tools people enjoy: clear subcommands, helpful errors, colors that degrade, progress, JSON output, config files and exit codes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CLI tools with great UX

**Use when:** building a developer tool, an internal ops script that others will run, or a companion CLI for your product.

## Quick start: Node with commander + @clack/prompts
```bash
npm i commander @clack/prompts picocolors   # (ask first)
```
```ts
#!/usr/bin/env node
import { Command } from 'commander';
import * as p from '@clack/prompts';
import pc from 'picocolors';

const program = new Command('riyadh').version('1.2.0').description('أدوات رياض لإدارة المتجر | Riyadh store tools');

program.command('deploy')
  .description('Deploy the store theme')
  .argument('[env]', 'target environment', 'staging')
  .option('-y, --yes', 'skip confirmation')
  .option('--json', 'machine-readable output')
  .action(async (env: string, opts) => {
    if (env === 'production' && !opts.yes && process.stdin.isTTY) {
      const ok = await p.confirm({ message: `Deploy to ${pc.bold('production')}?` });
      if (p.isCancel(ok) || !ok) { p.cancel('Cancelled'); process.exit(130); }
    }
    const s = p.spinner(); s.start('Uploading theme');
    try {
      const r = await deploy(env);
      s.stop(pc.green(`Deployed ${r.files} files to ${env}`));
      if (opts.json) console.log(JSON.stringify(r));
    } catch (e: any) {
      s.stop(pc.red('Deploy failed'));
      console.error(`${pc.red('error')} ${e.message}\n${pc.dim('hint: run `riyadh login` if your token expired')}`);
      process.exit(1);
    }
  });

program.parseAsync();
```
```json
// package.json
{ "name": "riyadh-cli", "bin": { "riyadh": "./dist/cli.js" }, "type": "module", "engines": { "node": ">=20" } }
```

## Python with Typer + Rich
```python
import typer
from rich.progress import track
app = typer.Typer(help="Riyadh store tools")

@app.command()
def resize(folder: str, width: int = typer.Option(1200, help="Max width in px"), dry_run: bool = False):
    files = list_images(folder)
    for f in track(files, description="Resizing"):
        if not dry_run: resize_image(f, width)
    typer.secho(f"Done: {len(files)} images", fg=typer.colors.GREEN)

if __name__ == "__main__": app()
```

## Core moves
- Follow clig.dev: `--help` on every command with examples, `--version`, short and long flags, sensible defaults.
- Exit codes: 0 success, 1 error, 2 usage error, 130 cancelled by Ctrl+C. Scripts depend on them.
- Errors say what happened, why, and what to do next; no stack traces unless `--debug`.
- Respect `NO_COLOR`, non-TTY output (no spinners or prompts when piped) and offer `--json` for scripts.
- Confirm destructive actions; `--yes` and `--dry-run` for automation.
- Config precedence: flags over env vars (`RIYADH_TOKEN`) over project file (`.riyadhrc.json`) over user file (`~/.config/riyadh/config.json`).
- Distribute (installs ask first): `npm i -g`, `pipx install`, single binaries (Go, Rust, `bun build --compile`), plus winget, Homebrew or Scoop manifests.

## Pitfalls
- Prompting in CI hangs the job; detect `process.stdin.isTTY` or `CI=true`.
- Printing logs to stdout breaks `--json` piping; send human messages to stderr.
- Slow startup from importing everything; lazy-load heavy modules per command.

## Done when
- [ ] Every command has help text with at least one example.
- [ ] Piping output (`riyadh deploy --json | jq .files`) works with no color codes.
- [ ] Errors are actionable and exit codes are documented.
- [ ] Startup time under 300 ms for `--help`.
