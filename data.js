window.STEADYPLATE_DATA = {
  personas: [
    {
      id: "consultant",
      pillLabel: "👨‍⚕️ Consultant (40M)",
      subtitle: "NHS Consultant · Long days · 1–2 batch-cook days",
      standardTitle: "Standard Reporting Day",
      standardDesc: "Target: 135g protein · Batch boxes + M&S fallback",
      mvdTitle: "Late List / On-Call MVD",
      mvdDesc: "Brain fried? Hit 3 non-negotiable floors & protect the streak.",
      proteinTarget: 135,
      mvdProteinTarget: 100,
      defaultLocationFilter: "all",
      proteinHintIdle: "Sedentary PACS hours make high protein & planned 4 pm bridges essential.",
      proteinHintHit: "Protein floor hit — strong satiety protection through late reporting.",
      mvdFloors: [
        { id: "mvd_protein", label: "Hit 100g+ protein today (batch box or M&S wrap)" },
        { id: "mvd_drinks", label: "Zero liquid calories (black coffee, tea, water)" },
        { id: "mvd_walk", label: "10-minute brisk walk after final scan list" }
      ],
      anchors: [
        {
          slot: "breakfast",
          slotLabel: "Morning Anchor (Before Commute)",
          title: "0% Greek Yogurt (200g) + Berries + 20g Chia/Seeds",
          protein: 26,
          kcal: 310,
          logged: false
        },
        {
          slot: "lunch",
          slotLabel: "Lunch Anchor (Batch Box / M&S)",
          title: "Sunday Batch: Spiced Chicken & Chickpea Box (or M&S Wrap)",
          protein: 44,
          kcal: 490,
          logged: false
        },
        {
          slot: "dinner",
          slotLabel: "Dinner Anchor (Batch / 10-Min)",
          title: "Batch Turkey Keema + Microwave Rice & Spinach (or Air-Fryer Salmon)",
          protein: 45,
          kcal: 530,
          logged: false
        },
        {
          slot: "snack",
          slotLabel: "16:00 Reporting-Room Bridge",
          title: "Arla Protein Yogurt Pot or 2 Babybel Light + Apple",
          protein: 20,
          kcal: 195,
          logged: false
        }
      ]
    },
    {
      id: "nurse",
      pillLabel: "🩺 Shift Nurse",
      subtitle: "12.5h Shift Window · Home Tupperware + Hospital M&S/Canteen",
      standardTitle: "Shift-Window Mode",
      standardDesc: "Target: 115g protein · Home + Hospital M&S & Canteen",
      mvdTitle: "Heavy Shift / Night MVD",
      mvdDesc: "No midnight reset panic—hit 3 shift floors across your 12.5h window.",
      proteinTarget: 115,
      mvdProteinTarget: 90,
      defaultLocationFilter: "canteen",
      proteinHintIdle: "Structured mid-shift & 2 am anchors stop ward-station biscuit grazing.",
      proteinHintHit: "Shift protein target hit — steadier energy through handover.",
      mvdFloors: [
        { id: "mvd_protein", label: "Hit 90g+ protein across your full shift window" },
        { id: "mvd_drinks", label: "2L water + swap sugary lattes for flat white / diet" },
        { id: "mvd_walk", label: "Skip ward-station chocolates during charting" }
      ],
      anchors: [
        {
          slot: "breakfast",
          slotLabel: "Pre-Shift Anchor (Home)",
          title: "Overnight Protein Oats + Berries (Grab from Fridge)",
          protein: 32,
          kcal: 380,
          logged: false
        },
        {
          slot: "lunch",
          slotLabel: "Mid-Shift Break (Hospital M&S / Canteen)",
          title: "M&S High-Protein Chicken Wrap + Boiled Egg Pot (or Canteen Jacket + Tuna)",
          protein: 42,
          kcal: 490,
          logged: false
        },
        {
          slot: "dinner",
          slotLabel: "Post-Shift Anchor (Home)",
          title: "Home Batch Pasta Bake / Tuna & Cottage Cheese Jacket Potato",
          protein: 38,
          kcal: 470,
          logged: false
        },
        {
          slot: "snack",
          slotLabel: "Night-Shift 02:30 / Afternoon Bridge",
          title: "M&S Protein Yogurt Pot + Peppermint Tea (Skip Vending)",
          protein: 18,
          kcal: 165,
          logged: false
        }
      ]
    },
    {
      id: "active",
      pillLabel: "🏋️ Active 30–50",
      subtitle: "Gym & Sports 4x/wk · Non-clinical lean fat loss",
      standardTitle: "Training / Lean Cut Day",
      standardDesc: "Target: 155g protein · High satiety + workout fuel",
      mvdTitle: "Busy Travel / Rest MVD",
      mvdDesc: "Desk-bound or travelling? Protect 125g protein & skip health-halo extras.",
      proteinTarget: 155,
      mvdProteinTarget: 125,
      defaultLocationFilter: "supermarket",
      proteinHintIdle: "Watch 'health-halo' extras (granola, nut butter, oat lattes) on desk hours.",
      proteinHintHit: "155g+ hit — supports muscle retention & keeps post-gym cravings calm.",
      mvdFloors: [
        { id: "mvd_protein", label: "Hit 125g+ protein across 3–4 feedings" },
        { id: "mvd_drinks", label: "No liquid calories (swap oat lattes/smoothies)" },
        { id: "mvd_walk", label: "8,000+ steps or 45-min training session" }
      ],
      anchors: [
        {
          slot: "breakfast",
          slotLabel: "Morning Fuel",
          title: "3-Egg Feta & Spinach Scramble + 1 Slice Seeded Toast",
          protein: 32,
          kcal: 410,
          logged: false
        },
        {
          slot: "lunch",
          slotLabel: "Office / High-Street Lunch",
          title: "Pret Chicken Avocado Salad + Egg Pot (or Tesco High-Protein Deal)",
          protein: 45,
          kcal: 510,
          logged: false
        },
        {
          slot: "dinner",
          slotLabel: "Post-Workout Dinner",
          title: "Crispy Miso Salmon or Double Chicken Breast + Edamame & Rice",
          protein: 52,
          kcal: 580,
          logged: false
        },
        {
          slot: "snack",
          slotLabel: "Pre-Gym / Evening Protein Fix",
          title: "Clear Whey or 200g Skyr + Frozen Raspberries + Dark Choc",
          protein: 26,
          kcal: 210,
          logged: false
        }
      ]
    },
    {
      id: "parents",
      pillLabel: "🌿 Parents (64 & 72)",
      subtitle: "Healthy Older Adults · Boosting protein in carb-rich home meals",
      standardTitle: "3×25g Protein Balance",
      standardDesc: "Goal: 95g protein · Upgrade familiar home meals (no crash diet)",
      mvdTitle: "Gentle Strength Day",
      mvdDesc: "Focus on 3 protein-topped meals + a pleasant 20-min walk.",
      proteinTarget: 95,
      mvdProteinTarget: 75,
      defaultLocationFilter: "home",
      proteinHintIdle: "Aim for ~25–30g protein at each meal to protect muscle & steady energy.",
      proteinHintHit: "95g reached! Balanced morning, midday & evening protein achieved.",
      mvdFloors: [
        { id: "mvd_protein", label: "Add 1 protein booster to morning & midday meals" },
        { id: "mvd_drinks", label: "Good hydration (6–8 cups water/herbal or light tea)" },
        { id: "mvd_walk", label: "20-minute outdoor walk + light chair/stair strength" }
      ],
      anchors: [
        {
          slot: "breakfast",
          slotLabel: "Morning Meal (Protein Upgrade)",
          title: "Porridge Stirred with 150g Skyr + Almonds (or 2 Eggs on 1 Toast)",
          protein: 26,
          kcal: 360,
          logged: false
        },
        {
          slot: "lunch",
          slotLabel: "Midday Home Meal + Booster",
          title: "Home Dal / Veg Curry + 100g Paneer or Thick Greek Yogurt Raita",
          protein: 29,
          kcal: 470,
          logged: false
        },
        {
          slot: "dinner",
          slotLabel: "Evening Family Dinner",
          title: "Grilled Fish / Chicken / Lentil Stew + 1 Chapati or Small Potato + Veg",
          protein: 32,
          kcal: 450,
          logged: false
        },
        {
          slot: "snack",
          slotLabel: "16:30 Tea-Time Swap",
          title: "Chai / Tea + Roasted Chickpeas & Handful Walnuts (Swap Biscuits)",
          protein: 10,
          kcal: 170,
          logged: false
        }
      ]
    }
  ],

  mvdFloors: [
    { id: "mvd_protein", label: "Hit 100g+ protein today (anchor meals or shakes)" },
    { id: "mvd_drinks", label: "Zero liquid calories (water, black coffee, tea, diet)" },
    { id: "mvd_walk", label: "10-minute brisk walk after clinic / reporting" }
  ],

  defaultAnchors: [
    {
      slot: "breakfast",
      slotLabel: "Breakfast Anchor",
      title: "0% Greek Yogurt (200g) + Berries + 20g Chia/Nuts",
      protein: 24,
      kcal: 310,
      logged: false
    },
    {
      slot: "lunch",
      slotLabel: "Lunch Anchor (Workday)",
      title: "M&S High-Protein Chicken & Tzatziki Wrap + Apple",
      protein: 38,
      kcal: 460,
      logged: false
    },
    {
      slot: "dinner",
      slotLabel: "Dinner Anchor",
      title: "10-Min Air-Fryer Salmon + Microwave Veg & Rice Pouch",
      protein: 40,
      kcal: 540,
      logged: false
    },
    {
      slot: "snack",
      slotLabel: "Afternoon / Evening Bridge",
      title: "Arla Protein Yogurt Pot or Clear Whey + Handful Almonds",
      protein: 22,
      kcal: 210,
      logged: false
    }
  ],

  meals: [
    {
      id: "m1",
      title: "0% Skyr / Greek Yogurt Bowl with Berries & Pumpkin Seeds",
      location: "home",
      locationLabel: "Home Kitchen",
      time: 2,
      goal: "meal",
      slot: "breakfast",
      protein: 28,
      kcal: 310,
      ingredients: ["yogurt"],
      why: "Zero cooking, 28g protein in 2 minutes, keeps morning reporting hunger steady.",
      steps: "200g 0% Greek yogurt or Skyr + frozen berries + 1 tbsp pumpkin seeds."
    },
    {
      id: "m2",
      title: "3-Egg Feta & Spinach Scramble on 1 Slice Seeded Toast",
      location: "home",
      locationLabel: "Home Kitchen",
      time: 10,
      goal: "meal",
      slot: "breakfast",
      protein: 29,
      kcal: 390,
      ingredients: ["eggs", "cheese"],
      why: "Warm, savoury and filling without heavy mid-morning carb crash.",
      steps: "Scramble 3 eggs with handful of spinach and 30g light feta; serve on 1 slice toast."
    },
    {
      id: "m3",
      title: "Overnight Protein Oats (Prepped in 90 Seconds)",
      location: "home",
      locationLabel: "Home Kitchen",
      time: 2,
      goal: "meal",
      slot: "breakfast",
      protein: 32,
      kcal: 380,
      ingredients: ["oats", "yogurt"],
      why: "Grab from the fridge at 7:30 am before leaving for the hospital.",
      steps: "45g oats + 150ml milk + 100g Greek yogurt + 1/2 scoop whey + berries."
    },
    {
      id: "m4",
      title: "10-Min Chicken, Microwave Grains & Tenderstem Skillet",
      location: "home",
      locationLabel: "Home Kitchen",
      time: 10,
      goal: "meal",
      slot: "dinner",
      protein: 45,
      kcal: 510,
      ingredients: ["chicken"],
      why: "Minimal washing up after a long day; high volume and 45g protein.",
      steps: "Pan-sear pre-sliced chicken breast with garlic/soy; toss in 1/2 grain pouch & steamed broccoli."
    },
    {
      id: "m5",
      title: "Crispy Miso Salmon, Frozen Edamame & Jasmine Rice",
      location: "home",
      locationLabel: "Home Kitchen",
      time: 20,
      goal: "meal",
      slot: "dinner",
      protein: 41,
      kcal: 560,
      ingredients: ["fish"],
      why: "Feels like a proper restaurant dinner in 15–20 mins using air-fryer or oven.",
      steps: "Glaze salmon fillet with 1 tsp miso + soy; air-fry 11 mins. Serve with microwave edamame & rice."
    },
    {
      id: "m6",
      title: "Tuna, Cottage Cheese & Sweetcorn Jacket Potato",
      location: "home",
      locationLabel: "Home Kitchen",
      time: 10,
      goal: "meal",
      slot: "dinner",
      protein: 42,
      kcal: 470,
      ingredients: ["fish", "cheese"],
      why: "Ultra-high satiety comfort food using microwave jacket potato & store-cupboard staples.",
      steps: "Microwave potato 8 mins; top with 1 tin tuna in spring water + 100g cottage cheese + black pepper."
    },
    {
      id: "m7",
      title: "Hospital Canteen: Jacket Potato + Tuna + Side Salad (Skip Butter)",
      location: "canteen",
      locationLabel: "Hospital Canteen",
      time: 2,
      goal: "meal",
      slot: "lunch",
      protein: 34,
      kcal: 480,
      ingredients: ["fish"],
      why: "Available in almost every NHS trust canteen; ask for no butter to save ~150 kcal.",
      steps: "Pick medium jacket potato, double tuna/cottage cheese topping, and drizzle lemon or vinegar on salad."
    },
    {
      id: "m8",
      title: "Hospital Canteen: Grilled Chicken / Fish + Double Veg (Swap Chips)",
      location: "canteen",
      locationLabel: "Hospital Canteen",
      time: 2,
      goal: "meal",
      slot: "lunch",
      protein: 40,
      kcal: 460,
      ingredients: ["chicken", "fish"],
      why: "Simplest hot meal rule in any canteen: keep the protein, swap chips for double veg or small new potatoes.",
      steps: "Ask for hot counter chicken breast or baked fish + two portions of veg/salad."
    },
    {
      id: "m9",
      title: "Canteen Soup + 2 Boiled Eggs or Protein Yogurt",
      location: "canteen",
      locationLabel: "Hospital Canteen",
      time: 2,
      goal: "meal",
      slot: "lunch",
      protein: 24,
      kcal: 340,
      ingredients: ["eggs", "yogurt"],
      why: "Soup alone leaves you starving by 3 pm; pairing with eggs or yogurt prevents afternoon biscuit raids.",
      steps: "Grab tomato or lentil soup + add a protein pot or 2 boiled eggs from the chiller."
    },
    {
      id: "m10",
      title: "Tesco Meal Deal Upgrade: Chicken Salad Sandwich + Protein Yogurt + Zero Drink",
      location: "supermarket",
      locationLabel: "Tesco / Sainsbury's",
      time: 2,
      goal: "meal",
      slot: "lunch",
      protein: 42,
      kcal: 520,
      ingredients: ["chicken", "yogurt"],
      why: "Turns a standard £3.60–£4.00 UK meal deal into a 42g-protein lunch by swapping crisps for yogurt/eggs.",
      steps: "Main: Chicken or Egg & Cress sandwich/wrap · Side: Arla Protein Yogurt or Egg Pot · Drink: Diet/Water."
    },
    {
      id: "m11",
      title: "M&S Food on the Move: High-Protein Chicken & Tzatziki / Teriyaki Salmon",
      location: "supermarket",
      locationLabel: "M&S Simply Food",
      time: 2,
      goal: "meal",
      slot: "lunch",
      protein: 38,
      kcal: 460,
      ingredients: ["chicken", "fish"],
      why: "Zero prep, hospital-concierge friendly (M&S is in many UK hospitals), consistent calorie labelling.",
      steps: "Look for M&S High Protein salads or wraps + pair with a small pot of berries."
    },
    {
      id: "m12",
      title: "Waitrose / Sainsbury's: Cooked Rotisserie Chicken Breast + Bagged Slaw",
      location: "supermarket",
      locationLabel: "UK Supermarket",
      time: 2,
      goal: "meal",
      slot: "dinner",
      protein: 48,
      kcal: 430,
      ingredients: ["chicken"],
      why: "On nights you get home at 8 pm too tired to cook—5 minutes from bag to plate.",
      steps: "Grab pre-cooked sliced chicken breast + crunchy Asian slaw bag (use half dressing) + microwave rice."
    },
    {
      id: "m13",
      title: "Pret a Manger: Chicken Avocado & Herb Salad + Boiled Egg Pot",
      location: "highstreet",
      locationLabel: "Pret a Manger",
      time: 2,
      goal: "meal",
      slot: "lunch",
      protein: 39,
      kcal: 490,
      ingredients: ["chicken", "eggs"],
      why: "Avoids heavy mayonnaise baguettes that cause 2:30 pm post-lunch reporting drowsiness.",
      steps: "Pick a Pret Salad Box or Super Plate + black Americano or sparkling water."
    },
    {
      id: "m14",
      title: "Costa Coffee: M&S Chicken Caesar Wrap + Skimmed Flat White",
      location: "highstreet",
      locationLabel: "Costa Coffee",
      time: 2,
      goal: "meal",
      slot: "lunch",
      protein: 31,
      kcal: 440,
      ingredients: ["chicken"],
      why: "Realistic pick between clinics when Costa is the closest open option.",
      steps: "Swap pastry/toastie for the M&S Chicken wrap + hold syrups on coffee."
    },
    {
      id: "m15",
      title: "Cottage Cheese on 2 Oatcakes + Sliced Cucumber & Pepper",
      location: "home",
      locationLabel: "Home Kitchen",
      time: 2,
      goal: "snack",
      slot: "snack",
      protein: 18,
      kcal: 210,
      ingredients: ["cheese", "oats"],
      why: "Crunchy, savoury, high-casein protein that digests slowly.",
      steps: "Spread 120g cottage cheese over 2 Nairn's oatcakes with cracked black pepper."
    },
    {
      id: "m16",
      title: "Frozen Raspberries + 150g Skyr + 10g Dark Chocolate Chips",
      location: "home",
      locationLabel: "Home Kitchen",
      time: 2,
      goal: "craving",
      slot: "snack",
      protein: 18,
      kcal: 195,
      ingredients: ["yogurt"],
      why: "Cold, sweet, dessert-like texture for 9 pm sofa cravings without breaking your day.",
      steps: "Stir frozen berries into cold Skyr (it turns semi-frozen like soft serve) + top with dark choc."
    },
    {
      id: "m17",
      title: "2 Babybel Light + Crisp Pink Lady Apple + Peppermint Tea",
      location: "supermarket",
      locationLabel: "UK Supermarket / Desk",
      time: 2,
      goal: "snack",
      slot: "snack",
      protein: 11,
      kcal: 175,
      ingredients: ["cheese"],
      why: "Easy to keep in a department fridge for mid-afternoon reporting sessions.",
      steps: "Pair crunch (apple) with protein/fat (2 Babybel Light) and a hot drink."
    },
    {
      id: "m18",
      title: "Roasted Salted Edamame / Broad Beans + Diet Drink (Evening Crunch Fix)",
      location: "supermarket",
      locationLabel: "Home / Supermarket",
      time: 2,
      goal: "craving",
      slot: "snack",
      protein: 14,
      kcal: 140,
      ingredients: [],
      why: "Replaces a 250-kcal sharing bag of crisps when you just want salty crunch.",
      steps: "Grab a single 30g pack of roasted edamame or fava beans + chilled sparkling water."
    },
    {
      id: "m19",
      title: "Batch-Cooked Spiced Chicken / Turkey Keema Box + Microwave Basmati & Peas",
      location: "home",
      locationLabel: "Home Batch Prep",
      time: 2,
      goal: "meal",
      slot: "dinner",
      protein: 46,
      kcal: 520,
      ingredients: ["chicken"],
      why: "Built for 1–2x/week batch cookers: 2 minutes in the microwave after a 10-hour reporting day.",
      steps: "Reheat 1 pre-portioned batch tub + 1/2 microwave rice pouch + handful of spinach."
    },
    {
      id: "m20",
      title: "Porridge Boosted with 150g 0% Greek Yogurt / Skyr & Flaked Almonds",
      location: "home",
      locationLabel: "Home Kitchen (Older Adult Boost)",
      time: 10,
      goal: "meal",
      slot: "breakfast",
      protein: 25,
      kcal: 360,
      ingredients: ["oats", "yogurt"],
      why: "Keeps comforting morning porridge while fixing the low-protein gap (~5g → 25g) without protein powders.",
      steps: "Cook 40g oats in milk/water, let cool 1 min, stir in 150g Skyr/Greek yogurt + berries & almonds."
    },
    {
      id: "m21",
      title: "Traditional Dal / Veg Curry + 100g Grilled Paneer & Thick Greek Raita",
      location: "home",
      locationLabel: "Home Kitchen (Older Adult Boost)",
      time: 10,
      goal: "meal",
      slot: "lunch",
      protein: 29,
      kcal: 470,
      ingredients: ["cheese", "yogurt"],
      why: "Upgrades carb-heavy home dal/rice/chapati lunches to ~30g muscle-preserving protein with familiar flavours.",
      steps: "Serve normal dal/veg with 1 small chapati or 1/2 rice portion, add 100g pan-seared paneer + Greek yogurt raita."
    },
    {
      id: "m22",
      title: "Afternoon Tea Upgrade: Chai/Tea + Roasted Chickpeas & 20g Walnuts",
      location: "home",
      locationLabel: "Home Kitchen (Tea-Time Swap)",
      time: 2,
      goal: "snack",
      slot: "snack",
      protein: 10,
      kcal: 170,
      ingredients: [],
      why: "Replaces 3–4 sweet tea biscuits (empty sugar/fat) with warm crunch, fibre, and healthy fats.",
      steps: "Enjoy normal tea/chai with less sugar alongside 30g roasted chana/chickpeas & 4–5 walnut halves."
    },
    {
      id: "m23",
      title: "Hospital M&S Night-Shift Chiller Combo: Protein Yogurt + Boiled Egg & Spinach Pot",
      location: "canteen",
      locationLabel: "Hospital M&S Simply Food",
      time: 2,
      goal: "snack",
      slot: "snack",
      protein: 29,
      kcal: 280,
      ingredients: ["eggs", "yogurt"],
      why: "Available at hospital M&S chillers even when the hot canteen is shut on nights.",
      steps: "Pair an M&S High-Protein Yogurt/Kefir pot with a 2-egg spinach pot."
    }
  ],

  cravingTriggers: [
    {
      id: "hunger",
      title: "Genuine Physical Hunger",
      subtitle: "Stomach growling / light lunch",
      advice: "Do not try to white-knuckle real hunger—that triggers a rebound binge later. Eat a 15–20g protein bridge right now and reassess in 20 minutes.",
      recommendedMealIds: ["m15", "m16", "m17"]
    },
    {
      id: "stress",
      title: "Post-Reporting / Clinic Stress",
      subtitle: "Brain feels fried, wanting relief",
      advice: "Your brain wants a dopamine/decompression switch, not necessarily calories. Step away from screens for 5 minutes, make a hot drink, and if you still want something, pick a controlled crunchy/sweet swap.",
      recommendedMealIds: ["m16", "m18"]
    },
    {
      id: "tired",
      title: "Tiredness / Late Finish",
      subtitle: "Short sleep or long day",
      advice: "Sleep deprivation spikes ghrelin and sugar cravings. Treat tonight as a Minimum Viable Day: grab a zero-effort protein option and bring bedtime forward by 30 minutes.",
      recommendedMealIds: ["m16", "m12", "m1"]
    },
    {
      id: "habit",
      title: "Habit / Boredom",
      subtitle: "8:30 pm autopilot snacking",
      advice: "Give yourself a 10-minute 'kitchen closed' buffer with peppermint tea or sparkling water. If you genuinely still want food after 10 minutes, enjoy a portioned swap without guilt.",
      recommendedMealIds: ["m18", "m17"]
    }
  ],

  initialWeights: [
    { date: "Nov 30", kg: 89.4 },
    { date: "Dec 01", kg: 89.1 },
    { date: "Dec 02", kg: 89.6 },
    { date: "Dec 03", kg: 89.0 },
    { date: "Dec 04", kg: 88.8 },
    { date: "Dec 05", kg: 89.2 },
    { date: "Dec 06", kg: 88.7 },
    { date: "Dec 07", kg: 88.5 },
    { date: "Dec 08", kg: 88.3 },
    { date: "Dec 09", kg: 88.8 },
    { date: "Dec 10", kg: 88.2 },
    { date: "Dec 11", kg: 88.0 },
    { date: "Dec 12", kg: 87.8 },
    { date: "Dec 13", kg: 87.9 }
  ],

  initialWeekDays: [
    { day: "Mon", status: "on_track" },
    { day: "Tue", status: "on_track" },
    { day: "Wed", status: "grace" },
    { day: "Thu", status: "on_track" },
    { day: "Fri", status: "on_track" },
    { day: "Sat", status: "pending" },
    { day: "Sun", status: "pending" }
  ],

  initialPod: [
    { id: "p1", name: "Dr S. Patel", role: "Consultant Radiologist", mode: "standard", cheers: 2, cheered: false },
    { id: "p2", name: "Dr H. Evans", role: "Acute Med Registrar", mode: "mvd", cheers: 4, cheered: true },
    { id: "p3", name: "Dr K. Nair", role: "GP Partner", mode: "standard", cheers: 1, cheered: false },
    { id: "p_you", name: "You", role: "Consultant Radiologist", mode: "standard", cheers: 3, cheered: false }
  ]
};
