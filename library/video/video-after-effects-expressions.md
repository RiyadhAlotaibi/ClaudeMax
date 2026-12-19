---
id: video-after-effects-expressions
title: After Effects expressions
category: video
tags: [after-effects, expressions, wiggle, loopout, motion-graphics]
summary: Use After Effects expressions for wiggle, loops, inertial bounce, counters, linked controls and Arabic text setup.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# After Effects expressions

**Use when:** animating in After Effects and you want procedural motion, reusable rigs and fewer
keyframes. Alt-click (Option-click) the stopwatch to add an expression.

## Quick start: Expressions
```js
// 1. Organic drift: 2 times per second, 12 px amplitude
wiggle(2, 12);

// 2. Loop keyframes forever (also "pingpong", "offset", "continue")
loopOut("cycle");

// 3. Constant rotation: 45 degrees per second
time * 45;

// 4. Map time to a value range (0 to 100 between 1 s and 3 s)
linear(time, 1, 3, 0, 100);
// eased version
easeOut(time, 1, 3, 0, 100);

// 5. Inertial bounce after the last keyframe (luxury settle)
var amp = 0.06, freq = 2.5, decay = 6;
var n = 0;
if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }
if (n > 0) {
  var t = time - key(n).time;
  var v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else { value; }

// 6. Number counter on Source Text, driven by a Slider Control
var v = effect("Slider Control")("Slider");
Math.round(v).toLocaleString("en-US") + " SAR";

// 7. Link to a control layer for global settings
thisComp.layer("CONTROLS").effect("Accent")("Color");

// 8. Delay follow: layer trails its parent by 0.1 s
thisComp.layer(index - 1).transform.position.valueAtTime(time - 0.1);
```

## Core moves
- Use a null named CONTROLS with Slider, Color and Checkbox controls. Link expressions to it for template-wide changes.
- Expressions engine: Project Settings, Expressions, JavaScript (faster than Legacy ExtendScript).
- Stagger copies with `index`: `valueAtTime(time - (index - 1) * 0.05)` on duplicated layers.
- Responsive text boxes: `sourceRectAtTime()` on a shape layer to size a pill behind text.
- Arabic text: Preferences, Type, choose the "South Asian and Middle Eastern" text engine, then set the paragraph direction to Right to Left.
- Export to Lottie with Bodymovin for web and apps (keep expressions simple or bake them first).
- Bake expressions to keyframes (Animation, Keyframe Assistant, Convert Expression to Keyframes) before export to other tools.

## Pitfalls
- `toLocaleString` with Arabic locales may not output Arabic-Indic digits in AE. Map digits manually if needed: `s.replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d])`.
- Expressions referencing layer names break when layers are renamed. Use effect controls on a stable control layer.
- Heavy expressions on many layers slow previews. Bake when the design is approved.
- `wiggle` on position of text causes blur in motion. Use low amplitude for type.

## Done when
- [ ] Global controls on one null drive colors and timing.
- [ ] Arabic layers use the Middle Eastern text engine and RTL direction.
- [ ] Expressions baked before Lottie or cross-app export.
- [ ] Preview plays in real time at half resolution.
