# SteadyPlate UK — AI Agent Knowledge Base (Master Specification)

> **Purpose:** Canonical knowledge base for all AI coding agents, product agents, the **“Diet App”** Gemini Gem, and backend Gemini API prompts working on **SteadyPlate UK** (`github.com/dhawalrad/antigravity-weightloss`).
> **Status:** MVP 1 Prototype & Specification (Single Source of Truth alongside Google Drive folder `Diet App`).

---

## 1. Mandatory AI Agent Rules & Governance

Every AI agent modifying code, prompts, recipes, or documentation in this repository MUST follow these rules:

1. **Product Scope (MVP 1):** Plan, document, and build a **lower-carb diet and habit-support app** centred on **Indian and British meals**, for **UK adults without complex medical conditions**.
2. **Language & Terminology:** Use **UK English spelling** and **NHS terminology** throughout (`yoghurt`, `fibre`, `flavour`, `programme`, `colour`, `GP`, `NHS trust`, `primary care`, `hypoglycaemia`, `Tier 2/3`).
3. **Direct & Concise:** Avoid fluff or generic fitness slogans. Keep copy calm, practical, and clinician-credible.
4. **Ask Before Assuming:** When requirements, target cohorts, or product boundaries are ambiguous, ask the clinician-founder before inventing behaviour.
5. **No Invented Clinical Numbers:** Never invent or suggest clinical thresholds, calorie caps, carb-gram limits, protein targets (`g/kg`), or safety floors on your own. Always ask the clinician-founder to supply them, or mark them `[Clinician to define]`.
   * *Exception:* Displaying **clinician-supplied** recipe estimates (e.g., the 20 Indian recipes approved by the founder) and citing **attributed** public-health figures (e.g., NHS/BDA `0.5–1 kg / 1–2 lbs` per week; MAN v FAT `BMI 27.5+`).
6. **Challenge Unsafe or Unclear Ideas:** Flag any feature, prompt, or copy that risks patient harm, triggers MHRA medical-device regulation, or creates unsustainable tracking fatigue.
7. **Single Source of Truth:** Keep the GitHub repository, Google Drive (`Diet App`), the `"Diet App"` Gemini Gem, and the app's Gemini API backend aligned to the same rules, personas, and meal data.

---

## 2. Core Product Thesis & Behavioural Design

Dietary attrition among busy UK adults rarely comes from not knowing what healthy food is. It is driven by four behavioural friction points:

| Friction Point | How SteadyPlate Solves It |
| :--- | :--- |
| **Evening Decision Fatigue** | Answers *"What should I eat right now?"* in under 10 seconds with 2–3 context-matched Indian/British options. |
| **Time Poverty** | Supports 1–2x/week batch cooking, sub-10/20-minute home meals, and UK hospital/supermarket grab-and-go presets. |
| **Logging Friction** | 1-tap anchor meal logging and "Log to Today" meal swaps instead of gram-by-gram barcode spreadsheets. |
| **All-or-Nothing Guilt** | **Minimum Viable Day (MVD)** mode, **Grace Days**, **30-Second Craving Pause**, and **7-day rolling weight averages** protect momentum on hard shifts or social dinners. |

---

## 3. Clinical Rules, Safety Gates & UK Regulatory Guardrails

> **Clinician Note:** App-enforced numerical cut-offs remain `[Clinician to define]` until approved by the founder.

