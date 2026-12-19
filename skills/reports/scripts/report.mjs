#!/usr/bin/env node
/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// Clean reports in the ClaudeMax house style, as one self-contained HTML file
// and optionally a PDF printed by the installed Edge, Chrome or Brave.
//
//   node report.mjs <input.md|input.json> [--out report.html] [--title "..."]
//                   [--theme shop|night|gold|...] [--subtitle "..."] [--pdf]
//
// Markdown: headings, paragraphs, lists, tables, code, quotes, links, plus
//   ```kpi            one "Label: value" per line, rendered as KPI cards
//   ```note / ```warn  highlighted call-outs
// JSON (for example from pc-care scripts with -Json): numbers and short
// strings become KPI cards, arrays of objects become tables, string arrays
// become lists. Arabic content switches the page to RTL automatically.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CSS = readFileSync(path.join(HERE, '..', '..', 'design-system', 'assets', 'claudemax.css'), 'utf8');

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');

function kpis(lines) {
  const cards = lines.filter((l) => l.includes(':')).map((l) => {
    const i = l.indexOf(':');
    return `<div class="cm-kpi"><b>${inline(l.slice(i + 1).trim())}</b><span>${inline(l.slice(0, i).trim())}</span></div>`;
  });
  return `<div class="kpis">${cards.join('')}</div>`;
}

function table(rows) {
  const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  return `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${
    body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export function markdown(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    const fence = /^```(\w*)/.exec(l);
    if (fence) {
      const block = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) block.push(lines[i]);
      i++;
      if (fence[1] === 'kpi') out.push(kpis(block));
      else if (fence[1] === 'note' || fence[1] === 'warn') out.push(`<div class="callout ${fence[1]}">${block.map(inline).join('<br>')}</div>`);
      else out.push(`<pre><code>${esc(block.join('\n'))}</code></pre>`);
      continue;
    }
    if (/^#{1,4}\s/.test(l)) {
      const level = l.match(/^#+/)[0].length;
      out.push(`<h${level + 1}>${inline(l.replace(/^#+\s*/, ''))}</h${level + 1}>`);
      i++; continue;
    }
    if (/^\|.*\|\s*$/.test(l) && /^\|?\s*:?-{2,}/.test(lines[i + 1] || '')) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      out.push(table(rows)); continue;
    }
    if (/^\s*([-*]|\d+\.)\s/.test(l)) {
      const ordered = /^\s*\d+\./.test(l);
      const items = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s/.test(lines[i])) {
        const t = lines[i++].replace(/^\s*([-*]|\d+\.)\s/, '');
        const box = /^\[( |x)\]\s/.exec(t);
        items.push(box ? `<li class="check ${box[1] === 'x' ? 'done' : ''}">${inline(t.slice(4))}</li>` : `<li>${inline(t)}</li>`);
      }
      out.push(`<${ordered ? 'ol' : 'ul'}>${items.join('')}</${ordered ? 'ol' : 'ul'}>`); continue;
    }
    if (/^>\s?/.test(l)) {
      const q = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${q.map(inline).join('<br>')}</blockquote>`); continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(l.trim())) { out.push('<hr>'); i++; continue; }
    if (!l.trim()) { i++; continue; }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#|```|\||>|\s*([-*]|\d+\.)\s)/.test(lines[i])) para.push(lines[i++]);
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('\n');
}

const label = (k) => String(k).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').replace(/^./, (c) => c.toUpperCase());

const META_KEYS = new Set(['tool', 'time', 'title']);

