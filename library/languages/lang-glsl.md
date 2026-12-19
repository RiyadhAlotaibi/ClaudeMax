---
id: lang-glsl
title: GLSL
category: languages
tags: [glsl, shaders, webgl, opengl, vulkan, graphics]
summary: Write GLSL shaders for WebGL2, OpenGL and Vulkan: versions, precision, uniforms, validation with glslang, and shader art patterns.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GLSL

**Use when:** writing vertex or fragment shaders for WebGL2, Three.js `ShaderMaterial`, OpenGL, Vulkan (via SPIR-V) or Shadertoy-style effects for hero sections.

## Quick start
```bash
# (ask first) brew install glslang   /   sudo apt install glslang-tools
glslangValidator shader.frag                 # validate (stage from extension)
glslangValidator -V shader.frag -o frag.spv  # Vulkan SPIR-V
spirv-cross frag.spv --version 300 --es      # back to GLSL ES if needed
```

## Snippet
```glsl
#version 300 es
precision highp float;

uniform vec2  uResolution;
uniform float uTime;
out vec4 fragColor;

// soft animated gold-to-emerald gradient with a moving glow
vec3 palette(float t) {
    vec3 gold = vec3(0.79, 0.64, 0.15);
    vec3 emerald = vec3(0.06, 0.62, 0.46);
    return mix(gold, emerald, smoothstep(0.0, 1.0, t));
}

void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
    float wave = 0.5 + 0.5 * sin(uv.x * 3.0 + uTime * 0.6);
    vec3 col = palette(wave * 0.8 + uv.y * 0.4);
    float glow = 0.08 / max(length(uv - 0.3 * vec2(cos(uTime), sin(uTime))), 1e-3);
    col += glow * vec3(1.0, 0.85, 0.5);
    col = pow(col, vec3(1.0 / 2.2));       // linear to sRGB approximation
    fragColor = vec4(col, 1.0);
}
```

## Core moves
- First line is the version: `#version 300 es` (WebGL2), `#version 330 core` or `450` (Vulkan).
- In ES fragment shaders declare `precision highp float;` (mediump on old mobile if needed).
- Stage interface: `in`/`out` variables between stages, `uniform` for per-draw values, `layout(location = 0)` for attributes.
- Use built-ins instead of branches: `mix`, `step`, `smoothstep`, `clamp`, `fract`, `dot`, `normalize`.
- Normalise coordinates by resolution so effects are size-independent.
- Pass time as a uniform and animate with `sin`/`cos`; keep loops to small constant bounds.

## Pitfalls
- Literals are typed: `1` is int, `1.0` is float; `float x = 1;` is an error in GLSL ES.
- Divide-by-zero and `normalize(vec3(0))` produce NaN that spreads; guard with `max(len, 1e-3)`.
- Uniforms unused by the shader are optimised out, so `getUniformLocation` returns null.
- Heavy per-pixel loops and dependent texture reads drain mobile batteries; cap complexity and resolution.
- Colors computed in linear space look washed out unless converted to sRGB once at the end.

## Done when
- [ ] `glslangValidator` passes for every stage.
- [ ] Shader compiles on a phone browser as well as desktop (check the info log).
- [ ] Runs at 60 fps on a mid-range device; respects `prefers-reduced-motion` by pausing time.
- [ ] No NaN or black-pixel artifacts at screen edges or at time zero.