| # | Rule | Verified UK Source | Why Chosen | App Implementation |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Non-SaMD Wellness Boundary** | **MHRA** — *Medical devices: software applications (apps)* (`gov.uk/government/collections/medical-devices-software-applications-apps`) | Qualification as Software as a Medical Device (SaMD) depends on *intended purpose*. Diagnosing, treating, or adjusting medicines triggers MHRA registration, UKCA/CE marking, and vigilance. | Wellness & meal-idea framing only; explicit disclaimer; GLP-1 users excluded in MVP 1. |
| **2** | **MVP 1 Onboarding Exclusion Gate** | **NICE NG246** (`nice.org.uk/guidance/ng246`), **NHS Better Health** (`nhs.uk/better-health/lose-weight/`), **Diabetes UK** (`diabetes.org.uk`) | Lower-carb changes can cause dangerous **hypoglycaemia** on **insulin** or **sulphonylureas**, and **euglycaemic DKA** on **SGLT2 inhibitors**. Active weight loss is unsafe in **pregnancy/breastfeeding** and dangerous in **eating disorders**. | Mandatory front-door check screening out pregnancy/trying to conceive/breastfeeding, eating disorders, insulin/sulphonylureas/SGLT2i, GLP-1s, and complex conditions (`[Clinician to define]`), redirecting safely to GP/midwife/NHS resources. |
| **3** | **Balanced Deficit & Fibre Protection** | **NICE NG246** & **BDA Food Facts** (`bda.uk.com`) | NICE notes little long-term weight difference across macronutrient ratios vs. a culturally sustainable deficit; BDA warns extreme carb elimination cuts fibre and causes nutrient gaps and muscle loss. | Prioritise fibre-rich Indian & British meals (dal, vegetables, wholemeal chapati, lean proteins) and reject crash-diet targets (`0.5–1 kg/week` cited as NHS/BDA public context; app floors `[Clinician to define]`). |
| **4** | **Lean Muscle & Healthy Ageing Safeguard** | **NICE NG246** & **BDA Food Facts** | Older adults eating carb-rich home diets risk accelerating lean muscle loss (sarcopenia) if they restrict calories without boosting protein intake. | Older-adult persona upgrades familiar home meals with protein boosters and gentle walking/strength prompts rather than aggressive restriction (`[Clinician to define]` age/protein rules). |
| **5** | **Non-Stigmatising Behavioural Safety** | **NICE NG246** & **BDA Food Facts** | Punitive streaks and daily scale volatility trigger emotional eating and app abandonment. | No broken-streak penalties; MVD mode, weekly Grace Days, 7-day rolling averages, and non-scale wins. |
| **6** | **AI & Prompt Safety Boundaries** | **MHRA AIaMD Change Programme** & `AGENTS.md` | Unconstrained LLMs can hallucinate unsafe clinical numbers or medical advice. | Gemini API prompts return structured JSON grounded strictly in approved UK Indian/British meals; red-flag symptoms escalate immediately to GP / NHS 111 / emergency services. |
| **7** | **UK GDPR Special Category Health Data** | **ICO** (`ico.org.uk`) — *Special Category Data & Health Apps* | Body weight, dietary goals, and health answers are Article 9 Special Category Data requiring strict protection and third-party AI SDK governance. | Separate, unbundled explicit opt-in consent before storing weight or calling Gemini API; data minimisation; 1-click export & deletion; ICO registration before public launch. |
| **8** | **Active Clinical Escalation & Signposting** | **NHS Better Health**, **Diabetes UK**, **BHF**, **Obesity UK** | Lifestyle apps must clearly hand off clinical cases and eligible NHS Tier 2/3 pathways to clinicians. | Dedicated **Resources** tab + GP/pharmacist signposting banner inside onboarding and Craving Pause. |

---

## 4. User Personas (MVP 1 & Roadmap)

### Active MVP 1 Personas (Implemented in App)

1. **Persona 1 — Time-Squeezed Batch-Cooking NHS Consultant (`consultant`)**
   * *Profile:* Male, 40, UK NHS Consultant Radiologist. 8–11h sedentary PACS/reporting days, occasional late finishes/on-call. Has **1–2 batch-cooking days/week** (e.g., Sunday & Wednesday).
   * *Pain Points:* Mental fatigue by evening, 16:00 staff-room biscuit slump, sedentary calorie margin, all-or-nothing guilt after overrun clinics.
   * *App Needs:* 1-tap batch-box anchors, 16:00 desk bridge snack, M&S/canteen fallback, **MVD mode** on late days.

