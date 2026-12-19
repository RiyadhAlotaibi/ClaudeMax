---
id: video-data-driven-json
title: Data-driven videos from JSON
category: video
tags: [remotion, json, batch, personalization, input-props, csv]
summary: Generate hundreds of personalized or per-product videos from JSON or CSV with Remotion input props and batch rendering.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Data-driven videos from JSON

**Use when:** making one video per product, customer, city or data point (catalog promos, thank you
videos, monthly reports, leaderboard updates).

## Quick start: Data
```json
[
  { "sku": "OUD-01", "title": "Royal Oud", "titleAr": "عود ملكي", "price": 199, "image": "oud.png", "theme": "gold" },
  { "sku": "ROSE-02", "title": "Taif Rose", "titleAr": "ورد طائفي", "price": 149, "image": "rose.png", "theme": "rose" }
]
```

## Batch render script (Node, render.mjs)
```js
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs/promises";

const items = JSON.parse(await fs.readFile("data/products.json", "utf8"));
const serveUrl = await bundle({ entryPoint: "src/index.ts" });

for (const item of items) {
  const composition = await selectComposition({ serveUrl, id: "Promo", inputProps: item });
  await renderMedia({
    serveUrl, composition, inputProps: item, codec: "h264",
    outputLocation: `out/${item.sku}.mp4`,
    onProgress: ({ progress }) => process.stdout.write(`\r${item.sku} ${Math.round(progress * 100)}%`),
  });
  console.log(`\n${item.sku} done`);
}
```
```bash
node render.mjs
# Single render from the CLI
npx remotion render Promo out/oud.mp4 --props=./data/oud.json
```

## Dynamic duration
```tsx
<Composition id="Promo" component={Promo} schema={promoSchema} fps={30} width={1080} height={1920}
  durationInFrames={300} defaultProps={sample}
  calculateMetadata={async ({ props }) => ({ durationInFrames: 30 * (6 + props.features.length * 2) })} />
```

## Core moves
- Validate data with a zod schema on the Composition. Bad rows fail before rendering, not mid-batch.
- Convert CSV from a store export: `npx csvtojson products.csv > products.json` (or Python `pandas.read_csv(...).to_json(orient="records")`).
- Fetch remote data once in `calculateMetadata` and pass it as props, not inside components per frame.
- Theme per item (`theme: "rose"`) maps to a palette object so each product gets its look.
- Name outputs by a stable key (SKU, order id), and skip existing files for resumable batches.
- For hundreds of videos, move the loop to Remotion Lambda (video-remotion-lambda).
- Personal data (customer names) in videos: store outputs privately and delete after delivery.

## Pitfalls
- Long Arabic titles overflow fixed layouts. Add `fitText` from `@remotion/layout-utils` or a max length.
- Missing images crash a render. Check files exist before starting the batch.
- Rendering sequentially on one machine for 500 items takes hours. Estimate time with one item first.
- Prices formatted with string concatenation. Use `Intl.NumberFormat("ar-SA", { style: "currency", currency: "SAR" })`.

## Done when
- [ ] Schema validation passes for every row.
- [ ] Batch resumes without re-rendering finished items.
- [ ] Spot-checked 3 random outputs for text overflow.
- [ ] Output names map back to source rows.
