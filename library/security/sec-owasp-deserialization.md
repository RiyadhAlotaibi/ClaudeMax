---
id: sec-owasp-deserialization
title: OWASP A08: Insecure Deserialization
category: security
tags: [owasp, deserialization, integrity, pickle]
summary: Remove code execution risk from pickle, BinaryFormatter, Java serialization and unsafe YAML by switching to data-only formats and signing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP A08: Insecure Deserialization

**Use when:** Code deserializes data that crosses a trust boundary: cookies, caches, queues, uploaded files, or uses pickle, BinaryFormatter, ObjectInputStream, yaml.load or PHP unserialize.

## Quick start
```python
# Bad: pickle.loads(request.data)   Bad: yaml.load(text)
import json, yaml
data = json.loads(raw)               # data only
cfg = yaml.safe_load(text)           # no arbitrary object construction
# If you must trust a blob, sign it
import hmac, hashlib
sig = hmac.new(KEY, payload, hashlib.sha256).hexdigest()
if not hmac.compare_digest(sig, received_sig): raise PermissionError
```
```bash
rg -n "pickle\.loads|yaml\.load\(|BinaryFormatter|ObjectInputStream|unserialize\(|Marshal\.load|TypeNameHandling" .
```

## Core moves
- Use JSON, Protocol Buffers or MessagePack with a schema for anything from outside; they carry data, not types.
- Python: `yaml.safe_load`, never `pickle`/`shelve`/`dill` on untrusted bytes; Ruby: `YAML.safe_load`, never `Marshal.load`.
- .NET: BinaryFormatter is obsolete and removed in .NET 9; use System.Text.Json and keep Json.NET `TypeNameHandling.None`.
- Java: avoid native serialization; if unavoidable, set a JEP 290 filter (`jdk.serialFilter=com.example.dto.*;!*`).
- PHP: replace `unserialize` with `json_decode`, or pass `['allowed_classes' => false]`.
- Sign anything you round-trip through the client (HMAC-SHA256, compare with constant-time `hmac.compare_digest`).
- Validate after parsing with a schema (pydantic, zod, JSON Schema) before use.

## Pitfalls
- Signing without expiry lets old payloads replay forever; include `exp` and a version.
- Caches like Redis holding pickled objects become an RCE path once Redis is reachable; store JSON.
- ML model files (`.pkl`, `.pt`) are pickles; load only from trusted sources or use safetensors.
- Polymorphic JSON settings (`@JsonTypeInfo` with `Id.CLASS`) reintroduce gadget chains.

## Done when
- [ ] Grep shows no unsafe deserializer on data crossing a trust boundary.
- [ ] Round-tripped client data is HMAC-signed with expiry.
- [ ] Model weights load with safetensors or from a signed internal registry.
- [ ] Semgrep `p/insecure-transport` and `p/python` deserialization rules pass.
