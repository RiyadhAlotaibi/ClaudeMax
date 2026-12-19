---
id: motion-spring-physics
title: Spring physics
category: animation
tags: [spring, physics, stiffness, damping, interruptible]
summary: Tune spring stiffness, damping and mass across CSS, Motion, GSAP and Reanimated for natural, interruptible motion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Spring physics

**Use when:** motion is driven by gestures, must be interrupted mid-flight, or should feel physical
instead of timed.

## Quick start
```js
// Motion (vanilla or React): spring by feel
import { animate } from "motion";
animate(".card", { y: 0, scale: 1 }, { type: "spring", visualDuration: 0.5, bounce: 0.2 });

// Motion: spring by physics
animate(".sheet", { y: 0 }, { type: "spring", stiffness: 260, damping: 30, mass: 1 });
```

## Core moves
- Prefer the perceptual API (`visualDuration` plus `bounce` 0 to 0.3) over raw physics. It is easier to keep consistent.
- House presets: gentle `stiffness 170, damping 26`; snappy `stiffness 400, damping 30`; luxury `stiffness 120, damping 20, mass 1.2`.
- Damping ratio `damping / (2 * sqrt(stiffness * mass))`: 1 is no overshoot, 0.7 is a soft bounce, under 0.5 is cartoonish.
- Springs carry velocity. Pass the gesture velocity on release so a flick continues naturally.
- In CSS, approximate a spring with a `linear()` curve (see motion-easing-curves) and a fixed duration.
- Remotion: `spring({ frame, fps, config: { damping: 200 } })` gives a no-bounce settle. `damping: 12` bounces.
- Reanimated: `withSpring(1, { damping: 18, stiffness: 180 })`, and it is interruptible by default.

## Pitfalls
- Springs have no fixed duration. If a sequence must sync to music or video, use timed easing instead.
- Very low damping makes text and large panels wobble. Keep bounce for icons, toggles and cards.
- Restarting a spring from zero on every hover causes jumps. Animate from the current value, which Motion and Reanimated do automatically.
- Do not stack a CSS transition on an element that a JS spring also drives. They fight.

## Recipe: drag and fling back
```jsx
import { motion } from "motion/react";
<motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
  dragElastic={0.35} dragTransition={{ bounceStiffness: 300, bounceDamping: 22 }} />
```

## Done when
- [ ] Springs come from a small preset list shared across the project.
- [ ] Gesture releases pass velocity into the spring.
- [ ] Large surfaces settle with damping ratio near 1.
- [ ] Synced sequences use timed easing, not springs.
