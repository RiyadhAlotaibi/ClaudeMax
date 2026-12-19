---
id: work-meeting-action-items
title: Meeting notes to action items
category: productivity
tags: [meetings, action-items, minutes, decisions, follow-up, transcript]
summary: Convert meeting notes or transcripts into decisions, action items with owners and dates, open questions and a ready-to-send recap draft.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Meeting notes to action items

**Use when:** after a call or meeting, from rough notes, a transcript, or a recording transcribed with `work-voice-note-to-tasks`.

## Quick start: output format
```markdown
# Store launch sync - 2026-12-19 (30 min)
Attendees: Sara, Omar, Faisal

## Decisions
- Launch date fixed: 2027-01-05.
- Shipping: Aramex only for launch; SMSA after month one.

## Action items
| # | Action (verb first)                         | Owner  | Due        | Status |
|---|---------------------------------------------|--------|------------|--------|
| 1 | Finish checkout RTL fixes                   | Omar   | 2026-12-23 | Open   |
| 2 | Upload 40 product photos (WebP, 1600px)     | Sara   | 2026-12-22 | Open   |
| 3 | Confirm Aramex contract rates               | Faisal | 2026-12-21 | Open   |

## Open questions
- Free shipping threshold: 200 or 300 SAR? (owner: Faisal, by 2026-12-21)

## Parking lot
- Loyalty program (see spec draft)
```

## Method
1. Scan for decision language: "we agreed", "let's go with", "final", "اتفقنا", "خلاص".
2. Scan for commitments: "I will", "can you", "by Monday", "أنا أسوي", "عليك".
3. Every action gets one owner (a person, not "team") and a real date. Missing ones go to Open questions.
4. Separate discussion from outcomes; the notes keep outcomes only.
5. Draft a short recap message for the attendees.

## Recap draft (the user reviews and sends it)
```
Subject: Recap - Store launch sync (19 Dec)
Decisions: launch 5 Jan; Aramex only at launch.
Actions: Omar - checkout RTL fixes (23 Dec); Sara - 40 product photos (22 Dec); Faisal - Aramex rates (21 Dec).
Open: free shipping threshold, Faisal to propose by 21 Dec.
```

## Core moves
- Keep action text specific and checkable ("Upload 40 photos"), not vague ("work on photos").
- Convert relative dates to absolute ones using the meeting date.
- Link actions to the tracker the team uses (GitHub issues, Notion) once the user approves.
- Next meeting starts by reviewing the previous action table; update Status (Open, Done, Blocked).
- Store minutes in the project knowledge base (`work-project-notes`), named `meetings/2026-12-19-launch-sync.md`.

## Pitfalls
- Assigning owners or deadlines nobody agreed to. Mark them as questions instead.
- Sending the recap automatically. Prepare a draft (`auto-email-drafts`); the user sends it.
- Including sensitive side remarks from a transcript in a recap. Keep recaps to decisions and actions.

## Done when
- [ ] Decisions, actions, open questions and parking lot are separated.
- [ ] Every action has one owner and an absolute date or is listed as a question.
- [ ] A recap draft is ready for the user to send.
- [ ] The minutes are saved in the project notes.
