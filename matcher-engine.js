/* =====================================================================
   CHUNK 4: CROSS-PROVINCE MATCHER ENGINE & CLARIFICATION-FIRST GATE
   Evaluates user scenarios across all Canadian provinces & territories
   for BOTH tenants and small landlords. Resolves both 2-letter and
   full-name global rule arrays, gates Ontario-specific clarifying
   questions strictly to ON, and supports EN/FR queries.
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};

  let currentFilter = "ALL";
  let currentSearch = "";
  let bypassClarificationOnce = false;

  const PROVINCE_CONFIG = {
    ON: {
      code: "ON",
      name: "Ontario",
      act: "Residential Tenancies Act, 2006",
      board: "Landlord and Tenant Board (LTB)",
      url: "https://tribunalsontario.ca/ltb/",
      globals: ["ONTARIO_RENTING_LAWS", "ON_RENTING_LAWS", "ONTARIO_RTA_LAWS"]
    },
    AB: {
      code: "AB",
      name: "Alberta",
      act: "Residential Tenancies Act (Alberta)",
      board: "Residential Tenancy Dispute Resolution Service (RTDRS)",
      url: "https://www.alberta.ca/residential-tenancies",
      globals: ["AB_RENTING_LAWS", "ALBERTA_RENTING_LAWS"]
    },
    BC: {
      code: "BC",
      name: "British Columbia",
      act: "Residential Tenancy Act (BC)",
      board: "Residential Tenancy Branch (RTB)",
      url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies",
      globals: ["BC_RENTING_LAWS", "BRITISH_COLUMBIA_RENTING_LAWS"]
    },
    MB: {
      code: "MB",
      name: "Manitoba",
      act: "The Residential Tenancies Act (Manitoba)",
      board: "Residential Tenancies Branch (RTB Manitoba)",
      url: "https://www.gov.mb.ca/cca/rtb/",
      globals: ["MB_RENTING_LAWS", "MANITOBA_RENTING_LAWS"]
    },
    NB: {
      code: "NB",
      name: "New Brunswick",
      act: "Residential Tenancies Act (New Brunswick)",
      board: "Residential Tenancies Tribunal (SNB)",
      url: "https://www2.snb.ca/content/snb/en/sites/rent.html",
      globals: ["NB_RENTING_LAWS", "NEW_BRUNSWICK_RENTING_LAWS"]
    },
    NL: {
      code: "NL",
      name: "Newfoundland and Labrador",
      act: "Residential Tenancies Act, 2018 (NL)",
      board: "Residential Tenancies Office (Digital Government and Service NL)",
      url: "https://www.gov.nl.ca/dgsnl/landlord/",
      globals: ["NL_RENTING_LAWS", "NEWFOUNDLAND_RENTING_LAWS"]
    },
    NS: {
      code: "NS",
      name: "Nova Scotia",
      act: "Residential Tenancies Act (Nova Scotia)",
      board: "Residential Tenancies Program (Service Nova Scotia)",
      url: "https://beta.novascotia.ca/programs-and-services/residential-tenancies-program",
      globals: ["NS_RENTING_LAWS", "NOVA_SCOTIA_RENTING_LAWS"]
    },
    PE: {
      code: "PE",
      name: "Prince Edward Island",
      act: "Residential Tenancy Act (PEI)",
      board: "Island Regulatory and Appeals Commission (IRAC) / Residential Rental Property",
      url: "https://www.princeedwardisland.ca/en/topic/renting-and-leasing",
      globals: ["PE_RENTING_LAWS", "PEI_RENTING_LAWS"]
    },
    QC: {
      code: "QC",
      name: "Quebec",
      act: "Civil Code of Québec (CCQ — Lease of a Dwelling)",
      board: "Tribunal administratif du logement (TAL)",
      url: "https://www.tal.gouv.qc.ca/en",
      globals: ["QC_RENTING_LAWS", "QUEBEC_RENTING_LAWS"]
    },
    SK: {
      code: "SK",
      name: "Saskatchewan",
      act: "The Residential Tenancies Act, 2006 (Saskatchewan)",
      board: "Office of Residential Tenancies (ORT)",
      url: "https://www.saskatchewan.ca/residents/housing-and-renting/renting-and-leasing",
      globals: ["SK_RENTING_LAWS", "SASKATCHEWAN_RENTING_LAWS"]
    },
    NT: {
      code: "NT",
      name: "Northwest Territories",
      act: "Residential Tenancies Act (Northwest Territories)",
      board: "Rental Office (NWT)",
      url: "https://www.justice.gov.nt.ca/en/divisions/rental-office/",
      globals: ["NT_RENTING_LAWS", "NWT_RENTING_LAWS"]
    },
    NU: {
      code: "NU",
      name: "Nunavut",
      act: "Residential Tenancies Act (Nunavut)",
      board: "Rental Office (Nunavut)",
      url: "https://www.gov.nu.ca/",
      globals: ["NU_RENTING_LAWS", "NUNAVUT_RENTING_LAWS"]
    },
    YT: {
      code: "YT",
      name: "Yukon",
      act: "Residential Landlord and Tenant Act (Yukon)",
      board: "Residential Tenancies Office (Yukon)",
      url: "https://yukon.ca/en/housing-and-property/rentals-and-tenancy",
      globals: ["YT_RENTING_LAWS", "YUKON_RENTING_LAWS"]
    }
  };

  const FR_TO_EN_TERMS = [
    ["depot de garantie", "security deposit"],
    ["depot pour dommages", "damage deposit"],
    ["depot pour animal", "pet damage deposit pet deposit"],
    ["depot", "deposit"],
    ["interdisant les animaux", "no pets clause"],
    ["animaux", "pets pet"],
    ["animal", "pet"],
    ["chien", "dog pet"],
    ["chat", "cat pet"],
    ["hausse de loyer", "rent increase"],
    ["augmentation de loyer", "rent increase"],
    ["loyer", "rent"],
    ["renouvellement", "renewal renew"],
    ["fin du bail", "end of fixed term lease"],
    ["bail", "lease"],
    ["expulsion", "eviction"],
    ["eviction", "eviction"],
    ["reparations", "repairs maintenance"],
    ["reparation", "repair maintenance"],
    ["preavis", "notice"],
    ["avis", "notice"],
    ["proprietaire", "landlord"],
    ["locateur", "landlord"],
    ["locataire", "tenant"],
    ["serrure", "lockout locks"],
    ["sous location", "sublet assignment"],
    ["cession", "assignment sublet"]
  ];

  function stripAccents(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function normalizeText(str) {
    return stripAccents(str)
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function expandBilingualTerms(normalizedStr) {
    let expanded = normalizedStr;
    for (let i = 0; i < FR_TO_EN_TERMS.length; i += 1) {
      const fr = FR_TO_EN_TERMS[i][0];
      const en = FR_TO_EN_TERMS[i][1];
      if (expanded.includes(fr)) {
        expanded += " " + en;
      }
    }
    return expanded;
  }

  function getSelectedProvinceCode() {
    const sel = document.getElementById("province-select");
    const code = sel && sel.value ? String(sel.value).toUpperCase().trim() : "ON";
    return PROVINCE_CONFIG[code] ? code : "ON";
  }

  function getProvinceMeta(code) {
    return PROVINCE_CONFIG[code || getSelectedProvinceCode()] || PROVINCE_CONFIG.ON;
  }

  function getRulesForProvince(code) {
    const meta = getProvinceMeta(code);
    for (let i = 0; i < meta.globals.length; i += 1) {
      const arr = window[meta.globals[i]];
      if (Array.isArray(arr) && arr.length > 0) {
        return arr;
      }
    }
    return [];
  }

  function getRules() {
    return getRulesForProvince(getSelectedProvinceCode());
  }

  function detectRole(text) {
    const t = expandBilingualTerms(normalizeText(text));
    const landlordSignals = [
      "i am a landlord",
      "im a landlord",
      "as a landlord",
      "my tenant",
      "tenant stopped paying",
      "unpaid rent",
      "form n4",
      "form n12",
      "form a2",
      "squatter",
      "unauthorized occupant",
      "my rental property",
      "my rental unit",
      "mon locataire"
    ];
    const tenantSignals = [
      "my landlord",
      "landlord told me",
      "landlord says",
      "my lease",
      "i rent",
      "im renting",
      "i am renting",
      "as a tenant",
      "my roommate",
      "mon proprietaire",
      "mon locateur",
      "mon bail"
    ];

    const hasLandlord = landlordSignals.some((s) => t.includes(s));
    const hasTenant = tenantSignals.some((s) => t.includes(s));

    if (hasLandlord && !hasTenant) return "LANDLORD";
    if (hasTenant && !hasLandlord) return "TENANT";
    return "UNKNOWN";
  }

  function detectMissingContext(rawText, matchedRules) {
    const t = expandBilingualTerms(normalizeText(rawText));
    const role = detectRole(rawText);
    const provinceCode = getSelectedProvinceCode();
    const missing = [];
    const quickChips = [];

    if (!t || t.length < 4) {
      missing.push("Please describe what happened or what lease clause is in question.");
      return { needsClarification: true, missing, quickChips };
    }

    const asksRentIncrease =
      t.includes("rent increase") ||
      t.includes("raise rent") ||
      t.includes("rent hike") ||
      t.includes("guideline") ||
      t.includes("percent") ||
      t.includes("%");

    if (provinceCode === "ON") {
      const mentionsOccupancyDate =
        t.includes("2018") ||
        t.includes("november 15") ||
        t.includes("nov 15") ||
        t.includes("new build") ||
        t.includes("first occupied");

      if (asksRentIncrease && !mentionsOccupancyDate) {
        missing.push(
          "Was the Ontario unit first occupied for residential purposes on or before November 15, 2018 (rent-controlled), or after November 15, 2018?"
        );
        quickChips.push({
          label: "Occupied on/before Nov 15, 2018 (Rent-controlled)",
          append: " The unit was first occupied on or before November 15, 2018."
        });
        quickChips.push({
          label: "Occupied after Nov 15, 2018 (Newer build)",
          append: " The unit was first occupied after November 15, 2018."
        });
      }

      const mentionsPets =
        t.includes("pet") ||
        t.includes("dog") ||
        t.includes("cat") ||
        t.includes("animal");
      const mentionsCondo =
        t.includes("condo") ||
        t.includes("condominium") ||
        t.includes("by law") ||
        t.includes("bylaw");

      if (mentionsPets && !mentionsCondo) {
        missing.push(
          "Is this a standard apartment/house or a condominium with registered condo pet restrictions?"
        );
        quickChips.push({
          label: "Standard rental / house (no condo)",
          append: " It is a standard rental unit, not a condo."
        });
        quickChips.push({
          label: "Condominium building",
          append: " It is a condominium unit."
        });
      }

      const mentionsNoticeOrArrears =
        t.includes("n4") ||
        t.includes("n12") ||
        t.includes("late rent") ||
        t.includes("unpaid rent") ||
        t.includes("notice");
      const mentionsSept21 =
        t.includes("september 21") ||
        t.includes("sept 21") ||
        t.includes("after sept") ||
        t.includes("before sept");

      if (mentionsNoticeOrArrears && !mentionsSept21) {
        missing.push(
          "Was the notice served on or after September 21, 2026 (when updated Ontario LTB notice timelines took effect)?"
        );
        quickChips.push({
          label: "Served on/after Sept 21, 2026",
          append: " The notice/situation occurred on or after September 21, 2026."
        });
        quickChips.push({
          label: "Before Sept 21, 2026 / Unsure",
          append: " Notice date is before September 21, 2026 or not yet served."
        });
      }
    } else if (asksRentIncrease) {
      const mentionsLeaseType =
        t.includes("fixed term") ||
        t.includes("fixed-term") ||
        t.includes("month to month") ||
        t.includes("month-to-month") ||
        t.includes("periodic") ||
        t.includes("lease end");

      if (!mentionsLeaseType) {
        missing.push(
          "Are you currently in a fixed-term lease (e.g., 1-year lease) or a month-to-month / periodic tenancy?"
        );
        quickChips.push({
          label: "Month-to-month / periodic",
          append: " It is a month-to-month periodic tenancy."
        });
        quickChips.push({
          label: "Fixed-term lease",
          append: " It is a fixed-term lease."
        });
      }
    }

    const mentionsSharedSpace =
      t.includes("share") ||
      t.includes("shared") ||
      t.includes("roommate") ||
      t.includes("kitchen") ||
      t.includes("bathroom");
    const mentionsOwnerLiving =
      t.includes("landlord lives") ||
      t.includes("owner lives") ||
      t.includes("lives with");

    if (mentionsSharedSpace && !mentionsOwnerLiving) {
      missing.push(
        "Do you share a kitchen or bathroom with the property owner or their immediate family?"
      );
      quickChips.push({
        label: "No — owner does not share kitchen/bath",
        append: " The owner does not share a kitchen or bathroom with me."
      });
      quickChips.push({
        label: "Yes — shares kitchen/bath with owner",
        append: " I share a kitchen or bathroom with the owner."
      });
    }

    if (role === "UNKNOWN" && matchedRules.length <= 1) {
      missing.push(
        "Are you asking as a tenant (renter) or as a landlord (property owner)?"
      );
      quickChips.push({
        label: "I am a Tenant",
        append: " I am asking as a tenant."
      });
      quickChips.push({
        label: "I am a Landlord",
        append: " I am asking as a landlord."
      });
    }

    return {
      needsClarification: missing.length > 0,
      missing,
      quickChips
    };
  }

  function scoreRules(rawText) {
    const t = expandBilingualTerms(normalizeText(rawText));
    const words = new Set(t.split(" ").filter(Boolean));
    const role = detectRole(rawText);
    const rules = getRules();

    const scored = rules.map((rule) => {
      let score = 0;
      const kws = Array.isArray(rule.keywords) ? rule.keywords : [];
      kws.forEach((kw) => {
        const nkw = normalizeText(kw);
        if (!nkw) return;
        if (nkw.includes(" ")) {
          if (t.includes(nkw)) score += 4;
        } else if (words.has(nkw) || t.includes(nkw)) {
          score += 2;
        }
      });

      const titleText = normalizeText(`${rule.title} ${rule.summary}`);
      words.forEach((w) => {
        if (w.length >= 4 && titleText.includes(w)) {
          score += 1;
        }
      });

      if (role === "LANDLORD" && rule.audience === "LANDLORD") score += 2;
      if (role === "TENANT" && rule.audience === "TENANT") score += 2;

      return { rule, score };
    });

    return scored
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.rule);
  }

  function badgeLabelForStatus(status) {
    const isFr = document.documentElement.lang === "fr";
    if (status === "UNENFORCEABLE") return isFr ? "Nul / Inapplicable" : "Void / Unenforceable";
    if (status === "CONDITIONAL") return isFr ? "Conditionnel / Exceptions" : "Conditional / Exceptions Apply";
    if (status === "ENFORCEABLE") return isFr ? "Permis / Légal" : "Lawful / Enforceable";
    return status || (isFr ? "Règle provinciale" : "Provincial Rule");
  }

  function cssClassForStatus(status) {
    if (status === "UNENFORCEABLE") return "void";
    if (status === "CONDITIONAL") return "conditional";
    if (status === "ENFORCEABLE") return "enforceable";
    return "";
  }

  function hideClarificationPanel() {
    const panel = document.getElementById("clarification-panel");
    if (panel) panel.classList.remove("active");
  }

  function showClarificationPanel(clarification) {
    const panel = document.getElementById("clarification-panel");
    const listEl = document.getElementById("clarification-questions");
    const chipsEl = document.getElementById("clarification-chips");
    const textarea = document.getElementById("scenario-input");

    if (!panel || !listEl || !chipsEl) return;

    listEl.innerHTML = "";
    clarification.missing.forEach((q) => {
      const li = document.createElement("li");
      li.textContent = q;
      listEl.appendChild(li);
    });

    chipsEl.innerHTML = "";
    clarification.quickChips.forEach((chipData) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.textContent = chipData.label;
      btn.addEventListener("click", () => {
        if (textarea) {
          textarea.value = `${textarea.value.trim()}${chipData.append}`.trim();
          textarea.focus();
        }
      });
      chipsEl.appendChild(btn);
    });

    panel.classList.add("active");
  }

  function updateProvinceBanner() {
    const meta = getProvinceMeta();
    const bannerEl = document.getElementById("province-board-banner");
    const isFr = document.documentElement.lang === "fr";
    if (bannerEl) {
      const lawLabel = isFr ? "Loi applicable :" : "Governing Law:";
      const boardLabel = isFr ? "Tribunal / organisme officiel :" : "Official Tribunal / Board:";
      bannerEl.innerHTML = `
        <strong>${meta.name} (${meta.code})</strong> — ${lawLabel} <em>${meta.act}</em> |
        ${boardLabel} <a href="${meta.url}" target="_blank" rel="noopener noreferrer">${meta.board}</a>
      `;
    }
    if (window.DiagnosticWatchdog && typeof window.DiagnosticWatchdog.onProvinceChanged === "function") {
      window.DiagnosticWatchdog.onProvinceChanged(meta);
    }
  }

  function renderResults(matchedRules, rawText) {
    const panel = document.getElementById("results-panel");
    const listEl = document.getElementById("results-list");
    const meta = getProvinceMeta();
    const isFr = document.documentElement.lang === "fr";
    if (!panel || !listEl) return;

    listEl.innerHTML = "";

    if (!matchedRules.length) {
      const card = document.createElement("div");
      card.className = "result-card";
      card.innerHTML = isFr
        ? `<strong>Aucune règle correspondante trouvée pour ${meta.name} (${meta.code})</strong>
           <p style="margin:6px 0 0 0;">Essayez des mots-clés comme <em>dépôt</em>, <em>animaux</em>, <em>hausse de loyer</em>, <em>expulsion</em>, <em>réparations</em> ou <em>avis</em>, ou parcourez la liste complète ci-dessous.</p>`
        : `<strong>No Direct Rule Match Yet in ${meta.name} (${meta.code})</strong>
           <p style="margin:6px 0 0 0;">Try mentioning terms like <em>deposit</em>, <em>security deposit</em>, <em>rent increase</em>, <em>eviction</em>, <em>repairs</em>, or <em>notice</em>, or browse all loaded ${meta.name} entries below.</p>`;
      listEl.appendChild(card);
    } else {
      const intro = document.createElement("p");
      intro.className = "voice-status";
      intro.style.marginTop = "0";
      intro.textContent = isFr
        ? `Affichage de ${matchedRules.length} règle(s) applicable(s) — ${meta.name} (${meta.code}) pour : « ${rawText.trim()} »`
        : `Showing ${matchedRules.length} matching ${meta.name} (${meta.code}) item(s) for: "${rawText.trim()}"`;
      listEl.appendChild(intro);

      const stepLabel = isFr ? "Étape pratique suivante :" : "Practical Next Step:";

      matchedRules.forEach((rule) => {
        const card = document.createElement("div");
        const statusCls = cssClassForStatus(rule.status);
        card.className = `result-card ${statusCls}`;
        card.innerHTML = `
          <span class="badge ${statusCls}">${badgeLabelForStatus(rule.status)}</span>
          <h3 style="margin:4px 0 6px 0; font-size:1.12rem;">${rule.title} <span style="font-weight:500; font-size:0.9rem; color:#475569;">(${rule.citation})</span></h3>
          <p style="margin:0 0 8px 0;">${rule.summary}</p>
          <p style="margin:0; font-size:0.95rem;"><strong>${stepLabel}</strong> ${rule.action}</p>
        `;
        listEl.appendChild(card);
      });
    }

    panel.classList.add("active");
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function runAnalysis() {
    const textarea = document.getElementById("scenario-input");
    const rawText = textarea ? textarea.value : "";
    const matchedRules = scoreRules(rawText);

    if (!bypassClarificationOnce) {
      const clarification = detectMissingContext(rawText, matchedRules);
      if (clarification.needsClarification) {
        showClarificationPanel(clarification);
        return;
      }
    }

    bypassClarificationOnce = false;
    hideClarificationPanel();
    renderResults(matchedRules, rawText);
  }

  function renderEncyclopedia() {
    const container = document.getElementById("encyclopedia-list");
    if (!container) return;

    const meta = getProvinceMeta();
    const rules = getRules();
    const isFr = document.documentElement.lang === "fr";
    if (!rules.length) {
      container.innerHTML = `<p class="voice-status">Rules database for ${meta.name} (laws-${meta.code.toLowerCase()}.js) is not loaded yet.</p>`;
      return;
    }

    const q = expandBilingualTerms(normalizeText(currentSearch));
    const filtered = rules.filter((rule) => {
      const ruleStatus = rule.status || "ENFORCEABLE";
      const statusMatch = currentFilter === "ALL" || ruleStatus === currentFilter;
      if (!statusMatch) return false;
      if (!q) return true;
      const haystack = normalizeText(
        `${rule.title} ${rule.citation} ${rule.summary} ${rule.action} ${(rule.keywords || []).join(" ")}`
      );
      return q.split(" ").some((token) => token.length >= 3 && haystack.includes(token));
    });

    container.innerHTML = "";

    if (!filtered.length) {
      container.innerHTML = isFr
        ? '<p class="voice-status">Aucune règle ne correspond à votre recherche ou filtre actuel.</p>'
        : '<p class="voice-status">No rules match your current search or filter.</p>';
      return;
    }

    const stepLabel = isFr ? "Étape pratique suivante :" : "Practical Next Step:";

    filtered.forEach((rule) => {
      const card = document.createElement("div");
      const statusCls = cssClassForStatus(rule.status);
      card.className = `result-card ${statusCls}`;
      card.innerHTML = `
        <span class="badge ${statusCls}">${badgeLabelForStatus(rule.status)}</span>
        <h3 style="margin:4px 0 6px 0; font-size:1.08rem;">${rule.title} <span style="font-weight:500; font-size:0.88rem; color:#475569;">(${rule.citation})</span></h3>
        <p style="margin:0 0 6px 0;">${rule.summary}</p>
        <p style="margin:0; font-size:0.93rem;"><strong>${stepLabel}</strong> ${rule.action}</p>
      `;
      container.appendChild(card);
    });
  }

  function bindMatcherControls() {
    const provinceSelect = document.getElementById("province-select");
    const analyzeBtn = document.getElementById("btn-analyze");
    const clearBtn = document.getElementById("btn-clear");
    const textarea = document.getElementById("scenario-input");
    const recheckBtn = document.getElementById("btn-clarify-recheck");
    const skipBtn = document.getElementById("btn-clarify-skip");
    const searchInput = document.getElementById("encyc-search");
    const filterButtons = document.querySelectorAll("#encyc-filters .chip");
    const sampleButtons = document.querySelectorAll(".sample-chips .chip");

    if (provinceSelect) {
      provinceSelect.addEventListener("change", () => {
        updateProvinceBanner();
        renderEncyclopedia();
        if (textarea && textarea.value.trim()) {
          bypassClarificationOnce = false;
          runAnalysis();
        }
      });
    }

    if (analyzeBtn) {
      analyzeBtn.addEventListener("click", () => {
        bypassClarificationOnce = false;
        runAnalysis();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (textarea) textarea.value = "";
        bypassClarificationOnce = false;
        hideClarificationPanel();
        const panel = document.getElementById("results-panel");
        const listEl = document.getElementById("results-list");
        if (panel) panel.classList.remove("active");
        if (listEl) listEl.innerHTML = "";
        if (window.ONTARIO_NAVIGATOR_VOICE && window.ONTARIO_NAVIGATOR_VOICE.stopSpeaking) {
          window.ONTARIO_NAVIGATOR_VOICE.stopSpeaking();
        }
      });
    }

    if (recheckBtn) {
      recheckBtn.addEventListener("click", () => {
        bypassClarificationOnce = false;
        runAnalysis();
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        bypassClarificationOnce = true;
        runAnalysis();
      });
    }

    sampleButtons.forEach((btn) => {
      if (btn.getAttribute("data-sample-bound") === "true") return;
      btn.setAttribute("data-sample-bound", "true");
      btn.addEventListener("click", () => {
        const sample = btn.getAttribute("data-sample") || "";
        if (textarea) {
          textarea.value = sample;
        }
        bypassClarificationOnce = true;
        runAnalysis();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentSearch = e.target.value || "";
        renderEncyclopedia();
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-filter") || "ALL";
        renderEncyclopedia();
      });
    });

    window.addEventListener("navigator:languagechange", () => {
      updateProvinceBanner();
      renderEncyclopedia();
      if (textarea && textarea.value.trim()) {
        const resultsPanel = document.getElementById("results-panel");
        if (resultsPanel && resultsPanel.classList.contains("active")) {
          renderResults(scoreRules(textarea.value), textarea.value);
        }
      }
    });

    updateProvinceBanner();
    renderEncyclopedia();
  }

  window.toggleLang = function () {
    const current = document.documentElement.lang || "en";
    const target = current === "en" ? "fr" : "en";
    if (typeof window.setNavigatorLanguage === "function") {
      window.setNavigatorLanguage(target);
    } else {
      document.documentElement.lang = target;
      window.APP_LANG = target;
    }
  };

  window.APP_CHUNKS.matcherEngine = true;
  window.CANADA_NAVIGATOR_MATCHER = {
    PROVINCE_CONFIG,
    getSelectedProvinceCode,
    getProvinceMeta,
    getRulesForProvince,
    getRules,
    runAnalysis,
    renderEncyclopedia,
    updateProvinceBanner,
    detectRole,
    detectMissingContext
  };
  window.ONTARIO_NAVIGATOR_MATCHER = window.CANADA_NAVIGATOR_MATCHER;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindMatcherControls);
  } else {
    bindMatcherControls();
  }
})();
