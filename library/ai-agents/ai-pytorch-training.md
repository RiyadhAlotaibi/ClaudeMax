---
id: ai-pytorch-training
title: PyTorch training loop
category: ai-agents
tags: [pytorch, deep-learning, training, gpu, mixed-precision]
summary: Write a clean PyTorch training loop with data loaders, mixed precision, validation, checkpoints and reproducibility.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PyTorch training loop

**Use when:** you train or fine-tune a neural network yourself (image classifier for product photos, small text model) and need a reliable loop.

## Quick start
```python
import torch, torch.nn as nn
torch.manual_seed(42)
dev = "cuda" if torch.cuda.is_available() else "cpu"
model = Net().to(dev)
opt = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)
sched = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=3e-4, total_steps=EPOCHS * len(train_dl))
scaler = torch.amp.GradScaler()
best = float("inf")
for epoch in range(EPOCHS):
    model.train()
    for x, y in train_dl:
        x, y = x.to(dev), y.to(dev)
        opt.zero_grad(set_to_none=True)
        with torch.autocast(device_type=dev, dtype=torch.float16, enabled=dev == "cuda"):
            loss = nn.functional.cross_entropy(model(x), y)
        scaler.scale(loss).backward()
        scaler.unscale_(opt); nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        scaler.step(opt); scaler.update(); sched.step()
    model.eval(); val = 0.0
    with torch.inference_mode():
        for x, y in val_dl:
            val += nn.functional.cross_entropy(model(x.to(dev)), y.to(dev)).item()
    val /= len(val_dl); print(epoch, round(val, 4))
    if val < best: best = val; torch.save(model.state_dict(), "best.pt")
```

## Core moves
- Overfit one batch first; if loss will not go near zero, the bug is in the model or data.
- AdamW with lr 1e-4 to 3e-4 and a warmup or one-cycle schedule is a safe start.
- Mixed precision (`autocast` + `GradScaler`) roughly halves memory on GPU.
- `DataLoader(num_workers=4, pin_memory=True)` to keep the GPU busy; on Windows guard with `if __name__ == "__main__":`.
- Save best checkpoint by validation metric, plus config and seed.
- Log loss curves (TensorBoard or a CSV) and look at them.

## Pitfalls
- Forgetting `model.eval()` so dropout and batchnorm behave wrong in validation.
- Data leakage between train and validation (same product photographed twice).
- Learning rate too high: loss becomes NaN. Lower it or clip gradients.
- Measuring only loss; check the real metric (accuracy, F1) too.

## Done when
- [ ] One-batch overfit test passes.
- [ ] Validation metric improves and best checkpoint is saved.
- [ ] Seed, config and code version are recorded.
- [ ] Inference script loads the checkpoint and reproduces the metric.
