---
id: video-remotion-setup
title: Remotion project setup
category: video
tags: [remotion, react, setup, studio, render]
summary: Create, preview and render a Remotion video project in React with fonts, assets and a clean folder layout.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Remotion project setup

**Use when:** starting any programmatic video (promo, reel, captions, data video) written in React
and rendered to MP4.

## Quick start
```bash
npx create-video@latest my-video     # (ask first) pick "Hello World" or "Blank", TypeScript
cd my-video
npm run dev                          # opens Remotion Studio at http://localhost:3000
npx remotion render Promo out/promo.mp4
```
Requires Node 18 or newer. Remotion downloads its own headless Chrome on first render.

## Layout
```text
src/
  index.ts          registerRoot(RemotionRoot)
  Root.tsx          all <Composition> entries
  compositions/     one folder per video (Promo/, Reel/)
  components/       Title, Logo, Caption, PhoneFrame
  theme.ts          colors, fonts, timing
public/             images, audio, video, fonts (use staticFile())
```

## Root
```tsx
import { Composition } from "remotion";
import { Promo, promoSchema } from "./compositions/Promo";

export const RemotionRoot = () => (
  <>
    <Composition id="Promo" component={Promo} schema={promoSchema}
      durationInFrames={30 * 20} fps={30} width={1920} height={1080}
      defaultProps={{ title: "ClaudeMax", accent: "#D4AF37" }} />
    <Composition id="Reel" component={Promo} schema={promoSchema}
      durationInFrames={30 * 15} fps={30} width={1080} height={1920}
      defaultProps={{ title: "رياض الذكي", accent: "#22C9A0" }} />
  </>
);
```

## Core moves
- Everything is a function of `useCurrentFrame()`. Never use `setTimeout`, CSS transitions or `Date.now()` for motion.
- Use `staticFile("logo.svg")` for files in `public/`, and `<Img>`, `<OffthreadVideo>`, `<Audio>` from remotion so rendering waits for them.
- Fonts: `import { loadFont } from "@remotion/google-fonts/IBMPlexSansArabic"; const { fontFamily } = loadFont();`.
- Theme tokens in `theme.ts` mirror the ClaudeMax CSS variables (gold #D4AF37, night #0F1311 with #C8F58A).
- 30 fps for social and promos, 60 fps for UI demos with fast scrolling, 24 fps for cinematic looks.
- Upgrade all remotion packages together: `npx remotion upgrade` (ask first).
- Check licensing: Remotion is free for individuals and small companies, larger companies need a company license.

## Pitfalls
- Mismatched versions between `remotion` and `@remotion/*` packages break rendering. Keep them identical.
- Using `<img>` instead of `<Img>` renders blank frames because the renderer does not wait for loading.
- Random values differ per frame. Use `random("seed-1")` from remotion for deterministic randomness.
- Large `public/` videos slow Studio. Use proxies (720p) while editing.

## Done when
- [ ] `npm run dev` opens Studio with every composition listed.
- [ ] `npx remotion render <id>` produces a playable MP4.
- [ ] Fonts and assets load through Remotion components.
- [ ] Package versions are aligned.
