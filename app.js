(function () {
  const DATA = window.STEADYPLATE_DATA;
  const STORAGE_KEY = "steadyplate_mvp_state_v2";

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getPersonaById(id) {
    return DATA.personas.find((p) => p.id === id) || DATA.personas[0];
  }

  function createDefaultState(personaId = "consultant") {
    const persona = getPersonaById(personaId);
    return {
      personaId: persona.id,
      activeTab: "today",
      mvdMode: false,
      waterLitres: 1.0,
      extraProtein: 0,
      mvdChecks: {},
      anchors: clone(persona.anchors),
      filters: {
        location: persona.defaultLocationFilter || "all",
        time: "all",
        goal: "all",
        cuisine: "all",
        ingredients: [],
        resourceCategory: "all"
      },
      weights: clone(DATA.initialWeights),
      weekDays: clone(DATA.initialWeekDays),
      pod: clone(DATA.initialPod)
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return { ...createDefaultState(parsed.personaId), ...parsed };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();

  function getCurrentPersona() {
    return getPersonaById(state.personaId);
  }

  function selectPersona(personaId) {
    const persona = getPersonaById(personaId);
    state.personaId = persona.id;
    state.extraProtein = 0;
    state.mvdChecks = {};
    state.anchors = clone(persona.anchors);
    state.filters.location = persona.defaultLocationFilter || "all";
    saveState();
    renderAll();
    showToast(`Switched to ${persona.pillLabel}`);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted modes
    }
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  // Tab switching
  function switchTab(tabName) {
    state.activeTab = tabName;
    saveState();
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
  }

  // Render Persona Bar
  function renderPersonaBar() {
    const bar = document.getElementById("personaBar");
    if (!bar) return;
    bar.innerHTML = "";
    DATA.personas.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `persona-pill ${p.id === state.personaId ? "active" : ""}`;
      btn.textContent = p.pillLabel;
      btn.addEventListener("click", () => selectPersona(p.id));
      bar.appendChild(btn);
    });
  }

  // Render Header & Day Mode
  function renderHeader() {
    const persona = getCurrentPersona();
    renderPersonaBar();
    document.getElementById("headerDateText").textContent = persona.subtitle;

    const banner = document.getElementById("modeBanner");
    const title = document.getElementById("modeTitle");
    const desc = document.getElementById("modeDesc");
    const btn = document.getElementById("modeToggleBtn");
    const mvdCard = document.getElementById("mvdCard");

    if (state.mvdMode) {
      banner.classList.add("mvd");
      title.textContent = persona.mvdTitle;
      desc.textContent = persona.mvdDesc;
      btn.textContent = "Back to Standard";
      mvdCard.classList.remove("hidden");
    } else {
      banner.classList.remove("mvd");
      title.textContent = persona.standardTitle;
      desc.textContent = persona.standardDesc;
      btn.textContent = "Switch to MVD";
      mvdCard.classList.add("hidden");
    }

    // Sync user's pod status
    const me = state.pod.find((p) => p.id === "p_you");
    if (me) me.mode = state.mvdMode ? "mvd" : "standard";
  }

  // Render Today Screen
  function renderToday() {
    const persona = getCurrentPersona();
    const target = state.mvdMode ? persona.mvdProteinTarget : persona.proteinTarget;
    const anchorProtein = state.anchors.reduce((sum, a) => (a.logged ? sum + a.protein : sum), 0);
    const totalProtein = anchorProtein + (state.extraProtein || 0);
    const pct = Math.min(100, Math.round((totalProtein / target) * 100));

    document.getElementById("proteinEyebrow").textContent = state.mvdMode
      ? "Minimum Viable Protein Floor"
      : "Daily Protein Target";
    document.getElementById("proteinConsumed").textContent = totalProtein;
    document.getElementById("proteinTarget").textContent = target;
    document.getElementById("proteinBarFill").style.width = `${pct}%`;
    document.getElementById("waterLitres").textContent = state.waterLitres.toFixed(1);

    const remaining = Math.max(0, target - totalProtein);
    document.getElementById("proteinHint").textContent =
      remaining === 0
        ? persona.proteinHintHit
        : `${remaining}g left — ${persona.proteinHintIdle}`;

    // MVD Checklist
    const floors = persona.mvdFloors || DATA.mvdFloors;
    const mvdContainer = document.getElementById("mvdChecklist");
    mvdContainer.innerHTML = "";
    let mvdDoneCount = 0;
    floors.forEach((item) => {
      const done = Boolean(state.mvdChecks[item.id]);
      if (done) mvdDoneCount += 1;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `check-item ${done ? "done" : ""}`;
      btn.innerHTML = `<span class="check-box">${done ? "✓" : ""}</span><span>${item.label}</span>`;
      btn.addEventListener("click", () => {
        state.mvdChecks[item.id] = !done;
        saveState();
        renderToday();
        if (!done) showToast("Floor ticked — momentum protected.");
      });
      mvdContainer.appendChild(btn);
    });
    document.getElementById("mvdScoreText").textContent = `${mvdDoneCount}/${floors.length}`;

    // Anchor Meals
    const anchorList = document.getElementById("anchorList");
    anchorList.innerHTML = "";
    state.anchors.forEach((anchor, idx) => {
      const card = document.createElement("div");
      card.className = `anchor-card ${anchor.logged ? "logged" : ""}`;
      card.innerHTML = `
        <div class="anchor-top">
          <div>
            <div class="slot-tag">${anchor.slotLabel}</div>
            <div class="anchor-title">${anchor.title}</div>
          </div>
          <div class="anchor-macros">${anchor.protein}g P · ~${anchor.kcal} kcal</div>
        </div>
        <div class="anchor-actions">
          <button class="btn-primary ${anchor.logged ? "done-state" : ""}" data-action="toggle" data-idx="${idx}" type="button">
            ${anchor.logged ? "✓ Logged" : "Log Anchor"}
          </button>
          <button class="btn-secondary" data-action="swap" data-slot="${anchor.slot}" type="button">
            Swap Idea
          </button>
        </div>
      `;
      anchorList.appendChild(card);
    });

    anchorList.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.action === "toggle") {
          const idx = Number(btn.dataset.idx);
          state.anchors[idx].logged = !state.anchors[idx].logged;
          saveState();
          renderToday();
          showToast(state.anchors[idx].logged ? "Anchor meal logged!" : "Meal unmarked.");
        } else if (btn.dataset.action === "swap") {
          const slot = btn.dataset.slot;
          state.filters.goal = slot === "snack" ? "snack" : "meal";
          saveState();
          renderIdeas();
          switchTab("ideas");
        }
      });
    });
  }

  // Render Instant Meal Idea Engine
  function getFilteredMeals() {
    return DATA.meals.filter((meal) => {
      if (state.filters.location !== "all" && meal.location !== state.filters.location) return false;
      if (state.filters.time !== "all" && meal.time > Number(state.filters.time)) return false;
      if (state.filters.goal !== "all" && meal.goal !== state.filters.goal) return false;
      if (state.filters.cuisine && state.filters.cuisine !== "all") {
        const mealCuisine = meal.cuisine || "british";
        if (mealCuisine !== state.filters.cuisine) return false;
      }
      if (state.filters.ingredients.length > 0) {
        const hasAny = state.filters.ingredients.some((ing) => meal.ingredients.includes(ing));
        if (!hasAny) return false;
      }
      return true;
    });
  }

  function renderFilterChips() {
    document.querySelectorAll("#locationChips .chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.value === state.filters.location);
    });
    document.querySelectorAll("#timeChips .chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.value === state.filters.time);
    });
    document.querySelectorAll("#goalChips .chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.value === state.filters.goal);
    });
    document.querySelectorAll("#cuisineChips .chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.value === (state.filters.cuisine || "all"));
    });
    document.querySelectorAll("#ingredientChips .chip").forEach((chip) => {
      chip.classList.toggle("active", state.filters.ingredients.includes(chip.dataset.value));
    });
  }

  function logMealToToday(meal) {
    const slotIdx = state.anchors.findIndex((a) => a.slot === meal.slot);
    if (slotIdx >= 0) {
      state.anchors[slotIdx].title = meal.title;
      state.anchors[slotIdx].protein = meal.protein;
      state.anchors[slotIdx].kcal = meal.kcal;
      state.anchors[slotIdx].logged = true;
    } else {
      state.extraProtein = (state.extraProtein || 0) + meal.protein;
    }
    saveState();
    renderToday();
    switchTab("today");
    showToast(`Logged "${meal.title.slice(0, 32)}…" (+${meal.protein}g protein)`);
  }

  function renderIdeas() {
    renderFilterChips();
    const matches = getFilteredMeals();
    document.getElementById("matchCountBadge").textContent = `${matches.length} ${matches.length === 1 ? "match" : "matches"}`;

    const container = document.getElementById("mealResults");
    container.innerHTML = "";

    if (matches.length === 0) {
      container.innerHTML = `
        <div class="card">
          <h3>No exact match with all filters</h3>
          <p class="muted-copy">Try clearing an ingredient chip or switching Location to "Anywhere".</p>
        </div>
      `;
      return;
    }

    matches.forEach((meal) => {
      const card = document.createElement("div");
      card.className = "meal-card";
      const hasFullMacros =
        typeof meal.carbs === "number" &&
        typeof meal.fat === "number" &&
        typeof meal.fibre === "number";
      const macroStripHtml = `
        <div class="macro-strip">
          <span class="macro-chip">~${meal.kcal} kcal</span>
          <span class="macro-chip">${meal.protein}g Protein</span>
          ${hasFullMacros ? `<span class="macro-chip neutral">${meal.carbs}g Carbs</span>` : ""}
          ${hasFullMacros ? `<span class="macro-chip neutral">${meal.fat}g Fat</span>` : ""}
          ${hasFullMacros ? `<span class="macro-chip neutral">${meal.fibre}g Fibre</span>` : ""}
        </div>
      `;
      const detailsHtml =
        meal.ingredientList || meal.easySwap
          ? `
          <details class="recipe-details">
            <summary>UK Ingredients, Method &amp; Easy Swap</summary>
            <div class="recipe-details-body">
              ${
                meal.ingredientList
                  ? `<div><strong>UK Ingredients:</strong><ul>${meal.ingredientList
                      .map((item) => `<li>${item}</li>`)
                      .join("")}</ul></div>`
                  : ""
              }
              <div><strong>Method:</strong> ${meal.steps}</div>
              ${
                meal.easySwap
                  ? `<p class="easy-swap-note"><strong>Easy Swap:</strong> ${meal.easySwap}</p>`
                  : ""
              }
            </div>
          </details>
        `
          : `<p class="meal-steps"><strong>How:</strong> ${meal.steps}</p>`;

      card.innerHTML = `
        <div class="meal-meta-row">
          <span class="context-pill">${meal.locationLabel}</span>
          <span class="time-tag">⏱ ~${meal.time} min${meal.time > 1 ? "s" : ""}</span>
        </div>
        <h3 class="meal-title">${meal.title}</h3>
        ${macroStripHtml}
        <p class="meal-why">${meal.why}</p>
        ${detailsHtml}
        <div class="meal-footer">
          <span class="time-tag">${(meal.cuisine || "british") === "indian" ? "🇮🇳 Indian" : "🇬🇧 UK / British"}</span>
          <button class="btn-primary" type="button">Log to Today</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => logMealToToday(meal));
      container.appendChild(card);
    });
  }

  // Render Weight Chart (SVG)
  function computeRollingAverage(weights, windowSize = 7) {
    return weights.map((_, i) => {
      const start = Math.max(0, i - windowSize + 1);
      const slice = weights.slice(start, i + 1);
      const avg = slice.reduce((acc, w) => acc + w.kg, 0) / slice.length;
      return Number(avg.toFixed(2));
    });
  }

  function renderWeightChart() {
    const weights = state.weights;
    const rolling = computeRollingAverage(weights, 7);
    const latest = weights[weights.length - 1];
    const latestAvg = rolling[rolling.length - 1];
    const firstAvg = rolling[0];
    const delta = latestAvg - firstAvg;

    document.getElementById("latestWeightVal").textContent = `${latest.kg.toFixed(1)} kg`;
    document.getElementById("rollingAvgVal").textContent = `${latestAvg.toFixed(1)} kg`;
    const deltaEl = document.getElementById("trendDeltaVal");
    deltaEl.textContent = `${delta <= 0 ? "" : "+"}${delta.toFixed(1)} kg`;
    deltaEl.className = delta <= 0 ? "positive" : "";

    const w = 350;
    const h = 140;
    const padX = 28;
    const padY = 18;

    const allVals = weights.map((d) => d.kg).concat(rolling);
    const minV = Math.min(...allVals) - 0.5;
    const maxV = Math.max(...allVals) + 0.5;
    const range = maxV - minV || 1;

    const xFor = (i) => padX + (i / Math.max(1, weights.length - 1)) * (w - padX * 2);
    const yFor = (val) => h - padY - ((val - minV) / range) * (h - padY * 2);

    const trendPath = rolling
      .map((val, i) => `${i === 0 ? "M" : "L"} ${xFor(i).toFixed(1)} ${yFor(val).toFixed(1)}`)
      .join(" ");

    const dots = weights
      .map((d, i) => `<circle cx="${xFor(i).toFixed(1)}" cy="${yFor(d.kg).toFixed(1)}" r="3.2" fill="#9fb5a8" />`)
      .join("");

    const firstLabel = weights[0].date;
    const lastLabel = latest.date;

    document.getElementById("weightChartWrap").innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="140" role="img" aria-label="Weight trend chart">
        <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="#edf2ef" stroke-width="1" />
        <line x1="${padX}" y1="${h / 2}" x2="${w - padX}" y2="${h / 2}" stroke="#edf2ef" stroke-width="1" />
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="#edf2ef" stroke-width="1" />
        ${dots}
        <path d="${trendPath}" fill="none" stroke="#1f6e52" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="${xFor(rolling.length - 1).toFixed(1)}" cy="${yFor(latestAvg).toFixed(1)}" r="4.5" fill="#1f6e52" />
        <text x="${padX}" y="${h - 4}" font-size="10" fill="#5b6b61">${firstLabel}</text>
        <text x="${w - padX}" y="${h - 4}" font-size="10" fill="#5b6b61" text-anchor="end">${lastLabel}</text>
        <text x="2" y="${padY + 3}" font-size="9" fill="#5b6b61">${maxV.toFixed(1)}</text>
        <text x="2" y="${h - padY}" font-size="9" fill="#5b6b61">${minV.toFixed(1)}</text>
      </svg>
    `;
  }

  // Render Momentum Screen
  function renderMomentum() {
    renderWeightChart();

    const graceUsed = state.weekDays.filter((d) => d.status === "grace").length;
    const graceLeft = Math.max(0, 1 - graceUsed);
    document.getElementById("graceBadge").textContent = `${graceLeft} Grace Day left`;

    const grid = document.getElementById("weekGrid");
    grid.innerHTML = "";
    state.weekDays.forEach((d, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `day-pill ${d.status}`;
      const icon = d.status === "on_track" ? "✓" : d.status === "grace" ? "🌿" : "·";
      btn.innerHTML = `<span>${d.day}</span><span class="day-dot">${icon}</span>`;
      btn.addEventListener("click", () => {
        const order = ["pending", "on_track", "grace"];
        const next = order[(order.indexOf(d.status) + 1) % order.length];
        if (next === "grace" && graceUsed >= 1 && d.status !== "grace") {
          showToast("Weekly grace day already used — tap again to mark On-Track.");
          state.weekDays[idx].status = "pending";
        } else {
          state.weekDays[idx].status = next;
        }
        saveState();
        renderMomentum();
      });
      grid.appendChild(btn);
    });

    const onTrackCount = state.weekDays.filter((d) => d.status === "on_track").length;
    document.getElementById("consistencyCopy").textContent =
      `${onTrackCount}/7 days on track (+${graceUsed} grace day). Tap any day to cycle Pending → On-Track → Grace.`;

    // Pod
    const podList = document.getElementById("podList");
    podList.innerHTML = "";
    state.pod.forEach((member, idx) => {
      const row = document.createElement("div");
      row.className = "pod-row";
      row.innerHTML = `
        <div>
          <div class="pod-name">${member.name}</div>
          <div class="pod-role">${member.role}</div>
        </div>
        <div class="pod-right">
          <span class="pod-status ${member.mode}">${member.mode === "mvd" ? "MVD Floor" : "Standard"}</span>
          <button class="pod-cheer-btn ${member.cheered ? "cheered" : ""}" type="button">
            👏 ${member.cheers}
          </button>
        </div>
      `;
      row.querySelector("button").addEventListener("click", () => {
        if (member.id === "p_you") {
          showToast("Pod colleagues can cheer your check-ins here.");
          return;
        }
        member.cheered = !member.cheered;
        member.cheers += member.cheered ? 1 : -1;
        saveState();
        renderMomentum();
      });
      podList.appendChild(row);
    });
  }

  // Render Resources Tab
  function renderResources() {
    const activeCat = state.filters.resourceCategory || "all";
    document.querySelectorAll("#resourceCategoryChips .chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.value === activeCat);
    });

    const items = (DATA.resources || []).filter((r) => activeCat === "all" || r.category === activeCat);
    const badge = document.getElementById("resourceCountBadge");
    if (badge) {
      badge.textContent = `${items.length} ${items.length === 1 ? "resource" : "resources"}`;
    }

    const list = document.getElementById("resourceList");
    if (!list) return;
    list.innerHTML = "";

    items.forEach((res) => {
      const card = document.createElement("div");
      card.className = "resource-card";
      const linkHtml = res.url
        ? `<a class="resource-link" href="${res.url}" target="_blank" rel="noopener noreferrer">Visit website ↗</a>`
        : `<span class="time-tag">GP / Pharmacy referral</span>`;
      const tagsHtml = (res.tags || [])
        .map((t) => `<span class="macro-chip neutral">${t}</span>`)
        .join("");

      card.innerHTML = `
        <div class="meal-meta-row">
          <span class="context-pill">${res.categoryLabel}</span>
          ${linkHtml}
        </div>
        <h3 class="meal-title">${res.title}</h3>
        <p class="meal-why">${res.approvedText}</p>
        <div class="resource-meta-block">
          <div><strong>Who it's for:</strong> ${res.whoItsFor}</div>
          <div><strong>Limits:</strong> ${res.limits}</div>
          <div><strong>Source:</strong> ${res.source}</div>
        </div>
        <div class="resource-tags">${tagsHtml}</div>
      `;
      list.appendChild(card);
    });
  }

  // Craving Pause Modal
  function openCravingModal() {
    const modal = document.getElementById("cravingModal");
    const body = document.getElementById("cravingModalBody");

    function renderStep1() {
      body.innerHTML = `
        <p class="muted-copy">Before grabbing snacks, take 30 seconds to name what is actually driving this urge:</p>
        <div class="trigger-grid">
          ${DATA.cravingTriggers
            .map(
              (t) => `
            <button class="trigger-btn" data-id="${t.id}" type="button">
              ${t.title}
              <span>${t.subtitle}</span>
            </button>`
            )
            .join("")}
        </div>
      `;
      body.querySelectorAll(".trigger-btn").forEach((btn) => {
        btn.addEventListener("click", () => renderStep2(btn.dataset.id));
      });
    }

    function renderStep2(triggerId) {
      const trigger = DATA.cravingTriggers.find((t) => t.id === triggerId);
      const swaps = DATA.meals.filter((m) => trigger.recommendedMealIds.includes(m.id));
      body.innerHTML = `
        <div class="pause-advice-box">
          <h3>${trigger.title}</h3>
          <p class="muted-copy">${trigger.advice}</p>
        </div>
        <label class="filter-label">Guilt-free UK swaps if you still want something:</label>
        <div class="meal-results">
          ${swaps
            .map(
              (s) => `
            <div class="meal-card">
              <div class="meal-meta-row">
                <span class="context-pill">${s.locationLabel}</span>
                <span class="macro-pill">${s.protein}g P · ~${s.kcal} kcal</span>
              </div>
              <h3 class="meal-title">${s.title}</h3>
              <button class="btn-primary" data-meal-id="${s.id}" type="button">Pick &amp; Log This</button>
            </div>`
            )
            .join("")}
        </div>
        <button class="btn-secondary full-width" id="cravingBackBtn" style="margin-top:10px" type="button">
          ← Choose different trigger
        </button>
      `;
      body.querySelectorAll("[data-meal-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const meal = DATA.meals.find((m) => m.id === btn.dataset.mealId);
          modal.classList.add("hidden");
          if (meal) logMealToToday(meal);
        });
      });
      document.getElementById("cravingBackBtn").addEventListener("click", renderStep1);
    }

    renderStep1();
    modal.classList.remove("hidden");
  }

  // Bind UI Events
  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("modeToggleBtn").addEventListener("click", () => {
      state.mvdMode = !state.mvdMode;
      saveState();
      renderHeader();
      renderToday();
      renderMomentum();
      showToast(state.mvdMode ? "Minimum Viable Day active — protect your floors." : "Switched to Standard Day.");
    });

    document.getElementById("waterPlusBtn").addEventListener("click", () => {
      state.waterLitres = Math.min(4.5, Number((state.waterLitres + 0.25).toFixed(2)));
      saveState();
      renderToday();
    });

    document.getElementById("waterMinusBtn").addEventListener("click", () => {
      state.waterLitres = Math.max(0, Number((state.waterLitres - 0.25).toFixed(2)));
      saveState();
      renderToday();
    });

    document.getElementById("goToIdeasFromToday").addEventListener("click", () => switchTab("ideas"));

    // Filter chip listeners
    document.querySelectorAll("#locationChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.filters.location = chip.dataset.value;
        saveState();
        renderIdeas();
      });
    });

    document.querySelectorAll("#timeChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.filters.time = chip.dataset.value;
        saveState();
        renderIdeas();
      });
    });

    document.querySelectorAll("#goalChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.filters.goal = chip.dataset.value;
        saveState();
        renderIdeas();
      });
    });

    document.querySelectorAll("#cuisineChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.filters.cuisine = chip.dataset.value;
        saveState();
        renderIdeas();
      });
    });

    document.querySelectorAll("#resourceCategoryChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.filters.resourceCategory = chip.dataset.value;
        saveState();
        renderResources();
      });
    });

    document.querySelectorAll("#ingredientChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = chip.dataset.value;
        if (state.filters.ingredients.includes(val)) {
          state.filters.ingredients = state.filters.ingredients.filter((i) => i !== val);
        } else {
          state.filters.ingredients.push(val);
        }
        saveState();
        renderIdeas();
      });
    });

    document.getElementById("clearFiltersBtn").addEventListener("click", () => {
      state.filters = { location: "all", time: "all", goal: "all", cuisine: "all", ingredients: [] };
      saveState();
      renderIdeas();
    });

    // Modals
    document.getElementById("openCravingBtn").addEventListener("click", openCravingModal);
    document.getElementById("cravingPauseHeaderBtn").addEventListener("click", openCravingModal);
    document.getElementById("closeCravingModal").addEventListener("click", () => {
      document.getElementById("cravingModal").classList.add("hidden");
    });

    const weightModal = document.getElementById("weightModal");
    const weightInput = document.getElementById("weightInput");
    document.getElementById("logWeightBtn").addEventListener("click", () => {
      const latest = state.weights[state.weights.length - 1];
      weightInput.value = latest.kg.toFixed(1);
      weightModal.classList.remove("hidden");
    });
    document.getElementById("closeWeightModal").addEventListener("click", () => {
      weightModal.classList.add("hidden");
    });
    document.getElementById("weightForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = parseFloat(weightInput.value);
      if (Number.isNaN(val)) return;
      const todayStr = new Date().toLocaleDateString("en-GB", { month: "short", day: "2-digit" });
      state.weights.push({ date: todayStr, kg: Number(val.toFixed(1)) });
      if (state.weights.length > 21) state.weights.shift();
      saveState();
      weightModal.classList.add("hidden");
      renderMomentum();
      showToast(`Saved ${val.toFixed(1)} kg to rolling trend.`);
    });

    document.getElementById("resetDemoBtn").addEventListener("click", () => {
      state = createDefaultState();
      saveState();
      renderAll();
      showToast("Demo data reset.");
    });
  }

  function renderAll() {
    switchTab(state.activeTab);
    renderHeader();
    renderToday();
    renderIdeas();
    renderMomentum();
    renderResources();
  }

  bindEvents();
  renderAll();
})();
