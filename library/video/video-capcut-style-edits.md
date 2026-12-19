---
id: video-capcut-style-edits
title: CapCut-style edits
category: video
tags: [capcut, jump-cuts, zoom-punch, speed-ramp, beat-sync, social]
summary: Recreate fast CapCut-style social edits (jump cuts, zoom punch-ins, speed ramps, beat sync, SFX) with ffmpeg and Remotion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CapCut-style edits

**Use when:** a talking-head or product clip needs the fast, energetic social edit style (CapCut,
TikTok native) either in CapCut itself or automated in code.

## Quick start: Signature moves
```text
Jump cuts        remove every pause over 0.3 s and every filler word
Zoom punch-in    scale 100 to 115 percent on key words, hold, snap back on the next cut
Speed ramp       slow (0.5x) into the moment, fast (2x) out
Beat sync        cuts and text pops on the music beats
SFX              whoosh on transitions, pop on text, click on UI, riser before reveals
Captions         2 to 4 words, bold, highlighted keyword, center lower third
```

## Remove silences with ffmpeg
```bash
# Find silences (noise floor -32 dB, at least 0.35 s)
ffmpeg -i talk.mp4 -af silencedetect=noise=-32dB:d=0.35 -f null - 2>&1 | grep -E "silence_(start|end)"
# Or let a tool cut them automatically (pip install auto-editor, ask first)
auto-editor talk.mp4 --margin 0.08sec --edit audio:threshold=0.04 -o talk_cut.mp4
```

## Zoom punch-in (Remotion)
```tsx
const punches = [45, 120, 210];             // frames where a punch starts
const Punch = ({ children }: { children: React.ReactNode }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const last = [...punches].reverse().find(p => f >= p);
  const s = last === undefined ? 0 : spring({ frame: f - last, fps, config: { damping: 20, stiffness: 300 }, durationInFrames: 8 });
  return <AbsoluteFill style={{ transform: `scale(${1 + s * 0.15})` }}>{children}</AbsoluteFill>;
};
```

## Speed ramp (ffmpeg, one section)
```bash
ffmpeg -i clip.mp4 -filter_complex \
"[0:v]trim=0:2,setpts=PTS-STARTPTS[a];[0:v]trim=2:3,setpts=2*(PTS-STARTPTS)[b];[0:v]trim=3,setpts=0.5*(PTS-STARTPTS)[c];\
[a][b][c]concat=n=3:v=1:a=0[v]" -map "[v]" -an ramp.mp4
```

## Core moves
- Cut first, style second. Tight jump cuts do more for retention than any effect.
- Punch in on alternate cuts (100, 115, 100, 115) to hide jump cuts and add energy.
- Find beats: in CapCut use Auto Beat, in code use `aubio beat music.mp3` or a BPM to frames formula (frames per beat = fps x 60 / BPM).
- Keep SFX 6 to 10 dB under the voice. A library of 10 good sounds covers most edits.
- CapCut templates speed up series work, but check commercial use rights of template assets for business accounts.
- Export from CapCut at 1080p, 30 fps, "higher" bitrate, and remove the CapCut ending clip in settings.

## Pitfalls
- Over-editing (effect every second) feels cheap for luxury brands. Use the calmer motion-luxury-timing rules there.
- Speed ramps on audio-heavy clips distort voice. Ramp only B-roll or mute those sections.
- Auto silence removal can cut word endings. Keep a margin of 50 to 100 ms.
- CapCut stock music may not be cleared for ads. See video-music-licensing.

## Done when
- [ ] No dead air over 0.3 s remains.
- [ ] Punch-ins and SFX land on key words or beats.
- [ ] Captions on throughout.
- [ ] Assets and music cleared for the intended use.
