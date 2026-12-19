---
id: video-storyboard-template
title: Storyboard template
category: video
tags: [storyboard, planning, shot-list, animatic, pre-production]
summary: Plan any video with a scene-by-scene storyboard table, shot list and animatic before filming or animating.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Storyboard template

**Use when:** before producing any video longer than 10 s, to align the client, the editor and
Claude on what each second shows and says.

## Quick start: Template
```markdown
# Storyboard: <project> v1
Format: 1080x1920, 30 fps, 20 s | Platform: TikTok, Snapchat | Theme: gold on noir
Goal: drive orders for Royal Oud | CTA: اطلب الآن، شحن مجاني

| # | Time      | Visual (shot, framing, motion)          | On-screen text        | Audio (VO, music, SFX)       | Asset            |
|---|-----------|-----------------------------------------|-----------------------|------------------------------|------------------|
| 1 | 0.0-2.0   | Macro of oud smoke, slow push-in        | "ريحة تفرض حضورك"      | VO line 1, low drone         | smoke.mp4        |
| 2 | 2.0-5.0   | Bottle rotates 180, gold light sweep    | Royal Oud             | whoosh on cut, music starts  | bottle.png       |
| 3 | 5.0-11.0  | 3 benefit cards stagger in, 2 s each    | ثبات ٢٤ ساعة ...        | VO lines 2 to 4              | icons.svg        |
| 4 | 11.0-15.0 | Customer review card, 5 stars count up  | "أفخم عطر جربته"        | soft chime on stars          | review.png       |
| 5 | 15.0-20.0 | Price, code, logo reveal                | ١٩٩ ر.س، كود RIYADH     | logo sting, VO CTA           | logo.svg         |
```

## Shot list (for filmed content)
```markdown
| Shot | Scene | Type        | Lens/Move        | Notes                     | Done |
|------|-------|-------------|------------------|---------------------------|------|
| A1   | 1     | Macro       | 100mm, slider in | black velvet, side light  | [ ]  |
| A2   | 2     | Product 360 | turntable        | 2 laps, 60 fps            | [ ]  |
```

## Core moves
- Columns that always exist: time, visual, text, audio, asset. Missing audio planning is the most common gap.
- Add thumbnail sketches or AI reference frames per row for visual alignment. Stick figures are fine.
- Build an animatic: drop one still per row on a timeline with the scratch voiceover to test pacing before full production.
- Version the board (`v1`, `v2`) and record client approvals per version.
- Map each row to a Remotion `<Series.Sequence>` (durationInFrames = seconds x fps) so the board becomes code.
- Keep text in the board exactly as it will appear, including Arabic spelling and numerals style.

## Pitfalls
- Vague rows ("cool product shot") lead to reshoots. Specify framing, motion and duration.
- Boards without total runtime math overshoot platform limits.
- Forgetting safe zones: mark text rows that must stay inside the safe box for 9:16.
- Skipping approval on the board and going straight to animation multiplies revision cost.

## Done when
- [ ] Every second of the video is covered by a row.
- [ ] Audio and assets planned for every row.
- [ ] Animatic reviewed for pacing.
- [ ] Board version approved before production.
