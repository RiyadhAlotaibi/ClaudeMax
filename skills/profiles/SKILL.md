---
name: profiles
description: Shared computer support - one Claude account used by several people (for example brothers or a team) with a separate folder, separate work and their own sessions for each person. Use when the user says who they are ("أنا تميم"), adds or removes a person, or when work must stay apart per person.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Profiles: one computer, several people

ClaudeMax keeps a list of people in `~/.claude/claudemax/state.json` and writes rules for you into a marked block of `~/.claude/CLAUDE.md`, so every future session knows them.

Script: `skills/profiles/scripts/profiles.mjs` under the plugin root (two folders above this skill's base directory).

```bash
node profiles.mjs status                      # people, folders, setup state
node profiles.mjs base "D:/Work"              # where personal folders live (default ~/ClaudeWork)
node profiles.mjs add "رياض"                   # creates D:/Work/رياض
node profiles.mjs add "تميم" --folder tamim    # custom folder name
node profiles.mjs remove "Faisal"             # forgets the person, keeps the folder
node profiles.mjs rules --lang ar             # preview the CLAUDE.md block
node profiles.mjs apply --lang ar             # write it (backup: CLAUDE.md.claudemax-backup)
```

## Working rules

1. If the person is unknown and the task edits files or saves anything, ask once: "معك مين؟" with the names as choices. Pure questions need no identification.
2. Once known, work only for that person until they say otherwise. Create and change files only inside their folder.
3. Name the session after the owner: "<name> - <topic>". If the app offers sidebar or session tools (sections, groups, titles), put the session in that person's section, creating it if missing.
4. Never change one person's work because another person asked, unless they clearly say so.
5. Preferences and memories belong to the person who stated them. Save them with the person's name in the memory, never as global facts.
6. When a new person appears ("أنا فيصل"), offer to add them: one `add` and one `apply`.

## Limits to state honestly

All people share one Claude account, so usage limits and the conversation list are shared. Folders and rules keep the work apart; they are not a security boundary. For real privacy each person needs their own Windows user or Claude account.
