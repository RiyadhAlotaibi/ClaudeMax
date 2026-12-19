---
id: motion-rive
title: Rive interactive animations
category: animation
tags: [rive, state-machine, interactive, canvas, react]
summary: Embed Rive state machines on web and React and drive them with inputs for hover, click, progress and toggles.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rive interactive animations

**Use when:** an animation must react to the user (a button with hover and press states, an
animated toggle, a mascot that follows progress) through a state machine built in the Rive editor.

## Quick start
```bash
npm i @rive-app/canvas   # (ask first) or @rive-app/react-canvas for React
```
```js
import { Rive } from "@rive-app/canvas";
const r = new Rive({
  src: "/anim/like-button.riv",
  canvas: document.getElementById("like"),
  stateMachines: "State Machine 1",
  autoplay: true,
  onLoad: () => {
    r.resizeDrawingSurfaceToCanvas();
    const inputs = r.stateMachineInputs("State Machine 1");
    const liked = inputs.find(i => i.name === "isLiked");     // boolean input
    const pop = inputs.find(i => i.name === "pop");           // trigger input
    document.getElementById("like").onclick = () => { liked.value = !liked.value; pop.fire(); };
  },
});
```
React:
```jsx
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";
const { rive, RiveComponent } = useRive({ src: "/anim/toggle.riv", stateMachines: "SM", autoplay: true });
const on = useStateMachineInput(rive, "SM", "on");
return <RiveComponent style={{ width: 64, height: 36 }} onClick={() => on && (on.value = !on.value)} />;
```

## Core moves
- Input types: boolean (`value = true`), number (`value = 0.72` for progress), trigger (`fire()`).
- Agree input names with the designer and list them in the component docs.
- Call `resizeDrawingSurfaceToCanvas()` on load and on resize for sharp rendering on high DPI screens.
- Listen to `r.on("statechange", e => ...)` to sync UI after an animation finishes.
- Use `@rive-app/canvas-lite` when the file needs no text or advanced features to cut bundle size.
- Rive text runs support RTL only when the font contains Arabic glyphs. Embed IBM Plex Sans Arabic in the file.
- Clean up: `r.cleanup()` on unmount or route change.

## Pitfalls
- Wrong state machine name fails silently with no animation. Log `r.stateMachineNames` once.
- Canvas without explicit CSS size renders at 300x150. Always set width and height.
- Rive inputs are not accessible. Keep a real `<button>` with `aria-pressed` around the canvas.
- Loading the WASM runtime from a CDN may be blocked by CSP. Self-host or add the domain to `script-src`.

## Done when
- [ ] The interactive element is a real button with accessible state.
- [ ] Inputs documented and wired.
- [ ] Sharp on retina screens.
- [ ] Rive instance cleaned up on unmount.
