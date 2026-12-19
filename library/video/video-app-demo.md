---
id: video-app-demo
title: App demo video
category: video
tags: [app-demo, screen-recording, device-frame, zoom, remotion, saas]
summary: Turn raw screen recordings into a polished app demo with device frames, smart zooms, cursor highlights and captions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# App demo video

**Use when:** showing a web or mobile app on a landing page, App Store preview, Product Hunt or
investor deck.

## Quick start: Capture
```bash
# iOS simulator (macOS)
xcrun simctl io booted recordVideo --codec=h264 demo_ios.mp4
# Android emulator or device
adb shell screenrecord --bit-rate 12000000 /sdcard/demo.mp4 && adb pull /sdcard/demo.mp4
# Desktop: OBS at 60 fps, see video-obs-screen-recording
```

## Remotion: phone frame plus zoom
```tsx
import { AbsoluteFill, OffthreadVideo, staticFile, interpolate, useCurrentFrame, Easing } from "remotion";

const zooms = [ { from: 90, to: 150, scale: 1.8, x: -120, y: 300 } ];   // frames and focus offset in px

export const Demo = () => {
  const f = useCurrentFrame();
  const z = zooms.find(z => f >= z.from - 15 && f <= z.to + 15);
  const k = z ? interpolate(f, [z.from - 15, z.from, z.to, z.to + 15], [0, 1, 1, 0],
    { easing: Easing.bezier(.65, 0, .35, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const scale = 1 + (z ? (z.scale - 1) * k : 0);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg,#FBF7F0,#EFE6D6)", justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `scale(${scale}) translate(${(z?.x ?? 0) * k}px, ${(z?.y ?? 0) * k}px)` }}>
        <div style={{ width: 430, height: 932, borderRadius: 64, padding: 14, background: "#111", boxShadow: "0 60px 120px -40px rgba(0,0,0,.45)" }}>
          <OffthreadVideo src={staticFile("demo_ios.mp4")} style={{ width: "100%", height: "100%", borderRadius: 52, objectFit: "cover" }} muted />
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

## Core moves
- Script the demo before recording: one task, 3 to 5 steps, 30 to 60 s total. Use realistic seed data, never real customer data.
- Clean the device: full battery, 9:41 time, no notifications (`xcrun simctl status_bar booted override --time 9:41 --batteryLevel 100`).
- Zoom into the area of action for each key step (1.5x to 2x), ease in and out over 0.5 s.
- Highlight taps with a circle that scales from 0.6 to 1 and fades, placed at the tap coordinates.
- Speed up boring parts (typing, loading) 2x to 4x with `playbackRate` on OffthreadVideo, or cut them.
- Add captions per step ("1. اختر المنتج") for silent autoplay.
- App Store previews have exact size and duration limits (15 to 30 s). Check the current spec before export.

## Pitfalls
- Recording at a low frame rate makes scrolling judder. Record at 60 fps.
- Personal info, API keys or real emails visible in the recording. Use a demo account and review every frame.
- Constant zooming causes motion sickness. Zoom only for key moments and return to the full view.
- Device frames that do not match the recording aspect ratio stretch the UI. Match the frame to the device.

## Done when
- [ ] No private data visible anywhere.
- [ ] Each step has a zoom or caption that explains it.
- [ ] Runs 30 to 60 s, or within the store limit.
- [ ] Exported in the sizes each destination needs.
