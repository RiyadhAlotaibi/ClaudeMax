---
name: edit
description: Precise editing of specific files - change exactly the requested parts of code, config, text, JSON, CSV, Markdown, Word, Excel or PDF files without breaking formatting, encoding or anything else. Use when the user asks to change, fix, translate or update particular lines, sections, values or files.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Precise file editing

## Rules

1. Read the exact region first. Search for the anchor text, then read around it. Never edit from memory.
2. Make the smallest change that does the job. Do not reformat, reorder or "improve" untouched parts.
3. Keep the file's encoding, line endings (CRLF or LF), BOM, indentation (tabs or spaces) and trailing newline. Check with `file <path>` or a byte peek when unsure.
4. Use exact string replacement with an anchor that occurs once. If it occurs many times, widen the anchor or use replace all on purpose.
5. Verify after editing: run the parser, linter, build or tests; for JSON, YAML and XML parse the file; for config, start the app.
6. Report the change as a short before and after.

## By file type

| Type | How |
| --- | --- |
| Code, text, Markdown | Edit tool with unique anchors; run the formatter only if the project uses one |
| JSON | Edit text for one value to keep key order and comments; for big changes load, change and dump with the same indent |
| YAML | Mind indentation and quoting; parse after editing |
| CSV | Use a CSV parser, never split on commas by hand; keep the delimiter and quoting |
| .env and secrets | Never print secret values; change only the named key |
| Word (.docx), Excel (.xlsx), PowerPoint (.pptx) | Use python-docx, openpyxl or python-pptx, or the matching document skill; keep styles |
| PDF | Edit the source when possible; otherwise use a PDF tool for text, pages, merge, split or redact |
| Images | Use a script (Pillow, ImageMagick, sharp) for resize, crop, convert, compress |

## Many files at once

- List the targets first and show the count.
- For a mechanical change use a script with a dry run that prints what would change, then apply.
- For changes that need judgment per file, split across parallel subagents by folder.
- Keep a way back: work in git, or copy originals to a backup folder first.

## Arabic text

Keep Arabic as UTF-8. Do not reverse words or insert direction marks unless the target needs them. In code, keep Arabic in string literals and resource files, not in identifiers.
