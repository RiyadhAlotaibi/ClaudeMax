---
id: lang-cuda
title: CUDA
category: languages
tags: [cuda, gpu, nvidia, nvcc, parallel, hpc]
summary: Write correct, fast CUDA C++ kernels with nvcc: launch configs, error checks, memory coalescing, shared memory and profiling.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CUDA

**Use when:** accelerating numeric work on NVIDIA GPUs with custom kernels, or debugging and profiling existing CUDA code (including PyTorch extensions).

## Quick start
```bash
nvidia-smi                              # driver and GPU present
nvcc --version                          # (ask first) install CUDA Toolkit if missing
nvcc -O3 -arch=sm_86 -lineinfo vadd.cu -o vadd
./vadd
compute-sanitizer ./vadd                # out-of-bounds and race checks
nsys profile -o trace ./vadd            # timeline
ncu --set full -o kernel ./vadd         # per-kernel metrics
```

## Snippet
```cuda
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <cuda_runtime.h>

#define CUDA_CHECK(x) do { cudaError_t e = (x); if (e != cudaSuccess) { \
  std::fprintf(stderr, "%s:%d %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); std::exit(1); } } while (0)

__global__ void vadd(const float* __restrict__ a, const float* __restrict__ b,
                     float* __restrict__ c, int n) {
  for (int i = blockIdx.x * blockDim.x + threadIdx.x; i < n; i += gridDim.x * blockDim.x)
    c[i] = a[i] + b[i];                 // grid-stride loop, coalesced access
}

int main() {
  const int n = 1 << 24;
  std::vector<float> ha(n, 1.f), hb(n, 2.f), hc(n);
  float *a, *b, *c;
  CUDA_CHECK(cudaMalloc(&a, n * sizeof(float)));
  CUDA_CHECK(cudaMalloc(&b, n * sizeof(float)));
  CUDA_CHECK(cudaMalloc(&c, n * sizeof(float)));
  CUDA_CHECK(cudaMemcpy(a, ha.data(), n * sizeof(float), cudaMemcpyHostToDevice));
  CUDA_CHECK(cudaMemcpy(b, hb.data(), n * sizeof(float), cudaMemcpyHostToDevice));
  int threads = 256, blocks = (n + threads - 1) / threads;
  vadd<<<blocks, threads>>>(a, b, c, n);
  CUDA_CHECK(cudaGetLastError());
  CUDA_CHECK(cudaMemcpy(hc.data(), c, n * sizeof(float), cudaMemcpyDeviceToHost));
  std::printf("c[0]=%.1f c[n-1]=%.1f\n", hc[0], hc[n - 1]);   // 3.0 3.0
  cudaFree(a); cudaFree(b); cudaFree(c);
}
```

## Core moves
- Wrap every runtime call in an error check and call `cudaGetLastError()` after each launch.
- Threads per block: a multiple of 32 (warp size), commonly 128 or 256.
- Coalescing: consecutive threads read consecutive addresses; prefer structure of arrays.
- Use `__shared__` tiles plus `__syncthreads()` for reuse (matrix multiply, reductions, stencils).
- Overlap copy and compute with streams and pinned memory (`cudaMallocHost`, `cudaMemcpyAsync`).
- Compile for the real GPU (`-arch=sm_XX`, check with `nvidia-smi --query-gpu=compute_cap --format=csv`).
- Measure first: Nsight Systems for the timeline, Nsight Compute for occupancy and memory throughput.

## Pitfalls
- Kernel launch errors are asynchronous; without checks a failure shows up later at an unrelated call.
- `__syncthreads()` inside a divergent branch deadlocks or gives undefined behaviour.
- Host to device copies over PCIe often cost more than the kernel; keep data resident on the GPU.
- Floating-point reductions in a different order give slightly different results; compare with a tolerance.
- Indexing past `n` without the bounds check corrupts memory; `compute-sanitizer` catches it.

## Done when
- [ ] `compute-sanitizer` reports 0 errors.
- [ ] Results match a CPU reference within tolerance.
- [ ] Every CUDA call and launch is error-checked.
- [ ] Profiled once; the speedup over CPU is measured, including copies.
