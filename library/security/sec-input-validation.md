---
id: sec-input-validation
title: Input Validation at the Edge
category: security
tags: [validation, zod, pydantic, schemas]
summary: Validate every request at the boundary with strict schemas (zod, pydantic, FluentValidation) using allowlists, limits and normalization.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Input Validation at the Edge

**Use when:** Building API handlers, forms, CLI tools or message consumers that accept external data.

## Quick start
```python
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import Literal
class CreateOrder(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    email: EmailStr
    phone: str = Field(pattern=r"^\+9665\d{8}$")
    qty: int = Field(ge=1, le=20)
    shipping: Literal["standard", "express"]
    note: str = Field(default="", max_length=500)
order = CreateOrder.model_validate(payload)      # raises ValidationError -> 422
```

## Core moves
- Validate at the boundary once, then pass typed objects inward; inner code should not see raw input.
- Allowlist formats (enums, regex anchored with `^...$`, ranges) rather than blocklisting bad characters.
- Set maximum lengths on every string and maximum sizes on arrays and bodies.
- Forbid unknown fields (`extra='forbid'`, zod `.strict()`) to stop mass assignment.
- Normalize before validating: Unicode NFKC, trim, lowercase emails; convert Arabic-Indic digits (`٠١٢`) to ASCII for phone and quantity fields.
- Validation is not output encoding: still escape on output and bind SQL parameters.
- Return 422 with field-level messages in the user's language, without echoing raw input into HTML.
- Validate on the client for UX, always again on the server.

## Pitfalls
- Regex without anchors matches a valid substring inside a malicious string.
- Catastrophic backtracking (ReDoS) in patterns like `(a+)+`; test regexes with safe-regex or use RE2.
- Trusting hidden form fields and client-side computed prices.
- Validating JSON shape but not semantic rules (end date after start date, quantity within stock).

## Done when
- [ ] Every endpoint parses input through a strict schema.
- [ ] All strings and arrays have maximum sizes.
- [ ] Unknown fields are rejected.
- [ ] Regexes are anchored and checked for ReDoS.
