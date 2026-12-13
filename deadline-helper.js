/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — BILINGUAL NOTICE & DEADLINE HELPER
   Features:
   - Collapsible '📅 Deadlines' Drawer (Zero Screen Clutter Until Tapped)
   - Jurisdiction-Aware Date Math Across All 10 Provinces & 3 Territories
   - Bilingual EN/FR Labels + Read-Aloud & High-Contrast Compatibility
   Zero-Data Client-Side Only (No Cookies, No LocalStorage)
   ========================================================================== */
(function () {
  "use strict";

  var isDrawerOpen = false;

  function getLang() {
    if (typeof window.getNavigatorLanguage === "function") {
      return window.getNavigatorLanguage() === "fr" ? "fr" : "en";
    }
    return document.documentElement.lang === "fr" ? "fr" : "en";
  }

  function getActiveProvinceCode() {
    var sel = document.getElementById("province-select");
    return sel && sel.value ? sel.value.toUpperCase() : "ON";
  }

  function getActiveProvinceName() {
    var sel = document.getElementById("province-select");
    if (sel && sel.selectedIndex >= 0) {
      return (sel.options[sel.selectedIndex].text || "").trim();
    }
    return "Ontario";
  }

  // Statutory notice intervals (days or calendar months) by province/territory
  var JURISDICTION_RULES = {
    ON: {
      rentIncrease: {
        mode: "days",
        amount: 90,
        enRule: "At least 90 days' written notice on Form N1 (or N2 if rent-control exempt), and at least 12 months since move-in or the last increase.",
        frRule: "Préavis écrit d'au moins 90 jours sur le formulaire N1 (ou N2 si exempté du contrôle des loyers), et au moins 12 mois depuis l'emménagement ou la dernière hausse."
      },
      nonPayment: {
        mode: "days",
        amount: 7,
        enRule: "Form N4 gives 7 days (effective Sept 21, 2026 rules; add 5 days if mailed) to pay rent in full before the landlord can file an L1 application with the LTB.",
        frRule: "Le formulaire N4 accorde 7 jours (règles en vigueur le 21 sept. 2026 ; ajoutez 5 jours par la poste) pour payer le loyer intégralement avant le dépôt d'une requête L1 à la CLI."
      },
      landlordEntry: {
        mode: "days",
        amount: 1,
        enRule: "At least 24 hours' written notice stating a valid reason and entry window between 8:00 a.m. and 8:00 p.m. (unless emergency or consent at entry).",
        frRule: "Préavis écrit d'au moins 24 heures indiquant un motif valide et une plage entre 8 h et 20 h (sauf urgence ou consentement sur place)."
      },
      tenantMoveOut: {
        mode: "days",
        amount: 60,
        enRule: "At least 60 days' written notice (Form N9) for a month-to-month tenancy, ending on the last day of a rental period.",
        frRule: "Préavis écrit d'au moins 60 jours (formulaire N9) pour une location au mois, se terminant le dernier jour d'une période de location."
      }
    },
    BC: {
      rentIncrease: {
        mode: "months",
        amount: 3,
        enRule: "At least 3 full rental months' written notice on the approved RTB form, once every 12 months, capped at BC's annual allowable limit.",
        frRule: "Préavis écrit d'au moins 3 mois complets sur le formulaire officiel de la RTB, une fois par 12 mois, dans la limite annuelle permise en C.-B."
      },
      nonPayment: {
        mode: "days",
        amount: 5,
        enRule: "For a 10-Day Notice to End Tenancy for Unpaid Rent, the tenant has 5 days to pay overdue rent in full (cancelling the notice) or apply to dispute it with the RTB.",
        frRule: "Pour un avis de résiliation de 10 jours pour loyer impayé, le locataire dispose de 5 jours pour payer intégralement le loyer dû ou contester l'avis auprès de la RTB."
      },
      landlordEntry: {
        mode: "days",
        amount: 1,
        enRule: "At least 24 hours' (and not more than 30 days') written notice stating the purpose and reasonable entry time.",
        frRule: "Préavis écrit d'au moins 24 heures (et d'au plus 30 jours) précisant le motif et une heure raisonnable d'entrée."
      },
      tenantMoveOut: {
        mode: "months",
        amount: 1,
        enRule: "At least 1 full calendar month's written notice delivered before the day rent is due.",
        frRule: "Préavis écrit d'au moins 1 mois civil complet remis avant le jour d'échéance du loyer."
      }
    },
    AB: {
      rentIncrease: {
        mode: "months",
        amount: 3,
        enRule: "At least 3 full tenancy months' written notice for a monthly periodic tenancy (and at least 365 days since tenancy start or last increase).",
        frRule: "Préavis écrit d'au moins 3 mois complets de location pour un bail périodique au mois (et au moins 365 jours depuis le début ou la dernière hausse)."
      },
      nonPayment: {
        mode: "days",
        amount: 14,
        enRule: "14 days' written notice for substantial breach / unpaid rent; paying arrears before the termination date voids a non-payment notice.",
        frRule: "Préavis écrit de 14 jours pour manquement substantiel / loyer impayé ; le paiement complet avant la date de résiliation annule l'avis."
      },
      landlordEntry: {
        mode: "days",
        amount: 1,
        enRule: "At least 24 hours' written notice signed by the landlord stating the reason and entry time between 8:00 a.m. and 8:00 p.m.",
        frRule: "Préavis écrit d'au moins 24 heures signé par le propriétaire indiquant le motif et l'heure d'entrée entre 8 h et 20 h."
      },
      tenantMoveOut: {
        mode: "months",
        amount: 1,
        enRule: "At least 1 full tenancy month's written notice served on or before the first day of the tenancy month.",
        frRule: "Préavis écrit d'au moins 1 mois complet signifié au plus tard le premier jour du mois de location."
      }
    },
    QC: {
      rentIncrease: {
        mode: "months",
        amount: 3,
        enRule: "For a 12-month lease, the landlord must send written notice 3 to 6 months before lease end; the tenant has 1 month after receipt to refuse while renewing.",
        frRule: "Pour un bail de 12 mois, le propriétaire doit envoyer l'avis écrit de 3 à 6 mois avant la fin du bail ; le locataire dispose d'un mois après réception pour refuser tout en renouvelant."
      },
      nonPayment: {
        mode: "days",
        amount: 21,
        enRule: "If rent is more than 3 weeks (21 days) overdue, the landlord may apply to the Tribunal administratif du logement (TAL) for lease resiliation.",
        frRule: "Si le loyer est en retard de plus de 3 semaines (21 jours), le propriétaire peut demander la résiliation du bail au Tribunal administratif du logement (TAL)."
      },
      landlordEntry: {
        mode: "days",
        amount: 1,
        enRule: "At least 24 hours' notice is required for non-urgent repairs or inspections (reasonable hours, generally 7:00 a.m. to 7:00 p.m.).",
        frRule: "Un préavis d'au moins 24 heures est requis pour des travaux non urgents ou une visite (heures raisonnables, généralement entre 7 h et 19 h)."
      },
      tenantMoveOut: {
        mode: "months",
        amount: 3,
        enRule: "For a 12-month lease, written notice of non-renewal must be given 3 to 6 months before the end of the term (1 to 2 months for leases under 12 months or indeterminate).",
        frRule: "Pour un bail de 12 mois, l'avis écrit de non-reconduction doit être donné de 3 à 6 mois avant la fin du terme (1 à 2 mois pour un bail de moins de 12 mois ou à durée indéterminée)."
      }
    },
    SK: {
      rentIncrease: {
        mode: "months",
        amount: 12,
        enRule: "At least 12 months' written notice for periodic tenancies (or 6 months if the landlord is a member in good standing of a recognized landlord association).",
        frRule: "Préavis écrit d'au moins 12 mois pour une location périodique (ou 6 mois si le propriétaire est membre en règle d'une association reconnue)."
      },
      nonPayment: {
        mode: "days",
        amount: 15,
        enRule: "Once rent is 15 days overdue, the landlord may serve an immediate Notice to Vacate; the tenant can dispute it through the ORT.",
        frRule: "Lorsque le loyer est en retard de 15 jours, le propriétaire peut signifier un avis d'éviction ; le locataire peut le contester auprès de l'ORT."
      },
      landlordEntry: {
        mode: "days",
        amount: 1,
        enRule: "At least 24 hours' (and not more than 7 days') written notice specifying a 4-hour entry window between 8:00 a.m. and 8:00 p.m.",
        frRule: "Préavis écrit d'au moins 24 heures (et d'au plus 7 jours) précisant une plage de 4 heures entre 8 h et 20 h."
      },
      tenantMoveOut: {
        mode: "months",
        amount: 1,
        enRule: "At least 1 full month's written notice given before the day rent is due.",
        frRule: "Préavis écrit d'au moins 1 mois complet remis avant le jour d'échéance du loyer."
      }
    }
  };

  // Standard 3-month rent increase / 1-month move-out fallback for MB, NB, NL, NS, PE, NT, NU, YT
  function getRuleFor(provCode, noticeType) {
    if (JURISDICTION_RULES[provCode] && JURISDICTION_RULES[provCode][noticeType]) {
      return JURISDICTION_RULES[provCode][noticeType];
    }
    var defaults = {
      rentIncrease: {
        mode: "months",
        amount: 3,
        enRule: "Typically at least 3 full months' written notice (6 months in NB for certain tenancies; 4 months in NS for annual/monthly tenancies) and at most once per 12 months.",
        frRule: "Généralement un préavis écrit d'au moins 3 mois complets (6 mois au N.-B. dans certains cas ; 4 mois en N.-É.) et au plus une fois par 12 mois."
      },
      nonPayment: {
        mode: "days",
        amount: 14,
        enRule: "Written statutory notice (commonly 7 to 15 days depending on province/territory) is required before applying to the provincial/territorial rental authority for an eviction order.",
        frRule: "Un préavis écrit légal (généralement de 7 à 15 jours selon la province ou le territoire) est requis avant de demander une ordonnance d'expulsion à l'organisme compétent."
      },
      landlordEntry: {
        mode: "days",
        amount: 1,
        enRule: "At least 24 hours' written notice during reasonable daytime hours is required for non-emergency entry.",
        frRule: "Un préavis écrit d'au moins 24 heures durant les heures raisonnables de la journée est requis pour toute entrée non urgente."
      },
      tenantMoveOut: {
        mode: "months",
        amount: 1,
        enRule: "At least 1 full rental month's written notice delivered before the start of the final rental month.",
        frRule: "Préavis écrit d'au moins 1 mois complet de location remis avant le début du dernier mois de location."
      }
    };
    return defaults[noticeType] || defaults.rentIncrease;
  }

  function parseLocalIsoDate(isoStr) {
    var parts = String(isoStr || "").split("-");
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    var dt = new Date(y, m, d);
    return isNaN(dt.getTime()) ? null : dt;
  }

  function formatReadableDate(dateObj, lang) {
    try {
      return dateObj.toLocaleDateString(lang === "fr" ? "fr-CA" : "en-CA", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch (e) {
      return dateObj.toDateString();
    }
  }

  function addDays(baseDate, days) {
    var d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
    d.setDate(d.getDate() + days);
    return d;
  }

  function addCalendarMonths(baseDate, months) {
    var d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
    var targetMonth = d.getMonth() + months;
    d.setMonth(targetMonth);
    return d;
  }

  function getTodayIso() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, "0");
    var d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function calculateDeadlineOutput() {
    var isFr = getLang() === "fr";
    var provCode = getActiveProvinceCode();
    var provName = getActiveProvinceName();
    var typeSel = document.getElementById("deadline-type-select");
    var dateInput = document.getElementById("deadline-date-input");
    var outputBox = document.getElementById("deadline-result-box");
    if (!typeSel || !dateInput || !outputBox) return;

    var noticeType = typeSel.value || "rentIncrease";
    var startDate = parseLocalIsoDate(dateInput.value);
    if (!startDate) {
      outputBox.innerHTML = isFr
        ? "<strong>Veuillez sélectionner une date valide ci-dessus.</strong>"
        : "<strong>Please select a valid notice date above.</strong>";
      return;
    }

    var rule = getRuleFor(provCode, noticeType);
    var targetDate =
      rule.mode === "months"
        ? addCalendarMonths(startDate, rule.amount)
        : addDays(startDate, rule.amount);

    var formattedDate = formatReadableDate(targetDate, isFr ? "fr" : "en");
    var ruleText = isFr ? rule.frRule : rule.enRule;

    var labelPrefix = isFr
      ? "Date minimale estimée / échéance légale :"
      : "Estimated Earliest Statutory Date / Deadline:";
    var noteTail = isFr
      ? "Remarque : Si un avis a été envoyé par la poste ou si la fin de période tombe un jour férié, des jours supplémentaires peuvent s'appliquer. Vérifiez toujours votre bail et l'organisme officiel de votre province."
      : "Note: If a notice was sent by mail or lands on a weekend/holiday, extra service days may apply. Always confirm against your lease and official provincial tribunal.";

    outputBox.innerHTML = [
      '<div style="font-size:0.9rem;font-weight:700;color:#0f4c81;margin-bottom:4px;">' + provName + "</div>",
      '<div style="font-size:1.05rem;font-weight:800;margin-bottom:8px;">' +
        labelPrefix +
        ' <span style="text-decoration:underline;">' +
        formattedDate +
        "</span></div>",
      '<p style="margin:0 0 8px 0;line-height:1.5;">' + ruleText + "</p>",
      '<p style="margin:0;font-size:0.86rem;opacity:0.9;line-height:1.45;">' + noteTail + "</p>"
    ].join("");
  }

  function updateDrawerLanguage() {
    var isFr = getLang() === "fr";
    var toggleBtn = document.getElementById("a11y-deadline-toggle");
    if (toggleBtn) {
      toggleBtn.classList.toggle("active-audio", isDrawerOpen);
      toggleBtn.textContent = isFr
        ? (isDrawerOpen ? "📅 Fermer les délais" : "📅 Délais")
        : (isDrawerOpen ? "📅 Close Deadlines" : "📅 Deadlines");
    }

    var heading = document.getElementById("deadline-drawer-heading");
    var sub = document.getElementById("deadline-drawer-sub");
    var typeLabel = document.getElementById("deadline-type-label");
    var dateLabel = document.getElementById("deadline-date-label");
    var readBtn = document.getElementById("deadline-read-btn");
    var closeBtn = document.getElementById("deadline-close-btn");
    var typeSel = document.getElementById("deadline-type-select");

    if (heading) {
      heading.textContent = isFr
        ? "Calculateur rapide des délais et préavis (100 % sur votre appareil)"
        : "Quick Notice & Statutory Deadline Helper (100% On-Device)";
    }
    if (sub) {
      sub.textContent = isFr
        ? "Calcul local sans sauvegarde : sélectionnez le type d'avis et la date pour estimer le délai légal dans la province choisie."
        : "Zero-data local math: choose the notice type and date to estimate the minimum legal deadline for your selected province or territory.";
    }
    if (typeLabel) typeLabel.textContent = isFr ? "Type d'avis ou de situation :" : "Type of Notice or Situation:";
    if (dateLabel) dateLabel.textContent = isFr ? "Date de réception ou d'envoi de l'avis :" : "Date Notice Was Received or Given:";
    if (readBtn) readBtn.textContent = isFr ? "🔊 Lire le résultat" : "🔊 Read Result";
    if (closeBtn) closeBtn.textContent = isFr ? "Fermer" : "Close";

    if (typeSel && typeSel.options.length >= 4) {
      typeSel.options[0].text = isFr ? "1. Avis de hausse de loyer" : "1. Rent Increase Notice";
      typeSel.options[1].text = isFr ? "2. Avis de loyer impayé / contestation d'expulsion" : "2. Unpaid Rent / Eviction Dispute Window";
      typeSel.options[2].text = isFr ? "3. Avis d'entrée du propriétaire (24 h)" : "3. Landlord Entry Notice (24-Hour Rule)";
      typeSel.options[3].text = isFr ? "4. Préavis de départ du locataire (au mois)" : "4. Tenant Move-Out Notice (Month-to-Month)";
    }

    calculateDeadlineOutput();
  }

  function toggleDeadlineDrawer() {
    var panel = document.getElementById("deadline-drawer-panel");
    if (!panel) return;
    isDrawerOpen = !isDrawerOpen;
    panel.style.display = isDrawerOpen ? "block" : "none";
    updateDrawerLanguage();
    if (isDrawerOpen) {
      calculateDeadlineOutput();
    }
  }

  function mountDeadlineHelper() {
    if (document.getElementById("deadline-drawer-panel")) return;
    var toolbar = document.getElementById("a11y-toolbar");
    var container = document.querySelector(".container") || document.body;

    // 1. Mount compact '📅 Deadlines' button inside #a11y-toolbar
    var toggleBtn = document.createElement("button");
    toggleBtn.id = "a11y-deadline-toggle";
    toggleBtn.type = "button";
    toggleBtn.className = "a11y-btn";
    toggleBtn.textContent = getLang() === "fr" ? "📅 Délais" : "📅 Deadlines";
    toggleBtn.addEventListener("click", toggleDeadlineDrawer);

    if (toolbar) {
      var printBtn = document.getElementById("a11y-print-pdf");
      var tutBtn = document.getElementById("a11y-open-tutorial");
      var anchor = printBtn || tutBtn;
      if (anchor) {
        toolbar.insertBefore(toggleBtn, anchor);
      } else {
        toolbar.appendChild(toggleBtn);
      }
    }

    // 2. Mount collapsible drawer right beneath #a11y-toolbar
    var panel = document.createElement("section");
    panel.id = "deadline-drawer-panel";
    panel.className = "card";
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "Notice and Deadline Calculator");
    panel.style.cssText =
      "display:none;background:#ffffff;border:2px solid #0f4c81;border-radius:12px;padding:16px;margin-bottom:16px;";

    panel.innerHTML = [
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:8px;">',
      '  <div>',
      '    <h3 id="deadline-drawer-heading" style="margin:0 0 4px 0;color:#0f4c81;font-size:1.08rem;">Quick Notice & Statutory Deadline Helper (100% On-Device)</h3>',
      '    <p id="deadline-drawer-sub" style="margin:0;font-size:0.9rem;color:#334155;">Zero-data local math: choose the notice type and date to estimate the minimum legal deadline for your selected province or territory.</p>',
      '  </div>',
      '  <div style="display:flex;gap:6px;flex-wrap:wrap;">',
      '    <button type="button" id="deadline-read-btn" class="a11y-btn" style="padding:6px 10px;font-size:0.86rem;">🔊 Read Result</button>',
      '    <button type="button" id="deadline-close-btn" class="a11y-btn" style="padding:6px 10px;font-size:0.86rem;">Close</button>',
      '  </div>',
      '</div>',
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:12px 0;">',
      '  <div>',
      '    <label id="deadline-type-label" for="deadline-type-select" style="display:block;font-weight:700;margin-bottom:4px;font-size:0.92rem;">Type of Notice or Situation:</label>',
      '    <select id="deadline-type-select" style="width:100%;padding:9px;border-radius:8px;border:1px solid #94a3b8;font-size:0.95rem;">',
      '      <option value="rentIncrease">1. Rent Increase Notice</option>',
      '      <option value="nonPayment">2. Unpaid Rent / Eviction Dispute Window</option>',
      '      <option value="landlordEntry">3. Landlord Entry Notice (24-Hour Rule)</option>',
      '      <option value="tenantMoveOut">4. Tenant Move-Out Notice (Month-to-Month)</option>',
      '    </select>',
      '  </div>',
      '  <div>',
      '    <label id="deadline-date-label" for="deadline-date-input" style="display:block;font-weight:700;margin-bottom:4px;font-size:0.92rem;">Date Notice Was Received or Given:</label>',
      '    <input type="date" id="deadline-date-input" value="' + getTodayIso() + '" style="width:100%;padding:8px 9px;border-radius:8px;border:1px solid #94a3b8;font-size:0.95rem;" />',
      '  </div>',
      '</div>',
      '<div id="deadline-result-box" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:12px;"></div>'
    ].join("");

    if (toolbar && toolbar.parentElement) {
      toolbar.parentElement.insertBefore(panel, toolbar.nextSibling);
    } else {
      container.insertBefore(panel, container.firstChild);
    }

    document.getElementById("deadline-type-select").addEventListener("change", calculateDeadlineOutput);
    document.getElementById("deadline-date-input").addEventListener("change", calculateDeadlineOutput);
    document.getElementById("deadline-close-btn").addEventListener("click", toggleDeadlineDrawer);

    document.getElementById("deadline-read-btn").addEventListener("click", function () {
      var box = document.getElementById("deadline-result-box");
      if (box && window.NAVIGATOR_SPEECH && typeof window.NAVIGATOR_SPEECH.speakElement === "function") {
        window.NAVIGATOR_SPEECH.speakElement(box);
      }
    });

    var provSel = document.getElementById("province-select");
    if (provSel) {
      provSel.addEventListener("change", calculateDeadlineOutput);
    }

    window.addEventListener("navigator:languagechange", updateDrawerLanguage);
    updateDrawerLanguage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountDeadlineHelper);
  } else {
    mountDeadlineHelper();
  }
})();
