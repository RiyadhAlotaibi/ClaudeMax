#!/usr/bin/env node
/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// ClaudeMax font tool.
//   node fonts.mjs list [arabic|latin]          show the pack
//   node fonts.mjs css <ids|preset...>           <link> tag + CSS variables for a web page
//   node fonts.mjs download <ids|preset...>      save TTF files to ~/.claude/claudemax/fonts
//   node fonts.mjs install <ids|preset...>       download, then install for the current user
//                                               (Windows, macOS, Linux; no admin needed)
// Presets: riyadhshop, claude, arial, luxury-ar, tech, brand

import { readFileSync, mkdirSync, writeFileSync, existsSync, copyFileSync, readdirSync } from 'node:fs';
import { homedir, platform } from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PACK = JSON.parse(readFileSync(path.join(HERE, '..', 'fonts.json'), 'utf8'));
const STORE = path.join(homedir(), '.claude', 'claudemax', 'fonts');

function resolve(args) {
  const out = [];
  for (const a of args) {
    if (PACK.presets[a]) out.push(...PACK.presets[a]);
    else out.push(a);
  }
  const fonts = [...new Set(out)].map((id) => {
    const f = PACK.fonts.find((x) => x.id === id || x.family.toLowerCase() === id.toLowerCase());
    if (!f) throw new Error(`Unknown font "${id}". Run: node fonts.mjs list`);
    return f;
  });
  if (!fonts.length) throw new Error('Name at least one font id or preset.');
  return fonts;
}

const familyParam = (f) => `family=${encodeURIComponent(f.family).replace(/%20/g, '+')}${f.weights.length > 1 ? `:wght@${f.weights.join(';')}` : ''}`;

function cssFor(fonts) {
  const href = `https://fonts.googleapis.com/css2?${fonts.map(familyParam).join('&')}&display=swap`;
  const ar = fonts.filter((f) => f.script === 'arabic');
  const latin = fonts.filter((f) => f.script === 'latin');
  const isMono = (f) => /mono/i.test(f.style);
  const isSerif = (f) => /serif|garamond|didone/i.test(f.style) && !/sans/i.test(f.style);
  const mono = latin.filter(isMono);
  const serif = latin.filter((f) => !isMono(f) && isSerif(f));
  const sans = latin.filter((f) => !isMono(f) && !isSerif(f));
  const stack = (list, fallback) => [...list.map((f) => `'${f.family}'`), fallback].join(', ');
  const arFallback = ar.length ? `'${ar[0].family}', ` : '';
  return [
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="stylesheet" href="${href}">`,
    '',
    ':root {',
    sans.length ? `  --cm-font: ${stack(sans, `${arFallback}system-ui, sans-serif`)};` : null,
    serif.length ? `  --cm-serif: ${stack(serif, `${arFallback}Georgia, serif`)};` : null,
    mono.length ? `  --cm-mono: ${stack(mono, 'ui-monospace, Consolas, monospace')};` : null,
    ar.length ? `  --cm-font-ar: ${stack(ar, 'system-ui, sans-serif')};` : null,
    '}',
    ...fonts.map((f) => `/* ${f.family}: ${f.style}. ${f.use}. */`),
  ].filter((l) => l !== null).join('\n');
}

async function download(fonts) {
  const saved = [];
  for (const f of fonts) {
    const url = `https://fonts.googleapis.com/css2?${familyParam(f)}`;
    // Without a modern browser user agent Google Fonts serves plain TTF files.
    const css = await (await fetch(url, { headers: { 'User-Agent': 'curl/8.0' } })).text();
    const urls = [...css.matchAll(/src:\s*url\(([^)]+)\)/g)].map((m) => m[1]);
    const weights = [...css.matchAll(/font-weight:\s*(\d+)/g)].map((m) => m[1]);
    if (!urls.length) { console.warn(`! ${f.family}: no files found`); continue; }
    const dir = path.join(STORE, f.id);
    mkdirSync(dir, { recursive: true });
    for (let i = 0; i < urls.length; i++) {
      const ext = (urls[i].match(/\.(ttf|otf|woff2?)(\?|$)/) || [, 'ttf'])[1];
      const file = path.join(dir, `${f.family.replace(/\s+/g, '')}-${weights[i] || 400}.${ext}`);
      if (!existsSync(file)) writeFileSync(file, Buffer.from(await (await fetch(urls[i])).arrayBuffer()));
      saved.push({ font: f, file });
    }
    console.log(`+ ${f.family} (${urls.length} files) -> ${dir}`);
  }
  return saved;
}

function installFiles(saved) {
  const os = platform();
  if (os === 'win32') {
    const target = path.join(process.env.LOCALAPPDATA || path.join(homedir(), 'AppData', 'Local'), 'Microsoft', 'Windows', 'Fonts');
    mkdirSync(target, { recursive: true });
    for (const { font, file } of saved) {
      const dest = path.join(target, path.basename(file));
      copyFileSync(file, dest);
      const name = `${font.family} ${path.basename(file).split('-').pop().split('.')[0]} (TrueType)`;
      execFileSync('reg', ['add', 'HKCU\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Fonts', '/v', name, '/t', 'REG_SZ', '/d', dest, '/f'], { stdio: 'ignore' });
    }
    console.log(`Installed ${saved.length} files for this user in ${target}. Restart apps to see them.`);
  } else if (os === 'darwin') {
    const target = path.join(homedir(), 'Library', 'Fonts');
    for (const { file } of saved) copyFileSync(file, path.join(target, path.basename(file)));
    console.log(`Installed ${saved.length} files in ${target}.`);
  } else {
    const target = path.join(homedir(), '.local', 'share', 'fonts', 'claudemax');
    mkdirSync(target, { recursive: true });
    for (const { file } of saved) copyFileSync(file, path.join(target, path.basename(file)));
    try { execFileSync('fc-cache', ['-f', target], { stdio: 'ignore' }); } catch { /* fc-cache is optional */ }
    console.log(`Installed ${saved.length} files in ${target}.`);
  }
}

async function main([cmd = 'help', ...args]) {
  if (cmd === 'list') {
    const filter = args[0];
    for (const f of PACK.fonts.filter((x) => !filter || x.script === filter)) {
      console.log(`${f.id.padEnd(22)} ${f.family.padEnd(22)} ${f.style}`);
    }
    console.log(`\nPresets: ${Object.entries(PACK.presets).map(([k, v]) => `${k} (${v.join(', ')})`).join('; ')}`);
    return;
  }
  if (cmd === 'css') return console.log(cssFor(resolve(args)));
  if (cmd === 'download') { await download(resolve(args)); return; }
  if (cmd === 'install') { installFiles(await download(resolve(args))); return; }
  if (cmd === 'installed') {
    if (!existsSync(STORE)) return console.log('Nothing downloaded yet.');
    for (const d of readdirSync(STORE)) console.log(d);
    return;
  }
  console.log('Usage: fonts.mjs list [arabic|latin] | css <ids> | download <ids> | install <ids> | installed');
}

main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
