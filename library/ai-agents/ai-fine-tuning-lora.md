---
id: ai-fine-tuning-lora
title: Fine-tuning basics and LoRA
category: ai-agents
tags: [fine-tuning, lora, qlora, peft, training-data]
summary: Decide if fine-tuning is worth it, prepare clean chat data, and train a LoRA or QLoRA adapter on an open model.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Fine-tuning basics and LoRA

**Use when:** prompting plus RAG plateaued on a narrow, repeated task (a fixed output style, a dialect, a classification) and you have hundreds of good examples.

## Quick start
```bash
pip install transformers peft trl datasets bitsandbytes accelerate    # (ask first)
```
```python
from peft import LoraConfig
from trl import SFTTrainer, SFTConfig
from datasets import load_dataset

ds = load_dataset("json", data_files="train.jsonl")["train"]   # {"messages":[{role,content},...]}
peft_cfg = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                      target_modules=["q_proj", "k_proj", "v_proj", "o_proj"], task_type="CAUSAL_LM")
trainer = SFTTrainer(model="Qwen/Qwen2.5-7B-Instruct", train_dataset=ds, peft_config=peft_cfg,
                     args=SFTConfig(output_dir="out", num_train_epochs=2, learning_rate=2e-4,
                                    per_device_train_batch_size=2, gradient_accumulation_steps=8))
trainer.train()
```

## Core moves
- Try prompting, examples and RAG first. Fine-tune for form and style, not for facts that change.
- 300 to 2,000 high-quality examples beat 50,000 noisy ones. Review a random 50 by hand.
- Hold out 10 to 20 percent for evaluation; compare against the base model with your eval set.
- LoRA: `r` 8 to 32, `lora_alpha` = 2 x r, learning rate 1e-4 to 2e-4, 1 to 3 epochs.
- QLoRA (4-bit base) fits a 7B fine-tune on a 12 to 16 GB GPU.
- Watch eval loss; if it rises while train loss falls, stop (overfitting).
- Save only the adapter, record base model, data hash and hyperparameters.

## Pitfalls
- Training on chat logs with personal data. Anonymize first.
- Format mismatch: training without the model's chat template, then serving with it.
- Teaching facts like prices that change next week. Use retrieval for those.
- No baseline, so you cannot prove the fine-tune helped.

## Done when
- [ ] Data is deduplicated, reviewed and anonymized.
- [ ] Fine-tuned model beats base on the held-out set.
- [ ] Training config and data hash are saved with the adapter.
- [ ] Model license allows the intended use.