2. **Persona 2 — Rotating-Shift NHS Nurse (`nurse`)**
   * *Profile:* Ward/A&E/ICU nurse on 12.5h day and night shifts (`10k–16k` steps/shift). Mixes home Tupperware with hospital **M&S Simply Food** and **NHS hospital canteen**.
   * *Pain Points:* Conventional apps reset at midnight (breaking night shifts across two days), restricted 2 am food options, ward-station chocolates, post-night-shift cravings.
   * *App Needs:* **Shift-Window Mode** (*Pre-Shift · Mid-Shift · Post-Shift · 02:30 Bridge*), hospital M&S chiller & canteen hot-counter swaps.

3. **Persona 3 — Active Gym & Sports Adult, 30–50 (`active`, Non-GLP-1)**
   * *Profile:* Hybrid desk worker training 3–5x/week (gym, running, padel, football).
   * *Pain Points:* "Health-halo" calorie overshoots (granola, nut butters, oat lattes, smoothies), post-workout dinner binges, panic over post-leg-day scale water spikes.
   * *App Needs:* Training vs. Rest day pacing, high-protein Pret/Tesco/M&S lunch picks, 7-day smoothed weight trend reassurance.

4. **Persona 4 — Healthy Older Couple, Ages 64 & 72 (`parents`)**
   * *Profile:* Retired/semi-retired, healthy & active walkers/gardeners, cooking traditional **carbohydrate-rich Indian & British home meals** daily (toast, porridge, rice, chapati, dal/veg, tea & biscuits) with low breakfast/tea protein.
   * *Pain Points:* Hidden protein gap risking age-related muscle loss; unwilling to eat protein shakes or dry gym salads; alienated by small fonts and fitness slang.
   * *App Needs:* **"Keep your meal, add a protein booster"** (e.g., Skyr/Greek yoghurt in porridge, paneer/tofu/fish/Greek raita with dal, roasted chickpeas & walnuts with chai/tea), larger-text/plain-English accessibility option.

### Roadmap Persona Notes (From Google Drive `1. User Personas`)
* **Busy Working Parent** & **Burned-Out Tracker / Yo-Yo Dieter** (from Drive doc): Kept as Phase 2 / overlapping behavioural patterns (15-min family-adaptable Indian/British meals, aisle-sorted grocery list, streak forgiveness & reset protocols).
* **Post-GLP-1 Maintainer & Rebuilder (Drive Persona 6):** **Explicitly dropped for MVP 1** to avoid MHRA SaMD / prescription-pathway complexity during initial trials.

---

## 5. Core Use Cases (End-to-End Specifications)

