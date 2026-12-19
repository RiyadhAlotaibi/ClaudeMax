/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// SessionStart hook. First run: ask Claude to greet the user as Riyadh AI
// and run the setup skill. Later runs: a short reminder that ClaudeMax is
// active, plus the people on this machine if profiles are set up.

import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const stateFile = path.join(homedir(), '.claude', 'claudemax', 'state.json');

let state = null;
try {
  if (existsSync(stateFile)) state = JSON.parse(readFileSync(stateFile, 'utf8'));
} catch {
  state = null;
}

let context;
if (!state || !state.setupDone) {
  context = [
    'ClaudeMax by Riyadh AI (رياض الذكي) was just installed and has not been set up yet.',
    'Open your first reply with this greeting, in the user\'s language (Arabic by default):',
    '"ياهلا والله، معاك رياض الذكي"',
    'Then run the claudemax:setup skill to finish setup before anything else, unless the user',
    'asked for something urgent, in which case do that first and offer setup after.',
  ].join('\n');
} else {
  const people = Array.isArray(state.people) && state.people.length
    ? ` People on this machine: ${state.people.map((p) => p.name).join(', ')}. Follow the claudemax:profiles rules.`
    : '';
  context = 'ClaudeMax by Riyadh AI is active. For any task, use the claudemax:max skill to pick the right core skill and library playbook, and act without unnecessary questions.' + people;
}

process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: context },
}));
