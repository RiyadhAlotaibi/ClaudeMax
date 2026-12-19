---
id: video-davinci-resolve
title: DaVinci Resolve workflow
category: video
tags: [davinci-resolve, editing, color, fairlight, deliver, proxies]
summary: Edit, grade, mix and deliver in DaVinci Resolve with proxies, a node tree, Fairlight loudness and export presets.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# DaVinci Resolve workflow

**Use when:** editing longer videos, interviews or ads that need serious color grading and audio
mixing, with the free or Studio version of Resolve.

## Quick start: Project setup
```text
Project Settings > Master Settings
  Timeline resolution    1920x1080 or 1080x1920 (vertical)
  Timeline frame rate    match the camera (set before importing, cannot change later)
  Playback frame rate    same
Color Management
  Color science          DaVinci YRGB Color Managed
  Output color space     Rec.709 Gamma 2.4 (SDR web)
Media
  Optimized/proxy media  ProRes Proxy or DNxHR LB, half resolution
```

## Page by page
```text
Media      import, organize bins (A-roll, B-roll, Music, SFX, GFX), sync audio by waveform
Cut        fast assembly, Source Tape, Smart Reframe (Studio) for 9:16
Edit       fine edit, J and L cuts, titles, adjustment clips
Fusion     motion graphics, tracking, compositing
Color      nodes: 1 balance > 2 exposure > 3 contrast > 4 sat > 5 skin qualifier > 6 look LUT > 7 output
Fairlight  voice EQ, compressor, ducking via sidechain, loudness meter
Deliver    render presets per platform
```

## Core moves
- Generate proxies on import (right-click, Generate Proxy Media) for 4K or H.265 footage. Toggle with Playback, Use Proxy Media if Available.
- Keyboard: `B` blade, `A` select, `Ctrl+B` cut at playhead, `Shift+Z` fit timeline, `Alt+Y` select clips forward.
- Grade one hero shot, save a still (Grab Still), then apply to similar shots and refine.
- Fairlight loudness: set the meter to target -14 LUFS (Fairlight settings), and use Normalize Audio Levels on clips (Clip, Normalize).
- Deliver presets: YouTube 1080p H.264 (built-in), plus a custom preset for vertical 1080x1920 at 12 to 16 Mbps.
- Arabic titles: render titles from Remotion or After Effects as ProRes 4444 with alpha and import them. Text+ RTL support varies by version, so test shaping before relying on it.
- Use Render Queue to export all aspect ratios overnight.

## Pitfalls
- Timeline frame rate cannot be changed after media is added. Decide before importing.
- Editing long-GOP H.265 phone footage without proxies stutters on most laptops.
- Applying a creative LUT on the first node before balancing gives inconsistent shots.
- Free version limits (no hardware H.265 encode on some systems, some AI features Studio only). Check before promising features.

## Done when
- [ ] Project settings set before import, color managed for Rec.709.
- [ ] Shots matched and graded with a consistent node tree.
- [ ] Final mix at -14 LUFS, true peak under -1 dBTP.
- [ ] Rendered with the correct preset per platform.
