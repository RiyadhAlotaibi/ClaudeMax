---
id: lang-json
title: JSON and JSON Schema
category: languages
tags: [json, json-schema, jq, validation, ajv, api]
summary: Produce valid JSON, query and transform it with jq, and validate data with JSON Schema 2020-12 using ajv or Python jsonschema.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# JSON and JSON Schema

**Use when:** reading, generating or transforming JSON (API payloads, config, exports) or defining a schema so data is validated before use.

## Quick start
```bash
jq . data.json                                   # pretty print and validate syntax
jq -c '.items[] | select(.price > 100) | {name, price}' data.json
jq -r '.items[] | [.name, .price] | @csv' data.json > items.csv
npm i -D ajv-cli ajv-formats                     # (ask first)
npx ajv validate --spec=draft2020 -c ajv-formats -s product.schema.json -d "data/*.json"
python -m json.tool data.json > /dev/null        # syntax check without jq
```

## Snippet
```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://example.com/schemas/product.json",
  "title": "Product",
  "type": "object",
  "required": ["id", "name", "price", "currency"],
  "additionalProperties": false,
  "properties": {
    "id":       { "type": "string", "pattern": "^prd_[a-z0-9]{8}$" },
    "name":     { "type": "string", "minLength": 1, "maxLength": 120 },
    "price":    { "type": "integer", "minimum": 0, "description": "Price in halalas" },
    "currency": { "enum": ["SAR", "USD"] },
    "tags":     { "type": "array", "items": { "type": "string" }, "uniqueItems": true, "maxItems": 20 },
    "createdAt": { "type": "string", "format": "date-time" },
    "dimensions": { "$ref": "#/$defs/dimensions" }
  },
  "$defs": {
    "dimensions": {
      "type": "object",
      "properties": { "w": { "type": "number" }, "h": { "type": "number" } },
      "required": ["w", "h"]
    }
  }
}
```

## Core moves
- JSON is strict: double quotes only, no comments, no trailing commas, no `NaN` or `Infinity`.
- Generate JSON with a serializer (`JSON.stringify`, `json.dumps(obj, ensure_ascii=False)`), never by string concatenation.
- Encode as UTF-8; keep Arabic readable with `ensure_ascii=False` in Python.
- jq essentials: `.a.b`, `.[]`, `select()`, `map()`, `to_entries`, `group_by(.k)`, `--arg name "$v"` for safe variables.
- Schemas: `required`, `additionalProperties: false` to catch typos, `$defs` plus `$ref` for reuse, `enum` and `const` for fixed values.
- `format` (email, date-time, uri) is only an annotation unless the validator enables format assertion (ajv-formats).
- Validate at boundaries: API input, uploaded files, config at startup.

## Pitfalls
- Integers above 2^53 lose precision in JavaScript; send large IDs and money as strings or integer minor units.
- Duplicate keys are legal to parse but the last one wins silently in most parsers.
- Dates have no JSON type; agree on ISO 8601 strings with a timezone (`2026-12-19T10:00:00+03:00`).
- Mixing schema drafts (`definitions` vs `$defs`, `items` array form) confuses validators; declare `$schema`.
- Parsing huge files with `json.load` loads all into memory; stream with `ijson` or `jq --stream`.

## Done when
- [ ] Every JSON file passes `jq .` (syntax).
- [ ] Sample data validates against the schema, and an invalid sample fails as expected.
- [ ] Generated JSON comes from a serializer, not string building.
- [ ] Large numbers and dates follow the agreed string formats.
