---
id: motion-spa-page-transitions
title: Page transitions in SPAs
category: animation
tags: [spa, router, next-js, react-router, transitions]
summary: Animate route changes in React, Next.js and Vue with exit and enter phases, scroll reset and focus management.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Page transitions in SPAs

**Use when:** route changes in a single page app feel abrupt and you want a polished exit then
enter, without breaking scroll, focus or data loading.

## Quick start (React Router plus Motion)
```jsx
import { AnimatePresence, motion } from "motion/react";
import { useLocation, useOutlet } from "react-router-dom";

const page = {
  initial: { opacity: 0, y: 16, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.22, ease: [0.7, 0, 0.84, 0] } },
};

export function AnimatedOutlet() {
  const location = useLocation();
  const outlet = useOutlet();
  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.main key={location.pathname} variants={page} initial="initial" animate="animate" exit="exit"
        onAnimationComplete={() => document.querySelector("main h1")?.focus()}>
        {outlet}
      </motion.main>
    </AnimatePresence>
  );
}
```

## Next.js App Router
- Use the View Transitions API (motion-view-transitions) through `next-view-transitions` or React `ViewTransition`, because App Router unmounts layouts in ways that break exit animations.
- `template.tsx` re-mounts on navigation, so an enter-only animation works there: wrap children in `<motion.div initial={{opacity:0}} animate={{opacity:1}}>`.

## Vue
```vue
<RouterView v-slot="{ Component, route }">
  <Transition name="page" mode="out-in"><component :is="Component" :key="route.path" /></Transition>
</RouterView>
```

## Core moves
- Exit fast (180 to 250 ms, ease-in), enter slower (400 to 600 ms, ease-out). Total under 800 ms.
- `mode="wait"` prevents both pages rendering at once. Use `"popLayout"` for overlapping slides.
- Reset scroll after the exit completes, not before, or the old page jumps while fading.
- Move focus to the new page heading (`tabindex="-1"` on the h1) and update `document.title` for screen readers.
- Key by pathname, not full URL, so query string changes (filters) do not trigger a page transition.
- Shared elements (product image) are better handled with `layoutId` or view-transition names.

## Pitfalls
- Data fetching that starts after the enter animation doubles perceived latency. Prefetch on link hover.
- Fixed headers inside the animated container jump. Keep persistent layout outside the transition.
- Back and forward should feel directional. Pass a direction to variants via `custom`.
- Long exit animations block navigation. Users clicking fast get frustrated.

## Done when
- [ ] Scroll resets to top after exit, restores on back navigation.
- [ ] Focus moves to the new heading.
- [ ] Filters and query changes do not replay the page transition.
- [ ] Reduced motion uses an instant swap or opacity only.
