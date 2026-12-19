#!/usr/bin/env node
/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// Checks the whole plugin: playbook format, unique ids, skills, JSON files,
// forbidden characters and that library/index.json is up to date.
//   node scripts/validate.mjs           report and exit 1 on errors
//   node scripts/validate.mjs --quiet   only print errors

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter, buildIndex } from './library.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const quiet = process.argv.includes('--quiet');
const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${path.relative(ROOT, file).replace(/\\/g, '/')}: ${msg}`);
const warn = (file, msg) => warnings.push(`${path.relative(ROOT, file).replace(/\\/g, '/')}: ${msg}`);

const SKIP = new Set(['node_modules', '.git', 'out', 'dist', '_site']);
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

const PREFIX = {
  languages: 'lang-', databases: 'db-', 'web-design': 'web-', animation: 'motion-', video: 'video-', 'brand-design': 'brand-',
  typography: 'type-', backend: 'api-', apps: 'app-', security: 'sec-', quality: 'qa-', 'ai-agents': 'ai-', ideas: 'idea-',
  devops: 'ops-', github: 'gh-', 'pc-care': 'pc-', automation: 'auto-', productivity: 'work-', reports: 'report-', ecommerce: 'shop-',
};
const SECTIONS = ['Quick start', 'Core moves', 'Pitfalls', 'Done when'];
// Em dash, en dash, middle dot, bullet, and emoji / pictographs.
const FORBIDDEN = /[\u2013\u2014\u00B7\u2022]|[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}\u{FE0F}]/u;
const TEXT_EXT = new Set(['.md', '.mjs', '.js', '.ts', '.tsx', '.json', '.css', '.html', '.ps1', '.yml', '.yaml', '.txt']);

const files = walk(ROOT);

// 1. Forbidden characters in every text file
for (const f of files) {
  if (!TEXT_EXT.has(path.extname(f)) && path.basename(f) !== 'LICENSE') continue;
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    const m = FORBIDDEN.exec(line);
    if (m) err(f, `line ${i + 1}: forbidden character U+${m[0].codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`);
  });
}

// 2. Playbooks
const ids = new Map();
const libDir = path.join(ROOT, 'library');
for (const f of files.filter((x) => x.startsWith(libDir + path.sep) && x.endsWith('.md'))) {
  const text = readFileSync(f, 'utf8').replace(/\r/g, '');
  const folder = path.basename(path.dirname(f));
  const data = parseFrontmatter(text) || {};
  const body = text.replace(/^---\n[\s\S]*?\n---/, '');
  for (const key of ['id', 'title', 'category', 'tags', 'summary']) if (!data[key] || (Array.isArray(data[key]) && !data[key].length)) err(f, `missing frontmatter "${key}"`);
  if (data.id && data.id !== path.basename(f, '.md')) err(f, `id "${data.id}" does not match the file name`);
  if (data.category && data.category !== folder) err(f, `category "${data.category}" does not match folder "${folder}"`);
  if (data.id && PREFIX[folder] && !data.id.startsWith(PREFIX[folder])) err(f, `id should start with "${PREFIX[folder]}"`);
  if (data.summary && data.summary.length > 150) err(f, `summary is ${data.summary.length} characters (max 150)`);
  if (data.id) { if (ids.has(data.id)) err(f, `duplicate id, also in ${ids.get(data.id)}`); else ids.set(data.id, path.relative(ROOT, f)); }
  if (!text.includes('<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->')) err(f, 'missing the license comment');
  const n = text.split('\n').length;
  if (n < 30 || n > 95) err(f, `${n} lines (expected 30 to 90)`);
  if (!/^\*\*Use when:\*\*/m.test(body)) err(f, 'missing the "**Use when:**" line');
  for (const s of SECTIONS) if (!new RegExp(`^##\\s+${s}\\b`, 'mi').test(body)) err(f, `missing section "## ${s}"`);
}

// 3. Duplicate titles across the library (near duplicates by normalized title)
const titles = new Map();
for (const f of files.filter((x) => x.startsWith(libDir + path.sep) && x.endsWith('.md'))) {
  const data = parseFrontmatter(readFileSync(f, 'utf8')) || {};
  const key = String(data.title || '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim();
  if (!key) continue;
  if (titles.has(key)) warn(f, `same title as ${titles.get(key)}`); else titles.set(key, path.relative(ROOT, f));
}

// 4. Skills
const skillsDir = path.join(ROOT, 'skills');
for (const name of readdirSync(skillsDir)) {
  const f = path.join(skillsDir, name, 'SKILL.md');
  if (!existsSync(f)) { err(path.join(skillsDir, name), 'missing SKILL.md'); continue; }
  const data = parseFrontmatter(readFileSync(f, 'utf8')) || {};
  if (data.name !== name) err(f, `name "${data.name}" should be "${name}"`);
  if (!data.description || data.description.length < 40) err(f, 'description missing or too short');
  if (data.description && data.description.length > 1024) err(f, 'description longer than 1024 characters');
}

// 5. JSON files parse
for (const f of files.filter((x) => x.endsWith('.json'))) {
  try { JSON.parse(readFileSync(f, 'utf8')); } catch (e) { err(f, `invalid JSON: ${e.message}`); }
}

// 6. Index is current
const indexFile = path.join(libDir, 'index.json');
if (!existsSync(indexFile)) err(indexFile, 'missing, run: node scripts/library.mjs build');
else {
  const fresh = JSON.stringify(buildIndex().map((i) => i.id).sort());
  const saved = JSON.stringify(JSON.parse(readFileSync(indexFile, 'utf8')).items.map((i) => i.id).sort());
  if (fresh !== saved) err(indexFile, 'out of date, run: node scripts/library.mjs build');
}

if (!quiet) {
  console.log(`Checked ${files.length} files, ${ids.size} playbooks, ${readdirSync(skillsDir).length} skills.`);
  for (const w of warnings) console.log(`warning ${w}`);
}
for (const e of errors) console.log(`error   ${e}`);
console.log(errors.length ? `${errors.length} errors` : 'All checks passed.');
process.exitCode = errors.length ? 1 : 0;
