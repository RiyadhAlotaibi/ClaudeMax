---
id: video-motion-graphics-templates
title: Motion graphics templates
category: video
tags: [templates, lower-thirds, remotion, zod, mogrt, reusable]
summary: Build reusable, editable motion graphics templates (lower thirds, titles, price tags) with Remotion props schemas and MOGRTs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Motion graphics templates

**Use when:** the same graphic (lower third, title card, price tag, quote card, subscribe button)
appears in many videos and non-designers must edit text and colors safely.

## Quick start: Remotion template with a schema
```tsx
import { z } from "zod";
import { zColor } from "@remotion/zod-types";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const lowerThirdSchema = z.object({
  name: z.string().max(40),
  role: z.string().max(60),
  accent: zColor(),
  rtl: z.boolean(),
});

export const LowerThird: React.FC<z.infer<typeof lowerThirdSchema>> = ({ name, role, accent, rtl }) => {
  const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig();
  const inS = spring({ frame: f, fps, config: { damping: 200 }, durationInFrames: 18 });
  const out = interpolate(f, [durationInFrames - 12, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });
  const side = rtl ? { right: 96 } : { left: 96 };
  return (
    <AbsoluteFill>
      <div dir={rtl ? "rtl" : "ltr"} style={{ position: "absolute", bottom: 120, ...side, opacity: out,
        transform: `translateX(${(1 - inS) * (rtl ? 60 : -60)}px)` }}>
        <div style={{ height: 6, width: 120 * inS, background: accent, borderRadius: 3, marginBottom: 14 }} />
        <div style={{ fontSize: 64, fontWeight: 700, color: "white" }}>{name}</div>
        <div style={{ fontSize: 34, color: accent }}>{role}</div>
      </div>
    </AbsoluteFill>
  );
};
// Root: <Composition id="LowerThird" component={LowerThird} schema={lowerThirdSchema} width={1920} height={1080}
//   fps={30} durationInFrames={150} defaultProps={{ name: "رياض", role: "مؤسس ClaudeMax", accent: "#D4AF37", rtl: true }} />
```
Edit props visually in Studio (right panel), then render with alpha:
`npx remotion render LowerThird out/lt.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --props='{"name":"Faisal"}'`

## Core moves
- Template library to build once: lower third, title card, quote card, price tag, CTA button, subscribe, chapter marker, end card.
- Schema limits (`max(40)`) protect layouts from overflowing text. Add auto-shrink for long names.
- Every template supports `rtl` and swaps alignment, entry direction and font family.
- Theme props (`accent`, `surface`, `font`) default to ClaudeMax tokens but are editable per client.
- Export overlays with alpha (ProRes 4444 or WebM VP9) so editors drop them into Premiere, Resolve or CapCut.
- After Effects users: build in Essential Graphics and export a `.mogrt` for Premiere Pro with exposed text and color controls.
- Keep a preview gallery (one still per template) in the repo README.

## Pitfalls
- Templates with fixed widths break on long Arabic names. Measure text or use flexible containers.
- Alpha exports in H.264 lose transparency.
- Hard-coded fonts not installed on the editor's machine fall back silently. Bundle fonts with `@remotion/google-fonts` or local files.
- Too many exposed options confuse editors. Expose text, accent color, and direction only.

## Done when
- [ ] Each template has a schema with sensible limits.
- [ ] RTL and LTR variants verified.
- [ ] Alpha exports tested in an editor.
- [ ] Preview gallery updated.
