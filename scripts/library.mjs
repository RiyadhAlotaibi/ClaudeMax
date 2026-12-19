#!/usr/bin/env node
/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// The ClaudeMax library tool. Finds the right playbook in milliseconds so
// Claude reads one focused file instead of loading hundreds of skills.
//
//   node scripts/library.mjs search "arabic video captions"   top matches
//   node scripts/library.mjs show video-arabic-captions        print a playbook
//   node scripts/library.mjs list [category]                  ids by category
//   node scripts/library.mjs stats                            counts
//   node scripts/library.mjs build                            rebuild index.json

import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const LIB = path.join(ROOT, 'library');
const INDEX = path.join(LIB, 'index.json');

export function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!m) return null;
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([a-zA-Z_]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[') && v.endsWith(']')) {
      v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else {
      v = v.replace(/^["']|["']$/g, '');
    }
    data[kv[1]] = v;
  }
  return data;
}

export function buildIndex() {
  const items = [];
  for (const cat of readdirSync(LIB).sort()) {
    const dir = path.join(LIB, cat);
    if (!statSync(dir).isDirectory()) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
      const fm = parseFrontmatter(readFileSync(path.join(dir, file), 'utf8'));
      if (!fm || !fm.id) continue;
      items.push({
        id: fm.id,
        title: fm.title || fm.id,
        category: fm.category || cat,
        tags: Array.isArray(fm.tags) ? fm.tags : [],
        summary: fm.summary || '',
        path: `library/${cat}/${file}`,
      });
    }
  }
  return items;
}

function loadIndex() {
  if (existsSync(INDEX)) return JSON.parse(readFileSync(INDEX, 'utf8')).items;
  return buildIndex();
}

// Arabic words people type for common intents, mapped to English search terms.
const SYNONYMS = {
  'فيديو': 'video', 'مقطع': 'video', 'مقاطع': 'video', 'انميشن': 'animation', 'حركة': 'animation',
  'موقع': 'website', 'تصميم': 'design', 'شعار': 'logo', 'لوقو': 'logo', 'خط': 'font', 'خطوط': 'font',
  'الوان': 'color palette', 'ألوان': 'color palette', 'تقرير': 'report', 'تقارير': 'report',
  'فحص': 'scan', 'فيروس': 'defender scan', 'تحديث': 'update', 'تنظيف': 'cleanup storage',
  'متجر': 'store ecommerce', 'دفع': 'payment', 'حماية': 'security', 'اختراق': 'security hardening',
  'قاعدة': 'database', 'بيانات': 'data', 'متصفح': 'browser', 'جهاز': 'device windows',
  'فكرة': 'idea', 'افكار': 'ideas', 'أفكار': 'ideas', 'عربي': 'arabic', 'ترجمة': 'translate i18n',
  'رفع': 'publish github', 'قيت': 'github', 'جيت': 'git', 'ذكاء': 'ai', 'وكيل': 'agent',
};

const norm = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[ً-ٟ]/g, '');
const tokens = (s) => norm(s).split(/[^\p{L}\p{N}#+.]+/u).filter((t) => t.length > 1);

export function search(query, items = loadIndex(), limit = 8) {
  let words = tokens(query);
  words = words.flatMap((w) => (SYNONYMS[w] ? [w, ...tokens(SYNONYMS[w])] : [w]));
  if (!words.length) return [];
  const scored = items.map((it) => {
    const id = norm(it.id);
    const title = norm(it.title);
    const tags = it.tags.map(norm).join(' ');
    const summary = norm(it.summary);
    const cat = norm(it.category);
    let score = 0;
    for (const w of words) {
      if (id === w || id.endsWith('-' + w)) score += 12;
      if (title === w) score += 12;
      if (new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u').test(title)) score += 6;
      else if (title.includes(w)) score += 3;
      if (id.includes(w)) score += 3;
      if (tags.includes(w)) score += 4;
      if (cat.includes(w)) score += 2;
      if (summary.includes(w)) score += 2;
    }
    return { it, score };
  }).filter((s) => s.score > 0);
  scored.sort((a, b) => b.score - a.score || a.it.id.localeCompare(b.it.id));
  return scored.slice(0, limit).map((s) => s.it);
}

function main(argv) {
  const [cmd = 'help', ...rest] = argv;
  const items = cmd === 'build' ? null : loadIndex();
  switch (cmd) {
    case 'build': {
      const built = buildIndex();
      const byCat = {};
      for (const it of built) byCat[it.category] = (byCat[it.category] || 0) + 1;
      writeFileSync(INDEX, JSON.stringify({ count: built.length, categories: byCat, items: built }, null, 0) + '\n');
      console.log(`Indexed ${built.length} playbooks in ${Object.keys(byCat).length} categories.`);
      break;
    }
    case 'search': {
      const q = rest.join(' ');
      const hits = search(q, items, Number(process.env.CLAUDEMAX_LIMIT) || 8);
      if (!hits.length) { console.log(`No playbook matches "${q}". Try other words or: list`); break; }
      for (const h of hits) console.log(`${h.id.padEnd(38)} ${h.title}\n${' '.repeat(39)}${h.summary}`);
      console.log(`\nRead one with: node scripts/library.mjs show <id>`);
      break;
    }
    case 'show': {
      const hit = items.find((i) => i.id === rest[0]) || search(rest.join(' '), items, 1)[0];
      if (!hit) { console.error(`Not found: ${rest.join(' ')}`); process.exitCode = 1; break; }
      console.log(`# file: ${hit.path}\n`);
      console.log(readFileSync(path.join(ROOT, hit.path), 'utf8'));
      break;
    }
    case 'list': {
      const cat = rest[0];
      const shown = cat ? items.filter((i) => i.category === cat) : items;
      let last = '';
      for (const i of shown) {
        if (i.category !== last) { console.log(`\n[${i.category}]`); last = i.category; }
        console.log(`  ${i.id}  ${i.title}`);
      }
      break;
    }
    case 'stats': {
      const byCat = {};
      for (const i of items) byCat[i.category] = (byCat[i.category] || 0) + 1;
      for (const [c, n] of Object.entries(byCat).sort((a, b) => b[1] - a[1])) console.log(`${String(n).padStart(4)}  ${c}`);
      console.log(`${String(items.length).padStart(4)}  total`);
      break;
    }
    default:
      console.log('Usage: library.mjs search <words> | show <id> | list [category] | stats | build');
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
