#!/usr/bin/env node
/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// Assembles the GitHub Pages site into _site/ (or the folder given):
// site/ pages, the design system assets, the plugin icon and the library index.
//   node scripts/build-site.mjs [outDir]

import { cpSync, mkdirSync, rmSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, '_site'));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(path.join(OUT, 'assets'), { recursive: true });
cpSync(path.join(ROOT, 'site'), OUT, { recursive: true });
for (const f of ['claudemax.css', 'claudemax.js', 'palettes.json']) {
  cpSync(path.join(ROOT, 'skills', 'design-system', 'assets', f), path.join(OUT, 'assets', f));
}
cpSync(path.join(ROOT, '.claude-plugin', 'icon.png'), path.join(OUT, 'assets', 'icon.png'));
cpSync(path.join(ROOT, 'library', 'index.json'), path.join(OUT, 'library.json'));
const shots = path.join(ROOT, 'assets');
if (existsSync(shots)) for (const f of readdirSync(shots)) cpSync(path.join(shots, f), path.join(OUT, 'assets', f), { recursive: true });
console.log(`Site built in ${OUT}`);
