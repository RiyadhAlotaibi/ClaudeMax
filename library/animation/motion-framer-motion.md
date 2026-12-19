---
id: motion-framer-motion
title: Framer Motion (Motion for React)
category: animation
tags: [react, motion, framer-motion, animatepresence, layout]
summary: Animate React components with Motion for React: variants, AnimatePresence exits, layout animations and gestures.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Framer Motion (Motion for React)

**Use when:** a React or Next.js UI needs enter and exit animations, shared layout morphs or
gesture feedback declared next to the components.

## Quick start
```bash
npm i motion   # (ask first) Framer Motion is now published as "motion"
```
```jsx
"use client";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

const list = { show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export function Grid({ products, open }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        {products.map(p => <motion.li key={p.id} variants={item} whileHover={{ y: -4 }} />)}
      </motion.ul>
      <AnimatePresence mode="wait">
        {open && <motion.div key="sheet" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
          transition={{ type: "spring", visualDuration: 0.45, bounce: 0.1 }} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
```

## Core moves
- Variants propagate to children, so parents control staggering with `staggerChildren`.
- Exit animations only run inside `<AnimatePresence>` and need a stable `key`.
- `layout` animates size and position changes. `layoutId="product-123"` morphs an element between two components.
- Gestures: `whileHover`, `whileTap={{ scale: 0.97 }}`, `whileInView`, `drag`.
- `useScroll()` plus `useTransform(scrollYProgress, [0, 1], [0, -120])` for parallax values.
- Use `MotionConfig reducedMotion="user"` once at the root to respect OS settings.
- In Next.js App Router, mark animated components with `"use client"` and keep pages as server components.
- Bundle size: use `m` with `LazyMotion features={domAnimation}` to cut the initial cost.

## Pitfalls
- Animating `height: "auto"` works, but on long lists it triggers layout every frame. Prefer `layout` on a wrapper.
- Using array index as `key` inside AnimatePresence breaks exits on reorder. Use stable ids.
- `layout` inside a scrolled container needs `layoutScroll` on the scroller, or positions jump.
- Mixing CSS transitions on the same property as Motion causes stutter. Remove the CSS transition.

## Done when
- [ ] Exits play (AnimatePresence plus stable keys).
- [ ] Reduced motion is respected globally.
- [ ] No layout thrash on large lists (check Performance panel).
- [ ] Server components stay server components.
