---
id: lang-wgsl
title: WGSL
category: languages
tags: [wgsl, webgpu, shaders, compute, gpu, browser]
summary: Write WGSL shaders and compute kernels for WebGPU with correct bind groups, address spaces, alignment rules and validation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# WGSL

**Use when:** building WebGPU rendering or GPU compute in the browser (Chrome, Edge, Safari 26+, Firefox 141+ on Windows) or with wgpu and Dawn natively.

## Quick start
```bash
cargo install naga-cli          # (ask first) offline validator
naga shader.wgsl                # validate
naga shader.wgsl out.spv        # translate to SPIR-V, also .metal, .hlsl, .glsl
```
In the browser, check `device.createShaderModule({ code }).getCompilationInfo()` for errors.

## Snippet
```wgsl
// compute: multiply every element by a factor
struct Params { factor: f32, count: u32 }

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read_write> data: array<f32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
    let i = id.x;
    if (i >= params.count) { return; }
    data[i] = data[i] * params.factor;
}
```
```js
const module = device.createShaderModule({ code: wgslSource });
const pipeline = device.createComputePipeline({ layout: "auto", compute: { module, entryPoint: "main" } });
const bind = device.createBindGroup({
  layout: pipeline.getBindGroupLayout(0),
  entries: [{ binding: 0, resource: { buffer: paramsBuf } }, { binding: 1, resource: { buffer: dataBuf } }],
});
const enc = device.createCommandEncoder();
const pass = enc.beginComputePass();
pass.setPipeline(pipeline); pass.setBindGroup(0, bind);
pass.dispatchWorkgroups(Math.ceil(count / 64));
pass.end();
device.queue.submit([enc.finish()]);
```

## Core moves
- Entry points: `@vertex`, `@fragment`, `@compute @workgroup_size(x, y, z)`.
- Resources: `@group(g) @binding(b) var<uniform>` or `var<storage, read>` / `read_write`, plus `texture_2d<f32>` and `sampler`.
- Short vector aliases: `vec2f`, `vec3f`, `vec4f`, `vec3u`, `mat4x4f`.
- `let` is immutable, `var` mutable; types are strict, no implicit int to float conversion (`f32(i)`).
- Bounds-check `global_invocation_id` against the element count because dispatch rounds up.
- Read results back by copying into a `MAP_READ` buffer, then `await buf.mapAsync(GPUMapMode.READ)`.

## Pitfalls
- Alignment: `vec3f` aligns to 16 bytes in uniform and storage structs; pad CPU-side buffers or use `vec4f`.
- Uniform buffer sizes must respect `minUniformBufferOffsetAlignment` (often 256 bytes) for dynamic offsets.
- `layout: "auto"` bind group layouts cannot be shared between pipelines; create explicit layouts when sharing.
- WebGPU needs a secure context (HTTPS or localhost) and may be unavailable; feature-detect `navigator.gpu` and fall back.
- Workgroup sizes above `maxComputeInvocationsPerWorkgroup` (256 by default) fail pipeline creation.

## Done when
- [ ] `naga` or `getCompilationInfo()` reports no errors or warnings.
- [ ] CPU struct layout matches WGSL alignment (verified with a readback test).
- [ ] Fallback path exists when `navigator.gpu` is missing.
- [ ] Compute output compared against a CPU reference on a small input.
