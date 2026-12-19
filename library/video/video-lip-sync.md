---
id: video-lip-sync
title: Lip sync basics
category: video
tags: [lip-sync, rhubarb, visemes, character, mascot, animation]
summary: Sync a 2D character or mascot mouth to voiceover with Rhubarb visemes, mouth shape sets and Remotion playback.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Lip sync basics

**Use when:** an animated mascot, avatar or illustrated character must talk in sync with a
voiceover, in Arabic or English.

## Quick start: Generate mouth cues with Rhubarb Lip Sync
```bash
# Download from github.com/DanielSWolf/rhubarb-lip-sync releases (ask first)
rhubarb -f json -o mouth.json --extendedShapes GHX vo.wav                 # English
rhubarb -f json -o mouth.json -r phonetic --extendedShapes GHX vo_ar.wav  # Arabic or other languages
```
Output:
```json
{ "mouthCues": [ { "start": 0.00, "end": 0.12, "value": "X" }, { "start": 0.12, "end": 0.31, "value": "B" } ] }
```

## Mouth shapes (draw one image per shape)
```text
A  closed, M B P            E  slightly rounded, "o" as in off
B  slightly open, most      F  puckered, "oo", W
   consonants               G  teeth on lip, F V
C  open, "e" "a"            H  tongue up, L
D  wide open, "aa" (آ)      X  idle, rest
```

## Remotion playback
```tsx
import cues from "../public/mouth.json";
const MOUTH: Record<string, string> = { A: "m_A.png", B: "m_B.png", C: "m_C.png", D: "m_D.png",
  E: "m_E.png", F: "m_F.png", G: "m_G.png", H: "m_H.png", X: "m_X.png" };

export const Mascot = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const t = f / fps;
  const cue = cues.mouthCues.find(c => t >= c.start && t < c.end) ?? { value: "X" };
  return (
    <AbsoluteFill>
      <Img src={staticFile("mascot_body.png")} />
      <Img src={staticFile(`mouths/${MOUTH[cue.value]}`)} style={{ position: "absolute", left: 512, top: 610, width: 160 }} />
      <Audio src={staticFile("vo_ar.wav")} />
    </AbsoluteFill>
  );
};
```

## Core moves
- Lip sync reads at 12 to 15 mouth changes per second max. Hold each shape at least 2 frames at 30 fps.
- Shift mouth cues 1 to 2 frames earlier than audio. Viewers perceive the sound slightly late otherwise.
- Add secondary motion: blinks every 2 to 5 s, small head bobs on stressed syllables, eyebrow raises on questions.
- Arabic: the phonetic recognizer works without a language model. Check open vowels (آ, ا) map to D or C and adjust by hand where needed.
- After Effects: import the cues with a time remap on a mouth precomp, or use the Rhubarb AE script.
- For realistic AI lip sync on real footage, use dedicated services and only with the person's explicit consent.

## Pitfalls
- Noisy audio with music confuses the recognizer. Run Rhubarb on the clean voice stem.
- Mouth images with different sizes or anchor points jitter. Export all shapes from one artboard with the same canvas.
- Over-animated mouths (every phoneme visible) look frantic. Simplify fast passages.
- Deepfake-style lip sync of real people without consent is unethical and often illegal. Never do it.

## Done when
- [ ] Mouth matches speech within 1 to 2 frames.
- [ ] All shapes share size and anchor.
- [ ] Blinks and secondary motion added.
- [ ] Consent recorded for any real person likeness.
