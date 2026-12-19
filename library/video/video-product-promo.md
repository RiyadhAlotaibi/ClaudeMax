---
id: video-product-promo
title: Product promo video
category: video
tags: [promo, product, ecommerce, remotion, ad, structure]
summary: Produce a 15 to 30 second product promo with a proven scene structure, Remotion template and luxury motion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Product promo video

**Use when:** a store product (perfume, abaya, oud, gadget, skincare) needs a short promo for
Instagram, Snapchat, TikTok or the product page.

## Quick start: Structure (20 s at 30 fps = 600 frames)
```text
0.0 to 2.5s   Hook: hero shot with motion, bold claim or question
2.5 to 8s     Product reveal: 360 spin or 3 angles, name in serif, price later
8 to 14s      Benefits: 3 short lines, one per 2 s, with icons
14 to 17s     Proof: rating 4.9 stars, review quote, or "sold 10,000+"
17 to 20s     Offer and CTA: price, discount code, logo, "اطلب الآن"
```

## Remotion scene
```tsx
import { AbsoluteFill, Img, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig, Series } from "remotion";

const Reveal = ({ src, name }: { src: string; name: string }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 200 }, durationInFrames: 40 });
  const zoom = interpolate(f, [0, 165], [1.08, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #2A2113, #0B0B0B 70%)" }}>
      <Img src={staticFile(src)} style={{ width: "70%", margin: "auto", transform: `scale(${zoom}) translateY(${(1 - s) * 80}px)`, opacity: s }} />
      <h2 style={{ position: "absolute", bottom: 160, width: "100%", textAlign: "center", fontFamily: "Instrument Serif",
        fontSize: 110, color: "#F3D27A", opacity: interpolate(f, [20, 40], [0, 1], { extrapolateRight: "clamp" }) }}>{name}</h2>
    </AbsoluteFill>
  );
};

export const Promo = () => (
  <Series>
    <Series.Sequence durationInFrames={75}><Hook /></Series.Sequence>
    <Series.Sequence durationInFrames={165}><Reveal src="oud.png" name="Royal Oud" /></Series.Sequence>
    <Series.Sequence durationInFrames={180}><Benefits /></Series.Sequence>
    <Series.Sequence durationInFrames={90}><Proof /></Series.Sequence>
    <Series.Sequence durationInFrames={90}><Offer /></Series.Sequence>
  </Series>
);
```

## Core moves
- Product images: transparent PNG or WebP at 2x the render size, background removed, soft shadow added in-scene.
- Slow push-in (scale 1.08 to 1 over the scene) makes stills feel like film.
- Sound: one music bed, whoosh on each transition, a soft chime on the price. Mix voice at -14 LUFS (video-loudness-normalization).
- Price and offer appear late, after desire is built. Show currency clearly (SAR or ر.س).
- Render 3 aspect ratios from the same scenes: 9:16, 1:1, 16:9 via separate Compositions.
- Make it data driven (video-data-driven-json) to produce one promo per product automatically.

## Pitfalls
- Showing the logo first wastes the hook. Logo belongs at the end.
- Low-resolution supplier photos look cheap when scaled. Ask for originals or upscale before editing.
- Too many benefits (over 3) are not read. Cut to the strongest three.
- Claims like "best in Saudi" need proof under local advertising rules. Use verifiable claims.

## Done when
- [ ] Hook in the first 2.5 s without the logo.
- [ ] Price, offer and CTA readable for at least 2 s.
- [ ] Rendered in 9:16, 1:1 and 16:9.
- [ ] Loudness normalized and music licensed.
