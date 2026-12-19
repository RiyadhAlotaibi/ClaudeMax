---
id: ai-local-models
title: Local models with Ollama and llama.cpp
category: ai-agents
tags: [ollama, llama-cpp, gguf, local-llm, quantization, offline]
summary: Run open-weight LLMs on your own PC with Ollama or llama.cpp, pick quantization by VRAM, and serve an HTTP API.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Local models with Ollama and llama.cpp

**Use when:** data must stay on the machine, you need offline use, or you want cheap bulk tasks (tagging, embeddings) on your own GPU.

## Quick start
```bash
winget install Ollama.Ollama            # (ask first) Windows
ollama pull qwen2.5:7b                  # (ask first) downloads ~4.7 GB
ollama run qwen2.5:7b "لخص هذا النص في سطرين: ..."
curl http://localhost:11434/api/chat -d '{"model":"qwen2.5:7b","messages":[{"role":"user","content":"hi"}],"stream":false}'
```
llama.cpp server:
```bash
./llama-server -m models/model-Q4_K_M.gguf -c 8192 -ngl 99 --port 8080
```

## Core moves
- VRAM rule of thumb at Q4_K_M: 7-8B needs about 6 GB, 14B about 10 GB, 32B about 20 GB. Add 1 to 2 GB for context.
- Q4_K_M is the usual sweet spot; Q8_0 for quality when VRAM allows; avoid below Q3 for reasoning.
- `-ngl 99` offloads all layers to GPU; lower it if you run out of VRAM.
- Context length costs memory: start at 8192, raise only if needed.
- For Arabic, pick models trained multilingually (Qwen, Llama 3.x, Jais, ALLaM where licensed) and test on your own samples.
- Local embeddings (`ollama pull nomic-embed-text`, (ask first)) are great for private RAG.
- Bind to `127.0.0.1` unless you add auth; Ollama has none by default.

## Pitfalls
- Exposing port 11434 on the network with no auth.
- Expecting frontier-model quality from a 7B model on hard reasoning. Use local for narrow tasks.
- Downloading GGUFs from random uploaders. Prefer official or well-known quantizers and check hashes.
- Model license limits (commercial use, user counts). Read before shipping.

## Done when
- [ ] Model answers a test prompt at an acceptable tokens per second.
- [ ] Server listens only on localhost or behind auth.
- [ ] Quality checked on 20 real samples versus a hosted model.
- [ ] License recorded in the project README.
