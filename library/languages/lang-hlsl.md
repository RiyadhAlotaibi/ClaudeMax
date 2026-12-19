---
id: lang-hlsl
title: HLSL
category: languages
tags: [hlsl, directx, shaders, dxc, unity, unreal]
summary: Write HLSL shaders for DirectX 12, Vulkan, Unity and Unreal: DXC compilation, semantics, constant buffer packing and matrix order.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# HLSL

**Use when:** writing or debugging shaders for Direct3D 11/12, Unity (ShaderLab plus HLSL), Unreal custom nodes, or Vulkan via DXC SPIR-V output.

## Quick start
```bash
# (ask first) DXC ships with the Windows SDK or from github.com/microsoft/DirectXShaderCompiler releases
dxc -T vs_6_0 -E VSMain shader.hlsl -Fo vs.cso
dxc -T ps_6_0 -E PSMain shader.hlsl -Fo ps.cso -Zi -Qembed_debug   # with debug info
dxc -T ps_6_0 -E PSMain -spirv shader.hlsl -Fo ps.spv               # Vulkan
dxc -T cs_6_0 -E CSMain shader.hlsl -Fc cs.asm                       # view DXIL listing
```

## Snippet
```hlsl
cbuffer PerFrame : register(b0)
{
    float4x4 gViewProj;   // 64 bytes
    float3   gLightDir;   // 12 bytes
    float    gTime;       // packs into the same 16-byte slot as gLightDir
};

Texture2D    gAlbedo  : register(t0);
SamplerState gSampler : register(s0);

struct VSIn  { float3 pos : POSITION; float3 nrm : NORMAL; float2 uv : TEXCOORD0; };
struct VSOut { float4 pos : SV_Position; float3 nrm : NORMAL; float2 uv : TEXCOORD0; };

VSOut VSMain(VSIn v)
{
    VSOut o;
    o.pos = mul(float4(v.pos, 1.0), gViewProj);   // row-vector convention
    o.nrm = v.nrm;
    o.uv  = v.uv;
    return o;
}

float4 PSMain(VSOut i) : SV_Target
{
    float3 albedo = gAlbedo.Sample(gSampler, i.uv).rgb;
    float ndl = saturate(dot(normalize(i.nrm), -normalize(gLightDir)));
    return float4(albedo * (0.15 + 0.85 * ndl), 1.0);
}
```

## Core moves
- Pick shader models deliberately: `vs_6_x`, `ps_6_x`, `cs_6_x` with DXC; FXC (`fxc`) only for legacy SM 5.x.
- Semantics connect stages: `POSITION`, `TEXCOORD0`, system values `SV_Position`, `SV_Target`, `SV_DispatchThreadID`.
- Bind resources with `register(bN)` for constant buffers, `tN` textures, `sN` samplers, `uN` UAVs.
- Compute shaders: `[numthreads(8, 8, 1)]` and `RWTexture2D<float4>` for output.
- Use `saturate`, `lerp`, `smoothstep`, `mad` intrinsics; avoid dynamic branching on per-pixel data in hot shaders.
- Debug with PIX or RenderDoc; compile with `-Zi` for source-level stepping.

## Pitfalls
- Constant buffers pack into 16-byte registers; a `float3` followed by a `float4` leaves padding, so mirror the layout exactly in C++ or C#.
- HLSL defaults to column-major storage while DirectXMath is row-major; transpose on upload or declare `row_major`, and keep `mul(v, M)` vs `mul(M, v)` consistent.
- Mismatched semantics between VS output and PS input fail at pipeline creation, not compile time.
- Half-texel and UV origin differences appear when porting from OpenGL (V is flipped).
- Unity shaders must use its macros (`TRANSFORM_TEX`, `UNITY_MATRIX_MVP` or `TransformObjectToHClip` in URP) instead of raw matrices.

## Done when
- [ ] `dxc` compiles every entry point with zero warnings at the target shader model.
- [ ] Constant buffer layout matches the CPU struct (size multiple of 16 bytes, checked with static_assert).
- [ ] Frame captured in PIX or RenderDoc shows correct bindings.
- [ ] Shader works on both the target GPU vendors you ship to.
