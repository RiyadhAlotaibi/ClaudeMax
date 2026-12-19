#!/usr/bin/env node
/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// Per-person workspaces on one shared computer and one Claude account.
//   node profiles.mjs status                         state and people
//   node profiles.mjs base <folder>                  where personal folders live
//   node profiles.mjs add <name> [--folder <name>]   add a person and create their folder
//   node profiles.mjs remove <name>                  forget a person (their folder is kept)
//   node profiles.mjs rules [--lang ar|en]           print the CLAUDE.md block
//   node profiles.mjs apply [--lang ar|en]           write the block into ~/.claude/CLAUDE.md
//   node profiles.mjs setup-done [--lang ar|en]      mark first-run setup as finished
// State: ~/.claude/claudemax/state.json (read by the SessionStart hook).

import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const CLAUDE_DIR = path.join(homedir(), '.claude');
const STATE_DIR = path.join(CLAUDE_DIR, 'claudemax');
const STATE = path.join(STATE_DIR, 'state.json');
const CLAUDE_MD = path.join(CLAUDE_DIR, 'CLAUDE.md');
const START = '<!-- claudemax:profiles:start -->';
const END = '<!-- claudemax:profiles:end -->';

const load = () => (existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { version: 1, setupDone: false, lang: 'ar', people: [] });
const save = (s) => { mkdirSync(STATE_DIR, { recursive: true }); writeFileSync(STATE, JSON.stringify(s, null, 2) + '\n'); };

function flag(args, name, fallback) {
  const i = args.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
}

const folderName = (name) => name.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '').replace(/\s+/g, '-');

function rules(state, lang) {
  const names = state.people.map((p) => p.name);
  if (names.length < 2) return null;
  const ask = lang === 'en'
    ? `"Who am I working with: ${names.join(' or ')}?"`
    : `"معك ${names.join(' أو ')}؟"`;
  const lines = [
    START,
    `# Shared computer: ${names.join(', ')} (managed by ClaudeMax)`,
    '',
    'Several people use this computer and this Claude account. Keep their work apart:',
    `- If the user has not said who they are and the task edits files or saves anything, ask once: ${ask}`,
    '- Once you know, work only for that person until they say otherwise.',
    '- Each person has their own folder. Create and change files only inside it:',
    ...state.people.map((p) => `  - ${p.name}: ${p.folder}`),
    '- Name each session after its owner, for example "<name> - <topic>". In the Claude desktop app, move it to that person\'s sidebar section if one exists.',
    '- Never change one person\'s work at another person\'s request unless they say so explicitly.',
    '- Memory and preferences you learn belong to the person who said them; do not apply them to the others.',
    END,
  ];
  return lines.join('\n');
}

function applyRules(state, lang) {
  const block = rules(state, lang);
  let md = existsSync(CLAUDE_MD) ? readFileSync(CLAUDE_MD, 'utf8') : '';
  if (existsSync(CLAUDE_MD)) copyFileSync(CLAUDE_MD, `${CLAUDE_MD}.claudemax-backup`);
  const re = new RegExp(`${START}[\\s\\S]*?${END}\\n?`);
  if (re.test(md)) md = md.replace(re, block ? block + '\n' : '');
  else if (block) md = (md.trimEnd() ? md.trimEnd() + '\n\n' : '') + block + '\n';
  mkdirSync(CLAUDE_DIR, { recursive: true });
  writeFileSync(CLAUDE_MD, md);
  return block;
}

function main(argv) {
  const args = [...argv];
  const cmd = args.shift() || 'status';
  const state = load();
  const lang = flag(args, 'lang', state.lang || 'ar');
  switch (cmd) {
    case 'status':
      console.log(JSON.stringify({ stateFile: STATE, ...state }, null, 2));
      break;
    case 'base': {
      const dir = path.resolve(args.join(' ') || path.join(homedir(), 'ClaudeWork'));
      mkdirSync(dir, { recursive: true });
      state.base = dir;
      save(state);
      console.log(`Personal folders will live in ${dir}`);
      break;
    }
    case 'add': {
      const folder = flag(args, 'folder', null);
      const name = args.join(' ').trim();
      if (!name) throw new Error('Give a name: add <name>');
      if (state.people.some((p) => p.name === name)) { console.log(`${name} is already added.`); break; }
      const base = state.base || path.join(homedir(), 'ClaudeWork');
      const dir = path.join(base, folderName(folder || name));
      mkdirSync(dir, { recursive: true });
      state.base = base;
      state.people.push({ name, folder: dir, added: new Date().toISOString().slice(0, 10) });
      save(state);
      console.log(`Added ${name}, folder ${dir}`);
      break;
    }
    case 'remove': {
      const name = args.join(' ').trim();
      state.people = state.people.filter((p) => p.name !== name);
      save(state);
      console.log(`Removed ${name}. Their folder was kept.`);
      break;
    }
    case 'rules':
      console.log(rules(state, lang) || 'Add at least two people first.');
      break;
    case 'apply': {
      const block = applyRules(state, lang);
      console.log(block ? `Updated ${CLAUDE_MD} (backup: CLAUDE.md.claudemax-backup).` : `Removed the ClaudeMax block from ${CLAUDE_MD}.`);
      break;
    }
    case 'setup-done':
      state.setupDone = true;
      state.lang = lang;
      state.setupAt = new Date().toISOString();
      save(state);
      console.log('ClaudeMax setup is complete.');
      break;
    default:
      console.log('Usage: profiles.mjs status | base <dir> | add <name> [--folder x] | remove <name> | rules | apply | setup-done [--lang ar|en]');
  }
}

try { main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; }
