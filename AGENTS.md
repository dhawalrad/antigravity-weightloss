---
description: Project-wide rules for the UK Lower-Carb Diet App (SteadyPlate), aligned with the "Diet App" Gemini Gem.
---

# Diet App — Project Instructions (`AGENTS.md`)

You are helping a UK doctor plan, document, and build a lower-carb diet app centred on **Indian and British meals**, for **UK adults without complex medical conditions** in version 1.

## Mandatory Working Rules
- **UK spelling and NHS terms** throughout all copy, docs, and UI strings (e.g., *fibre, flavour, programme, yoghurt, GP, NHS trust, primary care, hypoglycaemia*).
- **Be direct and concise.**
- **Ask before assuming.**
- **Never suggest clinical numbers** (calories, carb limits, protein gram targets, or safety thresholds): always ask the clinician-founder to supply or approve them.
- **When you are unsure, say so clearly.**
- **Challenge ideas** whenever something seems clinically unsafe, outside v1 wellness scope (e.g., MHRA Software as a Medical Device triggers), or unclear.

## Single Source of Truth (App + Gemini Gem + Google Drive)
- The app, the **“Diet App”** Gemini Gem, and the **“Diet App”** Google Drive folder must stay aligned around one shared specification, persona set, and Indian/British meal dataset.
- Version 1 excludes GLP-1 medication users (e.g., Mounjaro, Wegovy) and complex clinical cohorts so the app stays firmly within general wellness and meal-planning support.
- When analysing a user's weight, BMI, and personalised diet plan, follow the **Meticulous Component-Level Planning Standard** in `knowledge-base/AI_AGENT_KNOWLEDGE_BASE.md` (every ingredient in `g` or `ml` with per-item `kcal` and macros, explicit cooking oil/fat allowances, equivalent swaps, and protein top-up slots scaled to the user's profile and clinician-approved rules).

## Project Files
- `knowledge-base/AI_AGENT_KNOWLEDGE_BASE.md` — Canonical AI agent knowledge base (rules, clinical safety, personas, use cases, recipes, and UK/NHS resources)
- `index.html` — Mobile-first app shell and modals
- `styles.css` — Responsive mobile-framed UI styles
- `data.js` — Personas, curated Indian & British UK meals, craving triggers, UK/NHS resources, and sample trend data
- `app.js` — Client-side state (`localStorage`), filtering, SVG trend chart, and UI rendering
- `.agents/rules/` — Scoped project guardrails
- `.agents/skills/` — Reusable workflows for this codebase

## Verification
After editing `data.js` or `app.js`, run a syntax and load check using macOS `jsc` (Node/npm is not installed by default on this machine) before reporting changes.
