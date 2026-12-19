---
id: work-voice-note-to-tasks
title: Turning a voice note into tasks
category: productivity
tags: [voice-notes, transcription, whisper, tasks, arabic, action-items]
summary: Transcribe a voice note locally with Whisper, including Arabic, then turn the rambling into a clean, prioritized task list with owners and dates.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Turning a voice note into tasks

**Use when:** the user sends a WhatsApp or phone voice note with ideas, requests or a plan, and wants actionable tasks.

## Quick start: transcribe locally
```bash
# whisper.cpp or faster-whisper keep audio on the device (install: ask first)
pip install faster-whisper
python - <<'PY'
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")     # "medium" for better Arabic
segs, info = m.transcribe("note.ogg", language=None, vad_filter=True)
print("language:", info.language)
open("note.txt", "w", encoding="utf-8").write("\n".join(s.text.strip() for s in segs))
PY
```
WhatsApp `.opus` or `.ogg` files work directly (ffmpeg is used under the hood). Mixed Arabic and English speech: leave `language=None` for auto-detect, or force `"ar"` if most of it is Arabic.

## Then: extract tasks
Read the transcript and produce:
```markdown
## Tasks from voice note (2026-12-19, 3:42)
| # | Task (verb first)                              | Owner | Due        | Priority |
|---|------------------------------------------------|-------|------------|----------|
| 1 | Add Tamara payment option to checkout          | Omar  | 2026-12-23 | High     |
| 2 | Redesign the product card with gold accents    | Sara  | -          | Medium   |
| 3 | Ask supplier for new oud prices                | Sara  | 2026-12-21 | High     |

## Ideas (not tasks yet)
- Ramadan landing page, maybe a countdown

## Questions to confirm
- "Next week" for task 1: Monday 22nd or end of week?
```

## Core moves
- One task per line, starting with a verb, small enough to finish in a day or less; split big ones.
- Convert relative dates ("bukra", "next Thursday") to real dates from the note's date, and flag guesses in Questions.
- Separate tasks, ideas and decisions; voice notes mix all three.
- Keep the speaker's meaning, not their filler words; quote the original phrase in Arabic when the meaning is uncertain.
- Map tasks into the user's tracker format (GitHub issues, Notion, a `TODO.md`) only after they approve the list.
- Long notes: add timestamps from the segments (`s.start`) next to each task for easy re-listening.

## Pitfalls
- Uploading private voice notes to online transcription sites without asking. Default to local transcription.
- Inventing owners or deadlines that were not said. Leave them blank or ask.
- Whisper hallucinates text on silence; `vad_filter=True` reduces it. Skim the transcript for repeated phrases.

## Done when
- [ ] The transcript is saved next to the audio.
- [ ] Tasks, ideas and questions are separated.
- [ ] Every task has a verb and, when stated, an owner and a real date.
- [ ] The user confirmed the list before it went into any tracker.
