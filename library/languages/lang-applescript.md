---
id: lang-applescript
title: AppleScript and JXA
category: languages
tags: [applescript, jxa, macos, osascript, automation, shortcuts]
summary: Automate macOS apps with AppleScript and JavaScript for Automation via osascript, app dictionaries and safe UI scripting.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AppleScript and JXA

**Use when:** controlling Mac apps (Finder, Mail, Safari, Music, Numbers, Notes) from scripts, Shortcuts or the terminal on macOS.

## Quick start
```bash
osascript -e 'tell application "Finder" to get name of every disk'
osascript script.applescript arg1
osascript -l JavaScript -e 'Application("Music").currentTrack.name()'
osacompile -o Tool.app script.applescript      # build an applet
```
Open Script Editor, then File > Open Dictionary to read an app's scriptable commands.

## Snippet
```applescript
-- archive-downloads.applescript: move old PDFs from Downloads into a dated folder
on run argv
    set daysOld to 30
    if (count of argv) > 0 then set daysOld to (item 1 of argv) as integer
    set cutoff to (current date) - (daysOld * days)
    set dl to path to downloads folder
    set stamp to do shell script "date +%Y-%m-%d"
    tell application "Finder"
        set dest to (dl as text) & "Archive-" & stamp
        if not (exists folder dest) then make new folder at dl with properties {name:"Archive-" & stamp}
        set oldFiles to (every file of dl whose name extension is "pdf" and modification date < cutoff)
        repeat with f in oldFiles
            move f to folder dest
        end repeat
        return (count of oldFiles) as text
    end tell
end run
```
```javascript
// JXA equivalent of a quick query
const app = Application.currentApplication(); app.includeStandardAdditions = true;
const n = Application("Finder").home().folders.byName("Downloads").files().length;
app.displayNotification(`${n} files in Downloads`, { withTitle: "ClaudeMax" });
```

## Core moves
- Read the app dictionary first; script the app's object model (`tell application "Mail"`) before UI scripting.
- Pass shell paths safely: `do shell script "ls " & quoted form of POSIX path of f`.
- Convert paths: `POSIX path of aliasRef` and `POSIX file "/Users/x/a.txt"`.
- Handle failures with `try ... on error errMsg number errNum ... end try`.
- JXA: `Application("Safari")`, properties are called as functions (`win.name()`), `ObjC.import("Foundation")` for Cocoa.
- UI scripting via `tell application "System Events" to tell process "App"` only when no dictionary exists.

## Pitfalls
- First run triggers macOS Automation and Accessibility permission prompts (System Settings > Privacy and Security); grant them only with the user (ask first).
- UI scripting breaks when menus, languages or layouts change; prefer dictionary commands.
- `do shell script` runs `/bin/sh` without your shell profile, so PATH lacks Homebrew; use full paths.
- Moving or deleting files through Finder is a real change; preview the list before acting (ask first).

## Done when
- [ ] Script runs from `osascript` with no dialogs except expected permission prompts.
- [ ] All shell interpolation uses `quoted form of`.
- [ ] Errors are caught and reported with a clear message.
- [ ] A dry run listing the affected items was shown before any move or delete.