export function fromJson(data) {
  const parts = [];
  const show = (v) => (v === true ? 'Yes' : v === false ? 'No' : v);
  const entries = Object.entries(data).filter(([k]) => !k.startsWith('_') && !META_KEYS.has(k));
  const isShort = (v) => typeof v === 'number' || typeof v === 'boolean' || (typeof v === 'string' && v.length <= 16);
  const issues = data.issues || data.findings || data.warnings;
  if (Array.isArray(issues) && issues.length && issues.every((x) => typeof x === 'string')) {
    parts.push(`<div class="callout warn"><strong>${issues.length} ${issues.length === 1 ? 'issue' : 'issues'}</strong><br>${issues.map(inline).join('<br>')}</div>`);
  }
  const short = entries.filter(([, v]) => isShort(v));
  if (short.length) parts.push(kpis(short.map(([k, v]) => `${label(k)}: ${show(v)}`)));
  const long = entries.filter(([, v]) => typeof v === 'string' && !isShort(v) && v.length <= 160);
  if (long.length) {
    parts.push(`<h2>Overview</h2><div class="table-wrap"><table><tbody>${long.map(([k, v]) => `<tr><th>${esc(label(k))}</th><td>${inline(v)}</td></tr>`).join('')}</tbody></table></div>`);
  }
  for (const [k, v] of entries) {
    if (v === issues) continue;
    if (typeof v === 'string' && v.length > 160) parts.push(`<h2>${esc(label(k))}</h2><p>${inline(v)}</p>`);
    else if (Array.isArray(v) && v.length && v.every((x) => typeof x !== 'object')) parts.push(`<h2>${esc(label(k))}</h2><ul>${v.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`);
    else if (Array.isArray(v) && v.length) {
      const cols = [...new Set(v.flatMap((r) => Object.keys(r || {})))];
      const cell = (x) => (x && typeof x === 'object' ? esc(JSON.stringify(x)) : esc(x));
      parts.push(`<h2>${esc(label(k))}</h2><div class="table-wrap"><table><thead><tr>${cols.map((c) => `<th>${esc(label(c))}</th>`).join('')}</tr></thead><tbody>${
        v.map((r) => `<tr>${cols.map((c) => `<td>${cell(r?.[c])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (v && typeof v === 'object' && !Array.isArray(v)) {
      parts.push(`<h2>${esc(label(k))}</h2><div class="table-wrap"><table><tbody>${
        Object.entries(v).map(([a, b]) => `<tr><th>${esc(label(a))}</th><td>${b && typeof b === 'object' ? esc(JSON.stringify(b)) : esc(b)}</td></tr>`).join('')}</tbody></table></div>`);
    }
  }
  return parts.join('\n');
}

export function page({ title, subtitle, body, theme = 'shop', lang }) {
  const rtl = lang === 'ar' || (!lang && /[\u0600-\u06FF]/.test(title + body.slice(0, 4000)));
  const date = new Date().toLocaleDateString(rtl ? 'ar-SA-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
  return `<!DOCTYPE html>
<html lang="${rtl ? 'ar' : 'en'}" dir="${rtl ? 'rtl' : 'ltr'}" data-theme="${esc(theme)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="generator" content="ClaudeMax by Riyadh Alotaibi">
<title>${esc(title)}</title>
<style>
${CSS}
body { margin: 0; }
.report { max-width: 980px; margin: 0 auto; padding: 56px 40px 80px; }
.report-head { padding: 40px; border-radius: var(--cm-radius-lg); background: var(--cm-grad); border: 1px solid var(--cm-line); margin-bottom: 36px; position: relative; overflow: hidden; }
.report-head .cm-h1 { margin: 14px 0 8px; }
.report-head .meta { color: var(--cm-muted); font-size: 14px; }
.report h2 { font-size: 22px; font-weight: 600; margin: 40px 0 14px; letter-spacing: -.01em; }
.report h3 { font-size: 17px; font-weight: 600; margin: 28px 0 10px; }
.report h4, .report h5 { font-size: 15px; margin: 20px 0 8px; }
.report p, .report li { color: var(--cm-ink-2); }
.report a { color: var(--cm-accent); text-decoration: underline; text-underline-offset: 3px; }
.kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; margin: 18px 0 8px; }
.kpis .cm-kpi b { font-size: 26px; word-break: break-word; }
.table-wrap { overflow-x: auto; border: 1px solid var(--cm-line); border-radius: var(--cm-radius); }
table { width: 100%; border-collapse: collapse; font-size: 14px; }
th, td { text-align: start; padding: 11px 14px; border-bottom: 1px solid var(--cm-line); vertical-align: top; }
thead th { background: var(--cm-surface); font-weight: 600; font-size: 12.5px; letter-spacing: .04em; text-transform: uppercase; color: var(--cm-muted); }
tbody tr:last-child td, tbody tr:last-child th { border-bottom: 0; }
tbody th { width: 34%; font-weight: 500; color: var(--cm-muted); }
pre { background: var(--cm-surface); border: 1px solid var(--cm-line); border-radius: var(--cm-radius-sm); padding: 16px; overflow-x: auto; font: 13px/1.6 var(--cm-mono); direction: ltr; }
code { font-family: var(--cm-mono); font-size: .92em; background: var(--cm-surface); padding: 1px 6px; border-radius: 6px; }
pre code { background: none; padding: 0; }
blockquote { margin: 18px 0; padding: 14px 20px; border-inline-start: 3px solid var(--cm-accent); background: var(--cm-surface); border-radius: 0 var(--cm-radius-sm) var(--cm-radius-sm) 0; }
.callout { margin: 18px 0; padding: 16px 20px; border-radius: var(--cm-radius); background: var(--cm-surface); border: 1px solid var(--cm-line); }
.callout.warn { background: color-mix(in srgb, #ff7a6b 12%, var(--cm-bg)); border-color: color-mix(in srgb, #ff7a6b 35%, transparent); }
li.check { list-style: none; margin-inline-start: -18px; }
li.check::before { content: ''; display: inline-block; width: 14px; height: 14px; border: 1.5px solid var(--cm-muted); border-radius: 4px; margin-inline-end: 10px; vertical-align: -2px; }
li.check.done::before { background: var(--cm-accent); border-color: var(--cm-accent); }
hr { border: 0; border-top: 1px solid var(--cm-line); margin: 36px 0; }
.report-foot { margin-top: 56px; padding-top: 18px; border-top: 1px solid var(--cm-line); color: var(--cm-muted); font-size: 12.5px; display: flex; justify-content: space-between; gap: 12px; }
@media print { .report { padding: 0; } .report-head { break-inside: avoid; } table, .cm-kpi, .callout { break-inside: avoid; } @page { margin: 16mm; } }
</style>
</head>
<body class="cm">
<main class="report">
  <header class="report-head cm-mesh">
    <span class="cm-eyebrow">${rtl ? 'تقرير' : 'Report'}</span>
    <h1 class="cm-h1">${esc(title)}</h1>
    <div class="meta">${subtitle ? `${esc(subtitle)} - ` : ''}${esc(date)}</div>
  </header>
  ${body}
  <footer class="report-foot"><span>${esc(title)}</span><span>ClaudeMax</span></footer>
</main>
</body>
</html>
`;
}

function findBrowser() {
  const pf = process.env.ProgramFiles || 'C:\\Program Files';
  const pf86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
  const la = process.env.LOCALAPPDATA || '';
  const candidates = [
    path.join(pf86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'), path.join(pf, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    path.join(pf, 'Google', 'Chrome', 'Application', 'chrome.exe'), path.join(la, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    path.join(la, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'), path.join(pf, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
  ];
  return candidates.find((c) => existsSync(c));
}

function main(argv) {
  const args = [...argv];
  const opt = (name, fb) => { const i = args.indexOf(`--${name}`); if (i === -1) return fb; const v = args[i + 1]; args.splice(i, 2); return v; };
  const has = (name) => { const i = args.indexOf(`--${name}`); if (i === -1) return false; args.splice(i, 1); return true; };
  const pdf = has('pdf');
  const out = opt('out', null);
  const theme = opt('theme', 'shop');
  const lang = opt('lang', null);
  let title = opt('title', null);
  const subtitle = opt('subtitle', '');
  const input = args[0];
  if (!input) { console.log('Usage: report.mjs <input.md|input.json> [--out file.html] [--title ..] [--theme shop] [--pdf]'); return; }
  const raw = readFileSync(input, 'utf8').replace(/^\uFEFF/, '');
  let body;
  if (input.endsWith('.json')) {
    const data = JSON.parse(raw);
    title ||= data.title || label(data.tool || path.basename(input, '.json'));
    body = fromJson(data);
  } else {
    const h1 = /^#\s+(.+)$/m.exec(raw);
    title ||= h1 ? h1[1].trim() : path.basename(input, path.extname(input));
    body = markdown(h1 ? raw.replace(h1[0], '') : raw);
  }
  const html = page({ title, subtitle, body, theme, lang });
  const htmlOut = out || input.replace(/\.(md|json|markdown)$/i, '') + '.html';
  writeFileSync(htmlOut, html);
  console.log(`HTML: ${path.resolve(htmlOut)}`);
  if (pdf) {
    const browser = findBrowser();
    if (!browser) { console.error('No Edge, Chrome or Brave found for PDF output. Open the HTML and print to PDF.'); process.exitCode = 1; return; }
    const pdfOut = path.resolve(htmlOut.replace(/\.html?$/i, '') + '.pdf');
    execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdfOut}`, pathToFileURL(path.resolve(htmlOut)).href], { stdio: 'ignore', timeout: 90000 });
    console.log(`PDF:  ${pdfOut}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