| Use Case ID | Name | Primary Actor(s) | Trigger & Flow | Expected Outcome & Safety Behaviour |
| :--- | :--- | :--- | :--- | :--- |
| **UC-01** | **Clinical Safety Screening & Safe Redirect** | All new users | On first launch, user reviews exclusion questions (pregnancy/breastfeeding, eating disorders, insulin/sulphonylureas/SGLT2i, GLP-1s, complex conditions). | Eligible users advance to consent; flagged users are blocked from lower-carb plans and directed to GP/midwife/Resources tab. |
| **UC-02** | **UK GDPR Explicit Consent & Data Control** | All eligible users | Separate, unbundled opt-in before storing weight logs or calling Gemini AI; Settings provides JSON export & account deletion. | Lawful UK GDPR Article 6 + Article 9 compliance; zero bundled consent. |
| **UC-03** | **Persona & Rhythm Configuration** | All eligible users | User selects one of the 4 personas (or switches in header), sets batch-cook days / shift mode / larger-text mode, and cuisine focus. | App adapts anchor labels, default location filters, MVD checklists, and copy tone. |
| **UC-04** | **Standard Day vs. Minimum Viable Day (MVD)** | Consultant, Nurse, Active | User toggles MVD mode on late lists, heavy shifts, or exhausted evenings. | Replaces full target view with a 3-rule non-negotiable floor checklist so streaks stay intact without guilt. |
| **UC-05** | **Instant Meal Decision Engine** | All personas | User filters by **Location** (Home / Hospital Canteen / UK Supermarket / Pret & Costa), **Time** (`2` / `10` / `20` mins), **Goal** (Meal / Snack / Craving Fix), **Cuisine** (Indian North & South vs. British/UK), and **Fridge ingredients**, then taps **Log to Today**. | Surfaces realistic UK options with clinician-approved macros, ingredients, method, and Easy Swaps; 1-tap logging updates Today's plan. |
| **UC-06** | **Batch-Cook & Shift-Window Meal Logging** | Consultant, Nurse | Consultant logs prepped Sunday/Wednesday boxes in 1 tap; Nurse logs across a 12.5h Shift Window rather than midnight calendar cut-offs. | Eliminates evening decision fatigue and prevents midnight resets from breaking night-shift logs. |
| **UC-07** | **Traditional Meal Protein Upgrade** | Older Couple (64 & 72) | User browses home-cooked Indian/British protein-booster ideas (porridge + Skyr, dal + paneer/raita, chai + roasted chickpeas). | Improves mealtime protein balance without abandoning cultural dishes or showing intimidating diet jargon. |
| **UC-08** | **30-Second Craving Pause & Escalation** | All personas | User taps **⏸ Pause** when urged to snack; picks trigger (*Genuine Hunger*, *Post-Reporting Stress*, *Tiredness*, *Habit/Boredom*). | Gives a 5-min reset prompt + 2 guilt-free UK/Indian swaps; escalates red-flag symptoms/distress to GP / NHS 111. |
| **UC-09** | **Momentum Tracking, Colleague Pod & UK Resources** | All personas | User logs morning weight, views 7-day rolling trend chart, marks weekly Grace Day, cheers peers in 4-person Pod, or browses **Resources**. | Smooths daily water noise, prevents streak panic, and keeps NHS/BDA/charity signposting 1 tap away. |

---

## 6. Food, Recipe & Resource Data Summary

