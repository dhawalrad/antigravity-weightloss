---
name: uk-meal-curation
description: >-
  Workflow for adding, updating, or reviewing Indian and British lower-carb meals
  and persona defaults in the Diet App project without inventing clinical numbers.
---

# UK Indian & British Meal Curation Workflow

Use this workflow whenever adding meals, swaps, or persona presets to `data.js` or the shared Drive meal dataset.

## Steps

1. **Confirm Target Persona & Context:**
   Check which of the 4 core personas the meal serves:
   - `consultant` — Time-squeezed UK NHS consultant with 1–2 batch-cooking days/week
   - `nurse` — Rotating-shift NHS worker using home Tupperware + hospital M&S / NHS canteen
   - `active` — Active gym/sports adult (30–50, non-GLP-1)
   - `parents` — Healthy older adults (60s–70s) upgrading carb-rich Indian/British home meals

2. **Apply Meal Design Rules:**
   - Focus on practical **Indian and British** home meals, batch-prep boxes, and UK hospital/supermarket/high-street swaps.
   - For older adults (`parents`), keep familiar dishes intact and focus on qualitative protein upgrades rather than diet jargon.
   - **Do not invent clinical numbers** (calories, gram limits, or thresholds) unless explicitly provided by the clinician-founder.

3. **Verify JavaScript Integrity:**
   Run a `jsc` smoke test on `data.js` and `app.js` after any edit to confirm zero syntax or runtime errors.
