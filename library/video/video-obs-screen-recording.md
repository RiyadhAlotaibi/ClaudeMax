---
id: video-obs-screen-recording
title: Screen recording with OBS
category: video
tags: [obs, screen-recording, tutorial, settings, nvenc, webcam]
summary: Configure OBS Studio for crisp screen recordings and tutorials with the right encoder, rate control, audio and scenes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Screen recording with OBS

**Use when:** recording tutorials, app demos, coding sessions or webinars on Windows, macOS or
Linux with professional quality.

## Quick start: Install
```bash
winget install OBSProject.OBSStudio     # Windows (ask first)
brew install --cask obs                 # macOS (ask first)
```

## Recommended settings
```text
Settings > Video
  Base (canvas)        1920x1080 (or 2560x1440 for 4K-ready zooms)
  Output (scaled)      same as base
  FPS                  60 for UI and code, 30 for talking head
Settings > Output > Mode: Advanced > Recording
  Type                 Standard
  Recording format     Fragmented MP4 (or MKV, then remux)
  Video encoder        NVIDIA NVENC HEVC / AMD HW H.265 / Apple VT HEVC, else x264
  Rate control         CQP, CQ level 18 to 20 (x264: CRF 16 to 18, preset veryfast)
  Keyframe interval    2 s
Settings > Audio
  Sample rate 48 kHz, mic as Mic/Aux, desktop audio separate track
  Recording > Audio track: enable tracks 1 and 2 (1 = mic, 2 = desktop) for separate editing
Filters on Mic
  Noise Suppression (RNNoise) > Compressor (ratio 3:1, threshold -18 dB) > Limiter (-1 dB)
```

## Core moves
- Use Fragmented MP4 or MKV so a crash does not corrupt the whole recording. Remux MKV with File > Remux Recordings or `ffmpeg -i rec.mkv -c copy rec.mp4`.
- Record at 1440p canvas when you plan to zoom in during editing. Zooms on 1080p look soft.
- Increase OS zoom (125 to 150 percent) and editor font size (18 to 22 px) so code is readable on phones.
- Scenes: "Screen", "Screen plus cam" (cam bottom corner, 20 percent width), "Cam full". Switch with hotkeys.
- Hide notifications: Windows Focus Assist or macOS Do Not Disturb before recording.
- Command line start: `obs64.exe --startrecording --scene "Screen" --minimize-to-tray` (Windows).
- Do a 10 s test recording and check audio levels peak around -12 to -6 dB.

## Pitfalls
- Recording a 4K display scaled to 1080p blurs text. Record the region you need or set canvas to native.
- Desktop and mic on one track make ducking and cleanup impossible later.
- Variable frame rate from some encoders causes audio drift in editors. OBS records CFR by default, keep it.
- Passwords, tokens and personal tabs visible on screen. Use a clean browser profile for recordings.

## Done when
- [ ] Test recording reviewed for sharp text and clean audio.
- [ ] Mic and desktop audio on separate tracks.
- [ ] No private information on screen.
- [ ] Files remuxed to MP4 for editing.
