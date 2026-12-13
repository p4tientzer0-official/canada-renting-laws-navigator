/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — BILINGUAL DICTIONARY & ENGINE (EN / FR)
   Zero-Memory Client-Side Localization (No Cookies, No LocalStorage)
   ========================================================================== */
(function () {
  "use strict";

  window.NAVIGATOR_I18N = {
    en: {
      langCode: "en",
      langToggle: "FR",
      langToggleAria: "Passer en français",
      topLegalNoticeHtml: "<strong>Not Legal Advice:</strong> This navigator provides plain-language general residential tenancy information for tenants and landlords across all Canadian provinces and territories. It is not legal advice. For official forms, rulings, or legal representation, use the official provincial/territorial authority link below or select <strong>No</strong> on the welcome notice.",
      appTitle: "Canada Renting Laws Navigator",
      appSubtitle: "Plain-English provincial & territorial tenancy rule lookup",
      provinceLabel: "Select Province or Territory:",
      privacyBadgeHtml: "<strong>Zero-Data Privacy Shield:</strong> Everything runs locally on your device. Never enter your name, street address, or landlord's name—describe only the lease rule or situation.",
      checkerHeading: "1. Speak or Type Your Renting Situation",
      tapToSpeak: "Tap to Speak",
      readAloud: "Read Answer Aloud",
      voiceReady: "Ready (Voice or Text)",
      scenarioLabel: "Describe what your lease says or what your landlord or tenant situation involves:",
      scenarioPlaceholder: "Example: How much security deposit can my landlord ask for, or what rules apply to a rent increase...",
      checkBtn: "Check My Rights",
      clearBtn: "Clear",
      sampleChip1: "Sample: Security Deposit Cap",
      sampleChip2: "Sample: No-Pets & Pet Deposit",
      sampleChip3: "Sample: Rent Increase & Renewal",
      sampleQuery1: "How much security deposit or damage deposit can a landlord legally require?",
      sampleQuery2: "My lease has a strict no pets clause and the landlord wants a pet damage deposit.",
      sampleQuery3: "My landlord says I have to sign a new lease with a 5% rent increase or move out at the end of my fixed term.",
      clarifyTitle: "A Little More Context Will Give You an Exact Answer",
      clarifyIntro: "Your scenario is missing a few details that change how provincial law applies. Instead of guessing, please tap the options that match your situation or add a short note above:",
      clarifyRecheck: "Update & Re-Check",
      clarifySkip: "Show General Rules Anyway",
      resultsHeading: "2. Provincial Statutory Breakdown",
      encycHeading: "3. Provincial Renting Rules & Red-Flags Encyclopedia",
      encycSub: "Browse loaded tenancy rules for the currently selected province or territory.",
      encycSearchPlaceholder: "Search loaded rules (e.g., deposit, pets, rent increase, notice, repairs)...",
      filterAll: "All Rules",
      filterVoid: "Void / Unenforceable",
      filterConditional: "Conditional / Exceptions",
      filterOk: "Lawful / Enforceable",
      filterClarify: "Needs Clarification",
      badgeVoid: "UNENFORCEABLE / ILLEGAL",
      badgeConditional: "CONDITIONAL",
      badgeOk: "ALLOWED / LEGAL",
      badgeClarify: "CHECK DETAILS",
      whatChangesTitle: "What changes the outcome:",
      officialSourceLabel: "Official Act & Tribunal:",
      disclaimerTitle: "Educational Starting Point — Not Legal Advice",
      disclaimerBody: "This tool is a deterministic rule index, not an AI and not a lawyer. Nothing you enter is stored or transmitted. If you face an urgent lockout or eviction, contact your local community legal clinic or housing board.",
      modalTitle: "Notice — Not Legal Advice",
      modalBody: "This tool provides plain-language general residential tenancy information across Canadian provinces and territories and is not legal advice. For guidance on your specific situation, consult a licensed lawyer or paralegal or check your province's official tenancy authority.",
      modalNoBtn: "No — Go to Official Authority",
      modalYesBtn: "Yes, I Understand",
      diagBtn: "System Diagnostics & Law Check",
      reportBtn: "Report Technical Issue",
      copyDiagBtn: "Copy Diagnostic Report",
      emailDiagBtn: "Email Anonymous Report to Creator",
      frFallbackNote: "",
      provinces: {
        ON: "Ontario (RTA, 2006 / LTB)",
        AB: "Alberta (RTA / RTDRS)",
        BC: "British Columbia (RTA / RTB)",
        MB: "Manitoba (RTA / RTB)",
        NB: "New Brunswick (RTA / TLRO)",
        NL: "Newfoundland and Labrador (RTA, 2018 / Service NL)",
        NS: "Nova Scotia (RTA / Residential Tenancies)",
        PE: "Prince Edward Island (RTA / IRAC)",
        QC: "Quebec (Civil Code / TAL)",
        SK: "Saskatchewan (RTA, 2006 / ORT)",
        NT: "Northwest Territories (RTA / Rental Office)",
        NU: "Nunavut (RTA / Rental Office)",
        YT: "Yukon (RTA / Residential Tenancies Office)"
      }
    },
    fr: {
      langCode: "fr",
      langToggle: "EN",
      langToggleAria: "Switch to English",
      topLegalNoticeHtml: "<strong>Ceci n’est pas un avis juridique :</strong> Ce navigateur fournit des renseignements généraux en langage clair sur la location résidentielle pour les locataires et propriétaires partout au Canada. Pour les formulaires officiels, décisions ou conseils juridiques, utilisez le lien officiel ci-dessous ou sélectionnez <strong>Non</strong> sur l’avis de bienvenue.",
      appTitle: "Navigateur des lois sur la location au Canada",
      appSubtitle: "Recherche simple des règles provinciales et territoriales sur le logement",
      provinceLabel: "Sélectionnez une province ou un territoire :",
      privacyBadgeHtml: "<strong>Bouclier de confidentialité zéro donnée :</strong> Tout fonctionne localement sur votre appareil. N’inscrivez jamais votre nom, votre adresse ni le nom de votre propriétaire — décrivez uniquement la règle ou la situation.",
      checkerHeading: "1. Dictez ou décrivez votre situation de logement",
      tapToSpeak: "Appuyer pour parler",
      readAloud: "Lire la réponse à voix haute",
      voiceReady: "Prêt (Voix ou Texte)",
      scenarioLabel: "Décrivez ce que prévoit votre bail ou votre situation avec le propriétaire ou le locataire :",
      scenarioPlaceholder: "Exemple : Quel dépôt de garantie mon propriétaire peut-il exiger, ou quelles règles s’appliquent à une hausse de loyer...",
      checkBtn: "Vérifier vos droits",
      clearBtn: "Effacer",
      sampleChip1: "Exemple : Plafond du dépôt de garantie",
      sampleChip2: "Exemple : Interdiction d’animaux et dépôt",
      sampleChip3: "Exemple : Hausse de loyer et renouvellement",
      sampleQuery1: "Quel dépôt de garantie ou dépôt pour dommages un propriétaire peut-il légalement exiger ?",
      sampleQuery2: "Mon bail contient une clause stricte interdisant les animaux et le propriétaire exige un dépôt pour animal.",
      sampleQuery3: "Mon propriétaire dit que je dois signer un nouveau bail avec une hausse de loyer de 5 % ou quitter à la fin du bail.",
      clarifyTitle: "Quelques précisions permettront une réponse exacte",
      clarifyIntro: "Il manque certains détails qui changent l’application de la loi provinciale ou territoriale. Sélectionnez les options qui correspondent à votre situation ou ajoutez une courte note ci-dessus :",
      clarifyRecheck: "Mettre à jour et revérifier",
      clarifySkip: "Afficher les règles générales quand même",
      resultsHeading: "2. Analyse des règles législatives",
      encycHeading: "3. Encyclopédie des règles de location et signaux d’alerte",
      encycSub: "Parcourez les règles de location chargées pour la province ou le territoire sélectionné.",
      encycSearchPlaceholder: "Rechercher dans les règles (ex. : dépôt, animaux, hausse de loyer, avis, réparations)...",
      filterAll: "Toutes les règles",
      filterVoid: "Nul / Inapplicable",
      filterConditional: "Conditionnel / Exceptions",
      filterOk: "Permis / Légal",
      filterClarify: "À préciser",
      badgeVoid: "ILLÉGAL / NUL ET NON AVENU",
      badgeConditional: "CONDITIONNEL",
      badgeOk: "PERMIS / LÉGAL",
      badgeClarify: "VÉRIFIER LES CONDITIONS",
      whatChangesTitle: "Ce qui change le résultat :",
      officialSourceLabel: "Loi et tribunal officiels :",
      disclaimerTitle: "Point de départ éducatif — Ceci ne constitue pas un avis juridique",
      disclaimerBody: "Cet outil est un index déterministe de règles, et non une IA ni un avocat. Aucune donnée saisie n’est sauvegardée ou transmise. En cas d’expulsion urgente ou de changement de serrure, contactez votre clinique juridique communautaire ou votre tribunal du logement.",
      modalTitle: "Avis — Ceci ne constitue pas un avis juridique",
      modalBody: "Cet outil fournit des renseignements généraux en langage clair sur la location résidentielle au Canada et ne constitue pas un avis juridique. Pour toute situation particulière, consultez un avocat, un parajuriste ou l’organisme officiel de votre province ou territoire.",
      modalNoBtn: "Non — Aller vers l’organisme officiel",
      modalYesBtn: "Oui, je comprends",
      diagBtn: "Diagnostics système et vérification des lois",
      reportBtn: "Signaler un problème technique",
      copyDiagBtn: "Copier le rapport de diagnostic",
      emailDiagBtn: "Envoyer un rapport anonyme au créateur",
      frFallbackNote: "Remarque : L’interface est maintenant en français. Les textes officiels des lois provinciales et territoriales ci-dessous s’affichent dans leur langue source chargée.",
      provinces: {
        ON: "Ontario (Loi de 2006 sur la location à usage d’habitation / CLI)",
        AB: "Alberta (RTA / RTDRS)",
        BC: "Colombie-Britannique (RTA / RTB)",
        MB: "Manitoba (RTA / RTB)",
        NB: "Nouveau-Brunswick (Loi sur la location de locaux d’habitation / TLRO)",
        NL: "Terre-Neuve-et-Labrador (RTA, 2018 / Service NL)",
        NS: "Nouvelle-Écosse (RTA / Residential Tenancies)",
        PE: "Île-du-Prince-Édouard (RTA / IRAC)",
        QC: "Québec (Code civil du Québec / TAL)",
        SK: "Saskatchewan (RTA, 2006 / ORT)",
        NT: "Territoires du Nord-Ouest (Loi sur la location / Bureau de location)",
        NU: "Nunavut (Loi sur la location / Bureau des tenures résidentielles)",
        YT: "Yukon (Loi sur la location résidentielle / Bureau des tenures)"
      }
    }
  };

  var currentLang = "en";

  var CHIP_TO_QUERY_MAP = {
    sampleChip1: "sampleQuery1",
    sampleChip2: "sampleQuery2",
    sampleChip3: "sampleQuery3"
  };

  function applyLanguage(lang) {
    var dict = window.NAVIGATOR_I18N[lang] ? window.NAVIGATOR_I18N[lang] : window.NAVIGATOR_I18N.en;
    currentLang = dict.langCode;
    document.documentElement.lang = currentLang;

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        textNodes[i].textContent = dict[key];
      }
      if (CHIP_TO_QUERY_MAP[key] && dict[CHIP_TO_QUERY_MAP[key]] !== undefined) {
        textNodes[i].setAttribute("data-sample", dict[CHIP_TO_QUERY_MAP[key]]);
      }
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var htmlKey = htmlNodes[j].getAttribute("data-i18n-html");
      if (dict[htmlKey] !== undefined) {
        htmlNodes[j].innerHTML = dict[htmlKey];
      }
    }

    var placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var k = 0; k < placeholderNodes.length; k++) {
      var phKey = placeholderNodes[k].getAttribute("data-i18n-placeholder");
      if (dict[phKey] !== undefined) {
        placeholderNodes[k].setAttribute("placeholder", dict[phKey]);
      }
    }

    var sampleNodes = document.querySelectorAll("[data-sample-key]");
    for (var s = 0; s < sampleNodes.length; s++) {
      var sKey = sampleNodes[s].getAttribute("data-sample-key");
      if (dict[sKey] !== undefined) {
        sampleNodes[s].setAttribute("data-sample", dict[sKey]);
      }
    }

    var provinceSelect = document.getElementById("province-select");
    if (provinceSelect && dict.provinces) {
      var opts = provinceSelect.options;
      for (var m = 0; m < opts.length; m++) {
        var code = opts[m].value;
        if (dict.provinces[code]) {
          opts[m].textContent = dict.provinces[code];
        }
      }
    }

    var fallbackBanner = document.getElementById("fr-fallback-banner");
    if (fallbackBanner) {
      if (dict.frFallbackNote) {
        fallbackBanner.textContent = dict.frFallbackNote;
        fallbackBanner.style.display = "block";
      } else {
        fallbackBanner.textContent = "";
        fallbackBanner.style.display = "none";
      }
    }

    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = dict.langToggle;
      toggleBtn.setAttribute("aria-label", dict.langToggleAria);
      toggleBtn.setAttribute("aria-pressed", currentLang === "fr" ? "true" : "false");
    }

    try {
      window.dispatchEvent(new CustomEvent("navigator:languagechange", { detail: { lang: currentLang } }));
    } catch (e) {}
  }

  window.setNavigatorLanguage = applyLanguage;
  window.getNavigatorLanguage = function () { return currentLang; };

  function initSampleButtons() {
    var sampleBtns = document.querySelectorAll("[data-sample]");
    var inputBox = document.getElementById("scenario-input");
    var analyzeBtn = document.getElementById("btn-analyze");
    if (!inputBox || !sampleBtns.length) return;

    for (var i = 0; i < sampleBtns.length; i++) {
      (function (btn) {
        if (btn.getAttribute("data-sample-bound") === "true") return;
        btn.setAttribute("data-sample-bound", "true");
        btn.addEventListener("click", function () {
          var text = btn.getAttribute("data-sample") || "";
          inputBox.value = text;
          inputBox.focus();
          try {
            inputBox.dispatchEvent(new Event("input", { bubbles: true }));
          } catch (e) {}
          if (analyzeBtn) {
            analyzeBtn.click();
          }
        });
      })(sampleBtns[i]);
    }
  }

  function initToggle() {
    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var nextLang = currentLang === "en" ? "fr" : "en";
        applyLanguage(nextLang);
      });
    }
    initSampleButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initToggle);
  } else {
    initToggle();
  }
})();