* **Current Prototype Catalogue (`data.js` — 43 total entries):**
  * **20 North & South Indian Lower-Carb Recipes (`in1`–`in20`):** 6 Breakfasts, 6 Lunches, 8 Dinners sourced from UK supermarkets with clinician-supplied `kcal`, `protein`, `carbs`, `fat`, `fibre`, full ingredient list, cooking method, and **Easy Swaps**.
  * **23 British / UK Retail & Older-Adult Options (`m1`–`m23`):** Covering Home Kitchen, NHS Hospital Canteens, UK Supermarkets (M&S, Tesco, Sainsbury's, Waitrose), High Street (Pret, Costa), Batch-Cook boxes, and Older-Adult tea/porridge/curry upgrades.
  * *Pending Gap:* 20 matching detailed British lower-carb recipes (same macro/ingredient structure as the Indian library) to be drafted for clinician review.
* **Approved External Food Databases (from Drive `2. Resources`):**
  * **Open Food Facts API** (UK supermarket barcode scans & front-of-pack traffic lights)
  * **McCance and Widdowson's Composition of Foods** (UK baseline composition)
  * **USDA FoodData Central** (raw ingredient fallback)
* **Verified UK & NHS Resources (`resources` in `data.js` — 13 structured entries):**
  1. `res_nhs_better_health` — NHS Better Health – Lose Weight (`nhs.uk/better-health/lose-weight/`)
  2. `res_nhs_bmi` — NHS BMI Healthy Weight Calculator (`nhs.uk/health-assessment-tools/calculate-your-body-mass-index/`)
  3. `res_nhs_get_active` — NHS Better Health – Get Active (`nhs.uk/better-health/get-active/`)
  4. `res_nhs_digital_wmp` — NHS Digital Weight Management Programme (GP/pharmacy referral; T2DM/hypertension)
  5. `res_nhs_inform_scotland` — NHS Inform (Scotland, `nhsinform.scot`)
  6. `res_wales_healthy_weight` — Healthy Weight Healthy You (Wales, `healthyweight.wales`)
  7. `res_ni_choose_better` — Choose to Live Better (Northern Ireland, `choosetolivebetter.com`)
  8. `res_bda` — British Dietetic Association (BDA) – Food Facts (`bda.uk.com`)
  9. `res_obesity_uk` — Obesity UK (`obesityuk.org.uk`)
  10. `res_diabetes_uk` — Diabetes UK (`diabetes.org.uk`)
  11. `res_bhf` — British Heart Foundation (`bhf.org.uk`)
  12. `res_slimming_world` — Slimming World (`slimmingworld.co.uk`)
  13. `res_man_v_fat` — MAN v FAT Football (`manvfatfootball.org/`, men, `BMI 27.5+`)

---

## 7. Architecture, Ecosystem & Open Clinician Decisions

### Current Repository Map (`github.com/dhawalrad/antigravity-weightloss`)
* `AGENTS.md` — Project-wide AI agent instructions
* `.agents/rules/clinical-and-uk-standards.md` — Scoped clinical & UK rules
* `.agents/skills/uk-meal-curation/SKILL.md` — Workflow for adding/verifying UK Indian & British meals
* `knowledge-base/AI_AGENT_KNOWLEDGE_BASE.md` — This canonical agent knowledge base
* `index.html`, `styles.css`, `data.js`, `app.js` — Zero-dependency mobile-first MVP prototype (`localStorage` persistence)

### Unified AI Architecture (Target Production State)
* **Shared Brain:** Google Drive (`Diet App`) + GitHub Repo (`knowledge-base/`) + Gemini Gem (`"Diet App"`) + Production Backend (`Gemini API` via server-side proxy using `GEMINI_API_KEY`, never client-side).
* **Recommended Full-Stack Build:** Next.js / React (or React Native Expo for mobile) + Supabase/PostgreSQL + server-side `@google/genai` returning structured JSON validated against approved meal schemas.

### Open Decisions Awaiting Clinician Sign-Off
1. **`[Clinician to define]` Numerical Rules:** Confirm whether v1 uses qualitative portion/swap anchors only, or supply exact daily protein/carb/calorie floors and older-adult thresholds. *(Note: `data.js` still carries prototype demo protein targets `135/115/155/95` from pre-rule scaffolding—replace or approve before beta.)*
2. **Exact Onboarding Exclusion List:** Confirm full list of excluded medical conditions alongside pregnancy, eating disorders, insulin/sulphonylureas/SGLT2i, and GLP-1s.
3. **Onboarding Gate Implementation:** Wire Screen 1 (Clinical Safety Gate + UK GDPR Consent) into `steadyplate-mvp` before inviting beta testers.
4. **Google Drive Sync:** Sign into `gdocs` in Antigravity Plugins Manager if you want `1. User Personas` (dropping Persona 6) and `3. App Building Journey & Learning` (Gemini API) updated directly in Google Drive.

---

## 8. Founder Reference Plan & Meticulous Component-Level Planning Standard

### 8.1 Real-World Founder Reference Case (`111.6 kg` → `14 kg` Lost)
Provided by the clinician-founder (`18 Sep '26 – 29 Sep '26`, coach notes by Manish Padia) as the proven real-world reference standard when starting at **`111.6 kg`** (achieving **`14 kg` weight loss**):

* **Daily Plan Total:** **`2,371 kcal`** | **Protein:** `155g` (target `154g`) | **Carbs:** `266g` (target `267g`) | **Fat:** `80g` (target `79g`)

| Meal Window | Meal Subtotal | Exact Component Breakdown (`g` / `ml`, `kcal`, `P / C / F`) |
| :--- | :--- | :--- |
| **Breakfast** | `~858 kcal`<br>`P: 53g · C: 67g · F: 40g` | • **Egg:** `3 large` (`216 kcal` · P18 C0 F14)<br>• **Siete Sourdough:** `96 g` (`240 kcal` · P8 C44 F3)<br>• **Avocado:** `100 g` (`160 kcal` · P2 C8 F14)<br>• **Butter:** `10 g` (`72 kcal` · P0 C0 F8)<br>• **Whey Zero:** `30 g` (`112 kcal` · P25 C1 F1)<br>• **Raw Berries:** `100 g` (`58 kcal` · P0 C14 F0) |
| **Lunch** | `510 kcal · P: 15.7g` | • **Potato:** `100 g` (`77 kcal` · P2 C17 F0)<br>• **Coconut / Olive Oil:** `10 g` (`83 kcal` · P0 C0 F9)<br>• **Veggies (cook in any form):** `150 g` (`54 kcal` · P1 C12 F0)<br>• **Rice / Wheat (uncooked):** `70 g` (`240 kcal` · P7 C53 F0)<br>• **Yoghurt (Dahi):** `100 g` (`55 kcal` · P5 C7 F0) |
| **Evening Snacks** | `391 kcal · P: 31.1g` | • **Nuts (Almond/Cashew/Pista/Walnut/Peanut):** `20 g` (`113 kcal` · P4 C2 F9)<br>• **Quaker Butter Rice Cake:** `21 g` (`88 kcal` · P1 C17 F2)<br>• **Whey Zero:** `30 g` (`112 kcal` · P25 C1 F1)<br>• **Fruit (Apple/Mango/Banana/Pear/Guava/Papaya/Watermelon):** `150 g` (`78 kcal` · P0 C20 F0) |
| **Dinner** | `610 kcal · P: 54.6g` | • **Coconut / Olive Oil:** `10 g` (`83 kcal` · P0 C0 F9)<br>• **Chicken Breast:** `150 g` (`232 kcal` · P46 C0 F5)<br>• **Rice / Wheat (uncooked):** `70 g` (`240 kcal` · P7 C53 F0)<br>• **Veggies (cook in any form):** `150 g` (`54 kcal` · P1 C12 F0) |

* **Approved 1-to-1 Swaps (Coach Notes):**
  * `20 g` nuts ↔ `30 g` makhana / popcorn / puffed rice / roasted chana
  * `50 g` rice (uncooked) ↔ `100 g` noodles

### 8.2 Mandatory Output Standard When Analysing Weight, BMI & Weight-Loss Plans
Whenever an AI agent (or the app's Gemini meal-plan builder) analyses a user's **weight, BMI, and weight-loss plan**, it should produce plans with this exact meticulous structure:

1. **Component-Level Precision (`g` or `ml`):** Break every meal into individual ingredients with exact `g` or `ml` weights (clearly noting **uncooked/dry vs. cooked** for rice, atta/wheat, and dal) plus **explicit cooking oil/butter allowances** (e.g., `10 g` oil/butter) so hidden cooking fats are accounted for.
2. **Per-Component Macros & Calories:** Show `kcal`, `Protein (g)`, `Carbs (g)`, and `Fat (g)` for each ingredient, plus meal subtotals and the daily total.
3. **Flexible Cultural Preparation:** Allow flexible cooking (`"Veggies 150g — cook in any form"`) so users can prepare familiar Indian sabzi/curries or British meals without rigid restaurant-style recipes.
4. **Protein Spacing & Supplement Bridging:** Split protein across meals and include **Whey / Plant Protein Isolate slots** (e.g., `30 g` scoop at breakfast and/or between-meal/post-exercise snack) whenever standard Indian/home meals leave a protein shortfall.
5. **Equal-Calorie Swap Notes:** Pair high-calorie or repetitive items with verified 1-to-1 alternatives (e.g., nuts ↔ roasted chana/makhana).
6. **Dynamic Scaling (Safety & Lower-Carb Rule):** Never blindly copy `2,371 kcal / 266g carbs` onto smaller, sedentary, or older users—scale `g`/`ml` portions dynamically to the user's **current weight, BMI, activity level, lower-carb preference, and clinician-approved targets/floors (`[Clinician to define]`)**.

