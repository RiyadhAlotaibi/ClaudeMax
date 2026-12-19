---
id: motion-threejs-hero
title: Three.js hero scene
category: animation
tags: [threejs, webgl, 3d, hero, gltf]
summary: Build a lightweight Three.js hero with a gold metallic object, studio lighting, pointer parallax and capped pixel ratio.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Three.js hero scene

**Use when:** a landing page hero needs a real-time 3D object (product, logo, abstract gold
sculpture) that reacts to the pointer and scroll.

## Quick start
```bash
npm i three   # (ask first)
```
```js
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const canvas = document.querySelector("#hero-3d");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
camera.position.set(0, 0, 6);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

const gold = new THREE.MeshPhysicalMaterial({ color: 0xd4af37, metalness: 1, roughness: 0.22, clearcoat: 0.6 });
const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1, 0.32, 220, 32), gold);
scene.add(knot);

function resize() {
  const { clientWidth: w, clientHeight: h } = canvas;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);

let tx = 0, ty = 0;
addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - 0.5) * 0.6; ty = (e.clientY / innerHeight - 0.5) * 0.4; });
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  knot.rotation.y += (tx + t * 0.15 - knot.rotation.y) * 0.05;
  knot.rotation.x += (ty - knot.rotation.x) * 0.05;
  renderer.render(scene, camera);
});
```

## Core moves
- Cap pixel ratio at 2 (1.5 on mobile). It is the single biggest performance lever.
- Gold look: `metalness: 1`, `roughness` 0.15 to 0.3, color #D4AF37, plus an environment map. Metals look black without one.
- Load models as compressed GLB (Draco or Meshopt) under 2 MB with `GLTFLoader` and `DRACOLoader`.
- Pause rendering when offscreen: `renderer.setAnimationLoop(null)` from an IntersectionObserver.
- Pointer parallax with lerp (0.05) feels weighty and premium. Direct mapping feels cheap.
- React projects: `@react-three/fiber` plus `@react-three/drei` (`<Environment preset="studio" />`, `<Float>`).
- Show a static AVIF poster until the scene is ready, then cross-fade the canvas in.

## Pitfalls
- Creating geometries or materials inside the loop leaks GPU memory. Create once, `dispose()` on teardown.
- Full-resolution shadows and post-processing on mobile drop to 20 fps. Disable them under 768 px.
- WebGL context loss on iOS when many canvases exist. One canvas per page.
- Text in 3D is hard to read and not accessible. Keep headings in HTML over the canvas.

## Done when
- [ ] 60 fps on a mid-range laptop, 45 plus on a modern phone.
- [ ] Poster shown before load and for reduced motion.
- [ ] Rendering stops when the hero is offscreen.
- [ ] Resources disposed on route change.
