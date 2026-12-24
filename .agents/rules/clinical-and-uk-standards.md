---
description: Clinical safety, UK/NHS language, and no-invented-numbers guardrails for all edits in the Diet App repository.
---

# Clinical Safety & UK Standards

1. **No Unapproved Clinical Numbers:** Do not invent or hardcode calorie targets, carbohydrate limits, protein gram thresholds, or BMI/weight-loss rate targets in copy, specs, or code. Ask the clinician-founder for any numerical rule, or mark placeholders clearly as `[Clinician to define]`.
2. **Version 1 Scope Boundary:** Design strictly for UK adults without complex medical conditions. Exclude GLP-1 therapies and clinical disease management to avoid triggering UK MHRA Software as a Medical Device (SaMD) requirements.
3. **UK & NHS Context:** Use UK supermarket and hospital food outlets (M&S Simply Food, NHS hospital canteens, Tesco, Sainsbury’s, Waitrose, Boots, Pret, Costa) alongside Indian and British home-cooked staples.
4. **No Shame or Perfectionism:** Support Minimum Viable Day (MVD) and shift-window workflows rather than rigid midnight resets or punitive streaks.
