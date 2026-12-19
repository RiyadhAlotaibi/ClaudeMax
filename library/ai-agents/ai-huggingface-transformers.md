---
id: ai-huggingface-transformers
title: Hugging Face Transformers
category: ai-agents
tags: [huggingface, transformers, pipelines, tokenizers, models]
summary: Load, run and batch open models with Hugging Face pipelines, tokenizers and AutoModel classes on CPU or GPU.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Hugging Face Transformers

**Use when:** you need a task model (sentiment, NER, embeddings, translation, ASR) running in your own Python code.

## Quick start
```bash
pip install transformers torch sentence-transformers     # (ask first)
```
```python
from transformers import pipeline
clf = pipeline("text-classification",
               model="CAMeL-Lab/bert-base-arabic-camelbert-da-sentiment", device=0)  # device=-1 for CPU
print(clf(["الخدمة ممتازة والتوصيل سريع", "تأخر الطلب اسبوع"]))

from sentence_transformers import SentenceTransformer
emb = SentenceTransformer("intfloat/multilingual-e5-base")
vecs = emb.encode(["query: عطر يدوم طويل"], normalize_embeddings=True)
```

## Core moves
- `pipeline(task, model=...)` for quick wins; `AutoTokenizer` + `AutoModelFor...` when you need control.
- Pin model revisions (`revision="<commit>"`) so a hub update does not change results.
- Batch inputs (`batch_size=32`) and use `torch.inference_mode()` for throughput.
- `torch_dtype=torch.float16` or `bfloat16` on GPU halves memory.
- Cache location: set `HF_HOME` to a drive with space (models are GBs).
- Read the model card: training data, languages, license, known limits.
- For e5 models, prefix inputs with `query:` and `passage:` as the card says.

## Pitfalls
- `trust_remote_code=True` on unknown repos runs their code on your machine. Only for audited repos.
- Truncation surprises: tokenizers cut at `max_length` (often 512). Chunk long text.
- Mixing CPU and GPU tensors; move inputs with `.to(model.device)`.
- Benchmarking on English and assuming Arabic works the same.

## Done when
- [ ] Model and revision are pinned in code.
- [ ] Throughput measured with batching on target hardware.
- [ ] Accuracy checked on 50 local samples.
- [ ] License and model card notes are in the README.
