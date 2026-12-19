---
id: motion-webgl-shader-bg
title: WebGL shader backgrounds
category: animation
tags: [webgl, glsl, shader, fragment, background, gradient]
summary: Paint animated fluid gradient backgrounds with a single fullscreen fragment shader in raw WebGL, themed from CSS colors.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# WebGL shader backgrounds

**Use when:** CSS gradients are not rich enough and you want a silky, flowing color field (liquid
gold, aurora, grape smoke) behind a hero at very low cost.

## Quick start (no library)
```html
<canvas id="bg" aria-hidden="true" style="position:fixed;inset:0;width:100%;height:100%;z-index:-1"></canvas>
```
```js
const canvas = document.getElementById("bg");
const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
const vs = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const fs = `precision mediump float;
uniform vec2 r; uniform float t; uniform vec3 c1, c2, c3;
float n(vec2 p){ return sin(p.x)*sin(p.y); }
void main(){
  vec2 uv = gl_FragCoord.xy / r; vec2 p = uv * 3.0;
  for (int i = 1; i < 5; i++) { float fi = float(i);
    p += vec2(0.6 / fi * sin(fi * p.y + t * 0.25 + 0.3 * fi), 0.6 / fi * sin(fi * p.x + t * 0.2 + 0.4 * fi)); }
  float m = 0.5 + 0.5 * sin(p.x + p.y);
  vec3 col = mix(c1, c2, m); col = mix(col, c3, smoothstep(0.6, 1.0, n(p * 0.7) * 0.5 + 0.5));
  gl_FragColor = vec4(col, 1.0);
}`;
function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; }
const prog = gl.createProgram();
gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
gl.linkProgram(prog); gl.useProgram(prog);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);   // one big triangle
const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
const u = n => gl.getUniformLocation(prog, n);
const hex = h => h.match(/\w\w/g).map(x => parseInt(x, 16) / 255);
gl.uniform3fv(u("c1"), hex("0F1311")); gl.uniform3fv(u("c2"), hex("8C6A2B")); gl.uniform3fv(u("c3"), hex("F3D27A"));
const scale = 0.5;                                          // render at half resolution, it is a blur anyway
function resize() { canvas.width = canvas.clientWidth * scale; canvas.height = canvas.clientHeight * scale;
  gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u("r"), canvas.width, canvas.height); }
addEventListener("resize", resize); resize();
(function loop(ms) { gl.uniform1f(u("t"), ms / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); requestAnimationFrame(loop); })(0);
```

## Core moves
- One fullscreen triangle plus a fragment shader is the whole technique. No three.js needed.
- Render soft backgrounds at 0.35 to 0.5 resolution scale. The browser upscales smoothly and the GPU cost drops 4x or more.
- Feed theme colors as uniforms. Read them from CSS with `getComputedStyle(document.documentElement).getPropertyValue("--cm-accent")`.
- Keep time slow (`t * 0.2`). Fast shaders look like screensavers.
- Add grain in the shader (`fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233))) * 43758.5453) * 0.04`) to kill banding.
- Libraries when you want presets: `@paper-design/shaders` or `shadergradient` for React.

## Pitfalls
- Compile errors fail silently without the `COMPILE_STATUS` check. Keep it.
- `highp` is not guaranteed on old mobile GPUs. Use `mediump` for color fields.
- Running the loop when hidden drains battery. Stop on `visibilitychange` and offscreen.
- Handle `webglcontextlost` by showing the CSS gradient fallback.

## Done when
- [ ] CSS gradient fallback renders when WebGL is unavailable.
- [ ] GPU time under 2 ms per frame (Performance panel, GPU track).
- [ ] Colors follow the active theme.
- [ ] Static frame for reduced motion (draw once, no loop).
