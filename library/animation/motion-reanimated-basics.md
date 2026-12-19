---
id: motion-reanimated-basics
title: React Native Reanimated basics
category: animation
tags: [react-native, reanimated, expo, worklets, gestures]
summary: Animate React Native apps on the UI thread with Reanimated shared values, springs, layout animations and gestures.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# React Native Reanimated basics

**Use when:** an Expo or React Native app needs smooth 60 to 120 fps animation for buttons,
sheets, lists or gesture-driven cards.

## Quick start
```bash
npx expo install react-native-reanimated react-native-gesture-handler   # (ask first)
```
```tsx
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, Easing,
  FadeInDown, LinearTransition, useReducedMotion } from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

export function PressCard({ children }: { children: React.ReactNode }) {
  const scale = useSharedValue(1);
  const reduce = useReducedMotion();
  const tap = Gesture.Tap()
    .onBegin(() => { scale.value = withTiming(0.96, { duration: 90 }); })
    .onFinalize(() => { scale.value = withSpring(1, { damping: 15, stiffness: 220 }); });
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <GestureDetector gesture={tap}>
      <Animated.View entering={reduce ? undefined : FadeInDown.duration(500).easing(Easing.bezier(0.16, 1, 0.3, 1))}
        layout={LinearTransition.springify().damping(18)} style={[{ borderRadius: 22 }, style]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
}
```

## Core moves
- `useSharedValue` holds state on the UI thread. Change `.value` with `withTiming`, `withSpring`, `withDecay`, `withSequence`, `withDelay`, `withRepeat`.
- `useAnimatedStyle` returns styles computed on the UI thread. Never read `.value` during React render.
- House easing on mobile: `Easing.bezier(0.2, 0.7, 0.2, 1)` for timing, `{ damping: 18, stiffness: 180 }` for springs.
- Layout animations: `entering={FadeInDown.delay(index * 50)}`, `exiting={FadeOut}`, `layout={LinearTransition}` on list items.
- Gestures run as worklets. Use `Gesture.Pan().onUpdate(e => { x.value = e.translationX; })` and release with `withSpring(0, { velocity: e.velocityX })`.
- Call JS from a worklet with `runOnJS(fn)(arg)` (or `scheduleOnRN` in Reanimated 4). Keep it to gesture end, not every frame.
- Scroll-linked: `useAnimatedScrollHandler` plus `interpolate(y, [0, 200], [1, 0], Extrapolation.CLAMP)` for collapsing headers.
- Reanimated 4 also supports CSS-like `transition` and `animation` style props for simple cases (New Architecture only).

## Pitfalls
- Reanimated 4 needs the New Architecture and `react-native-worklets`. Check the Expo SDK compatibility table before upgrading.
- Animating `width`, `height` or `top` on big views causes layout passes. Prefer transforms and opacity.
- Missing `GestureHandlerRootView` at the app root makes gestures silently fail.
- Logging inside worklets with `console.log` works, but heavy JS objects captured in worklets are copied each time. Capture primitives.
- RTL apps: `I18nManager.isRTL` flips layout, but not your translateX math. Multiply x by `isRTL ? -1 : 1`.

## Done when
- [ ] Animations hold 60 fps with JS thread busy (test with a heavy setInterval in dev).
- [ ] Gestures release with velocity into springs.
- [ ] Reduced motion disables entering and layout animations.
- [ ] RTL direction handled for horizontal motion.
