---
id: video-youtube-intro-outro
title: YouTube intro and outro
category: video
tags: [youtube, intro, outro, end-screen, branding]
summary: Build a 3 to 5 second branded YouTube intro and a 20 second end screen layout that drives the next view.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# YouTube intro and outro

**Use when:** a channel needs a consistent branded opener and an end screen that sends viewers to
the next video or subscribe button.

## Quick start: Intro rules
- 3 to 5 s maximum, placed after a 5 to 15 s cold open (the hook comes first, the intro second).
- Logo sting plus channel name, with a 1 s sound logo. Same every episode, so it becomes a signature.
- Export with alpha (ProRes 4444 or PNG sequence) so it overlays any footage.

## Remotion intro (150 frames at 30 fps)
```tsx
export const Intro = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - 10, fps, config: { damping: 18, stiffness: 120 } });
  const out = interpolate(f, [125, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: out }}>
      <Img src={staticFile("logo.svg")} style={{ width: 260, transform: `scale(${s})` }} />
      <div style={{ marginTop: 30, fontFamily: "Instrument Serif", fontSize: 80, color: "#F3D27A",
        clipPath: `inset(0 ${100 - interpolate(f, [30, 60], [0, 100], { extrapolateRight: "clamp" })}% 0 0)` }}>
        Riyadh <i>Smart</i>
      </div>
    </AbsoluteFill>
  );
};
```
```bash
npx remotion render Intro out/intro.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le
```

## End screen layout (1920x1080, last 5 to 20 s)
```text
Element             Position (px)                Size
Best video          x 1040, y 300                ~ 790 x 444 (16:9 box)
Subscribe circle    x 300,  y 330                ~ 300 diameter
Playlist (optional) x 1040, y 780 (below video)  smaller tile
Talking area        left third, keep clear of the boxes
```

## Core moves
- End screens can be added in the last 5 to 20 s of videos over 25 s long. Leave that time free of important visuals.
- Say the CTA out loud ("شوف هذا المقطع الحين") while pointing to the box. Verbal plus visual doubles clicks.
- Use "Best for viewer" for the video element unless you have a clear series order.
- Keep the outro background calm and on-brand (theme gradient, soft motion) so YouTube elements stand out.
- Save templates: one Remotion composition with props for title and episode number.

## Pitfalls
- Long logo intros (10 s and more) cause early drop-off. Measure the retention dip and shorten.
- Placing text under where end screen elements appear hides it.
- Loud sound logos startle viewers. Keep them 3 to 6 dB under the voice.
- Exporting the alpha intro as H.264 loses transparency. Use ProRes 4444, WebM VP9 with alpha, or PNG sequence.

## Done when
- [ ] Intro under 5 s and after the hook.
- [ ] Alpha version exported and tested on footage.
- [ ] End screen area clear for 20 s with elements aligned to boxes.
- [ ] Verbal CTA recorded for the outro.
