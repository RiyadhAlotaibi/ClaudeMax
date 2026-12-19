---
id: lang-opencl
title: OpenCL
category: languages
tags: [opencl, gpu, heterogeneous, kernels, pyopencl, parallel]
summary: Write portable OpenCL C kernels for GPUs and CPUs from AMD, Intel and NVIDIA, with build-log checks and work-group tuning.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OpenCL

**Use when:** GPU or accelerator code must run across vendors (AMD, Intel, NVIDIA, Apple older systems, FPGAs), or an existing OpenCL pipeline needs fixes.

## Quick start
```bash
clinfo -l                                   # list platforms and devices
pip install pyopencl numpy                  # (ask first) fastest way to prototype a kernel
python saxpy.py
PYOPENCL_COMPILER_OUTPUT=1 python saxpy.py  # show compiler warnings
```

## Snippet
```python
# saxpy.py: y = a*x + y on the first available device
import numpy as np
import pyopencl as cl

src = r"""
__kernel void saxpy(const float a,
                    __global const float* x,
                    __global float* y,
                    const int n) {
    int i = get_global_id(0);
    if (i < n) y[i] = a * x[i] + y[i];
}
"""
ctx = cl.create_some_context(interactive=False)
queue = cl.CommandQueue(ctx)
n = 1_000_000
x = np.random.rand(n).astype(np.float32)
y = np.random.rand(n).astype(np.float32)
expected = 2.0 * x + y

mf = cl.mem_flags
x_buf = cl.Buffer(ctx, mf.READ_ONLY | mf.COPY_HOST_PTR, hostbuf=x)
y_buf = cl.Buffer(ctx, mf.READ_WRITE | mf.COPY_HOST_PTR, hostbuf=y)

prg = cl.Program(ctx, src).build(options=["-cl-fast-relaxed-math"])
local = 256
global_size = ((n + local - 1) // local) * local
prg.saxpy(queue, (global_size,), (local,), np.float32(2.0), x_buf, y_buf, np.int32(n))
cl.enqueue_copy(queue, y, y_buf).wait()
assert np.allclose(y, expected, rtol=1e-5)
print("ok on", ctx.devices[0].name)
```

## Core moves
- Kernel qualifiers: `__kernel`, address spaces `__global`, `__local`, `__constant`, `__private`.
- Index with `get_global_id(0)`, `get_local_id(0)`, `get_group_id(0)`; round the global size up to a multiple of the local size and bounds-check.
- Use `__local` memory plus `barrier(CLK_LOCAL_MEM_FENCE)` for tiles and reductions.
- In C/C++ hosts, always print the build log on failure: `clGetProgramBuildInfo(..., CL_PROGRAM_BUILD_LOG, ...)`.
- Query limits before choosing sizes: `CL_DEVICE_MAX_WORK_GROUP_SIZE`, `CL_KERNEL_PREFERRED_WORK_GROUP_SIZE_MULTIPLE`.
- Pass scalars with exact types (`np.float32`, `np.int32`) so the argument sizes match the kernel.

## Pitfalls
- Without the `if (i < n)` guard, padded work items write past the buffer.
- `double` needs `cl_khr_fp64` and is missing or slow on many consumer GPUs.
- Barriers inside divergent branches hang the device.
- Apple deprecated OpenCL on macOS; use Metal there.
- Different vendors' compilers accept different extensions; test on each target device.

## Done when
- [ ] Kernel builds on every target device and the build log is clean.
- [ ] Output matches a NumPy or CPU reference with `allclose`.
- [ ] Work-group size chosen from device queries, not hard-coded guesses.
- [ ] Global size is padded and bounds-checked.
