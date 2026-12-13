/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — OPTIONAL TUTORIAL & BILINGUAL GATE (tutorial.js)
   Features: Instant EN/FR Switch on Welcome Disclaimer + 4-Step Walkthrough
   Zero-Data Client-Side Only (No Cookies, No LocalStorage)
   ========================================================================== */
(function () {
  "use strict";

  var stepIdx = 0;

  function getLang() {
    if (typeof window.getNavigatorLanguage === "function") {
      return window.getNavigatorLanguage() === "fr" ? "fr" : "en";
    }
    return document.documentElement.lang === "fr" ? "fr" : "en";
  }

  function switchLanguageAnywhere(targetLang) {
    if (typeof window.setNavigatorLanguage === "function") {
      window.setNavigatorLanguage(targetLang);
    } else {
      var mainToggle = document.getElementById("lang-toggle");
      if (mainToggle) mainToggle.click();
    }
    updateWelcomeDisclaimerLanguage();
    updateTutorialLinksLanguage();
  }

  var TUTORIAL_STEPS = {
    en: [
      {
        title: "Step 1 of 4: Choose Language & Province",
        body: "Tap FR or EN at the top right to switch between English and French, then select your Canadian province or territory from the dropdown menu."
      },
      {
        title: "Step 2 of 4: Search or Tap a Quick Topic",
        body: "Describe your renting situation in plain words (such as 'no-pet clause' or 'rent increase') or tap one of the quick sample chips."
      },
      {
        title: "Step 3 of 4: Text Zoom (Up to 200%) & Tap-to-Read Audio",
        body: "Use '+25% Size' at the top to enlarge text up to 200%, or tap 'Tap Section to Read' and click any rule card to listen aloud and stop audio anytime."
      },
      {
        title: "Step 4 of 4: 100% Private on Your Phone",
        body: "Nothing you type is ever sent to a server or saved. When you close this tab, your session disappears completely."
      }
    ],
    fr: [
      {
        title: "Étape 1 sur 4 : Choisissez la langue et la province",
        body: "Appuyez sur EN ou FR en haut à droite pour passer de l'anglais au français, puis sélectionnez votre province ou territoire canadien."
      },
      {
        title: "Étape 2 sur 4 : Recherchez ou touchez un sujet rapide",
        body: "Décrivez votre situation en mots simples (ex. « clause sans animaux » ou « hausse de loyer ») ou touchez un exemple rapide."
      },
      {
        title: "Étape 3 sur 4 : Zoom jusqu'à 200 % et lecture audio",
        body: "Utilisez « +25 % Taille » pour agrandir le texte jusqu'à 200 %, ou touchez « Choisir quoi lire » puis une carte pour l'écouter et arrêter l'audio à tout moment."
      },
      {
        title: "Étape 4 sur 4 : 100 % confidentiel sur votre téléphone",
        body: "Aucune recherche n'est envoyée à un serveur ni enregistrée. Dès que vous fermez l'onglet, tout disparaît."
      }
    ]
  };

  function renderModal(htmlContent) {
    var overlay = document.getElementById("nav-tutorial-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "nav-tutorial-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.style.cssText =
        "position:fixed;inset:0;background:rgba(15,23,42,0.75);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999;";
      document.body.appendChild(overlay);
    }
    overlay.innerHTML = [
      '<div style="background:#ffffff;color:#0f172a;max-width:480px;width:100%;border-radius:14px;padding:22px;box-shadow:0 12px 30px rgba(0,0,0,0.28);border:1px solid #cbd5e1;">',
      htmlContent,
      "</div>"
    ].join("");
  }

  function closeModal() {
    var overlay = document.getElementById("nav-tutorial-overlay");
    if (overlay) overlay.remove();
  }

  function showTutorialStep(index) {
    var lang = getLang();
    var steps = TUTORIAL_STEPS[lang];
    stepIdx = Math.max(0, Math.min(steps.length - 1, index));
    var current = steps[stepIdx];
    var isLast = stepIdx === steps.length - 1;
    var switchTarget = lang === "fr" ? "en" : "fr";
    var switchLabel = lang === "fr" ? "English (EN)" : "Français (FR)";

    renderModal([
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">',
      '<h3 style="margin:0;color:#0f4c81;font-size:1.12rem;">' + current.title + "</h3>",
      '<button type="button" id="tut-lang-switch" style="padding:4px 10px;border-radius:6px;border:1px solid #0f4c81;background:#eff6ff;color:#0f4c81;font-weight:700;cursor:pointer;font-size:0.85rem;">' +
        switchLabel +
        "</button>",
      "</div>",
      '<p style="line-height:1.55;margin-bottom:18px;">' + current.body + "</p>",
      '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">',
      '<button type="button" id="tut-close" class="a11y-btn" style="padding:8px 12px;border-radius:8px;cursor:pointer;">' +
        (lang === "fr" ? "Fermer" : "Close") +
        "</button>",
      '<div style="display:flex;gap:8px;">',
      stepIdx > 0
        ? '<button type="button" id="tut-prev" class="a11y-btn" style="padding:8px 12px;border-radius:8px;cursor:pointer;">' +
          (lang === "fr" ? "← Précédent" : "← Back") +
          "</button>"
        : "",
      '<button type="button" id="tut-next" style="background:#0f4c81;color:#ffffff;border:none;font-weight:600;padding:8px 16px;border-radius:8px;cursor:pointer;">' +
        (isLast ? (lang === "fr" ? "Terminer" : "Done") : (lang === "fr" ? "Suivant →" : "Next →")) +
        "</button>",
      "</div>",
      "</div>"
    ].join(""));

    document.getElementById("tut-lang-switch").onclick = function () {
      switchLanguageAnywhere(switchTarget);
      showTutorialStep(stepIdx);
    };
    document.getElementById("tut-close").onclick = closeModal;
    var prevBtn = document.getElementById("tut-prev");
    if (prevBtn) {
      prevBtn.onclick = function () {
        showTutorialStep(stepIdx - 1);
      };
    }
    document.getElementById("tut-next").onclick = function () {
      if (isLast) closeModal();
      else showTutorialStep(stepIdx + 1);
    };
  }

  function askOptionalTutorialAfterDisclaimer() {
    var lang = getLang();
    var switchTarget = lang === "fr" ? "en" : "fr";
    var switchLabel = lang === "fr" ? "English (EN)" : "Français (FR)";

    renderModal([
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">',
      '<h3 style="margin:0;color:#0f4c81;font-size:1.12rem;">',
      lang === "fr" ? "Voulez-vous voir le tutoriel rapide ?" : "Would you like a quick tutorial?",
      "</h3>",
      '<button type="button" id="tut-ask-lang-switch" style="padding:4px 10px;border-radius:6px;border:1px solid #0f4c81;background:#eff6ff;color:#0f4c81;font-weight:700;cursor:pointer;font-size:0.85rem;">' +
        switchLabel +
        "</button>",
      "</div>",
      '<p style="line-height:1.55;margin-bottom:18px;">',
      lang === "fr"
        ? "Découvrez en 30 secondes comment rechercher vos droits, agrandir le texte jusqu'à 200 % et écouter les règles à voix haute."
        : "Take a 30-second tour of how to look up renting rules, zoom text up to 200%, and tap any section to listen aloud.",
      "</p>",
      '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">',
      '<button type="button" id="tut-skip-btn" class="a11y-btn" style="padding:9px 14px;border-radius:8px;cursor:pointer;">' +
        (lang === "fr" ? "Non, continuer" : "No, Skip to App") +
        "</button>",
      '<button type="button" id="tut-start-btn" style="background:#0f4c81;color:#ffffff;border:none;font-weight:600;padding:10px 16px;border-radius:8px;cursor:pointer;">' +
        (lang === "fr" ? "Oui, voir le tutoriel" : "Yes, Show Tutorial") +
        "</button>",
      "</div>"
    ].join(""));

    document.getElementById("tut-ask-lang-switch").onclick = function () {
      switchLanguageAnywhere(switchTarget);
      askOptionalTutorialAfterDisclaimer();
    };
    document.getElementById("tut-skip-btn").onclick = closeModal;
    document.getElementById("tut-start-btn").onclick = function () {
      showTutorialStep(0);
    };
  }

  window.openNavigatorTutorial = function () {
    showTutorialStep(0);
  };
  window.askNavigatorTutorial = askOptionalTutorialAfterDisclaimer;

  function updateWelcomeDisclaimerLanguage() {
    var isFr = getLang() === "fr";
    var switchBtn = document.getElementById("modal-disclaimer-lang-switch");
    if (switchBtn) {
      switchBtn.textContent = isFr ? "Switch to English (EN)" : "Passer en français (FR)";
    }
    var modalTitle = document.querySelector('[data-i18n="modalTitle"]');
    var modalBody = document.querySelector('[data-i18n="modalBody"]');
    var modalNoBtn = document.querySelector('[data-i18n="modalNoBtn"]');
    var modalYesBtn = document.querySelector('[data-i18n="modalYesBtn"]');

    if (window.NAVIGATOR_I18N) {
      var dict = isFr ? window.NAVIGATOR_I18N.fr : window.NAVIGATOR_I18N.en;
      if (modalTitle && dict.modalTitle) modalTitle.textContent = dict.modalTitle;
      if (modalBody && dict.modalBody) modalBody.textContent = dict.modalBody;
      if (modalNoBtn && dict.modalNoBtn) modalNoBtn.textContent = dict.modalNoBtn;
      if (modalYesBtn && dict.modalYesBtn) modalYesBtn.textContent = dict.modalYesBtn;
    }
  }

  function updateTutorialLinksLanguage() {
    var isFr = getLang() === "fr";
    var label = isFr ? "? Tutoriel" : "? Tutorial";
    var topLink = document.getElementById("disclaimer-tutorial-link");
    var modalLink = document.getElementById("modal-disclaimer-tutorial-link");
    if (topLink) topLink.textContent = label;
    if (modalLink) modalLink.textContent = label;
  }

  function initTutorialHooks() {
    // 1. Add '? Tutorial' button inside the top legal disclaimer notice
    var topNotice =
      document.querySelector('[data-i18n-html="topLegalNoticeHtml"]') ||
      document.querySelector(".top-legal-notice");
    if (topNotice && !document.getElementById("disclaimer-tutorial-link")) {
      var topBtn = document.createElement("button");
      topBtn.id = "disclaimer-tutorial-link";
      topBtn.type = "button";
      topBtn.style.cssText =
        "margin-left:8px;padding:4px 10px;border-radius:6px;border:1px solid #0f4c81;background:#ffffff;color:#0f4c81;font-weight:600;cursor:pointer;font-size:0.88rem;";
      topBtn.textContent = getLang() === "fr" ? "? Tutoriel" : "? Tutorial";
      topBtn.onclick = function (e) {
        e.preventDefault();
        showTutorialStep(0);
      };
      topNotice.appendChild(topBtn);
    }

    // 2. Add BOTH a 'Passer en français (FR) / Switch to English (EN)' button AND '? Tutorial' button right inside the welcome disclaimer popup
    var modalBody = document.querySelector('[data-i18n="modalBody"]');
    if (modalBody && modalBody.parentElement) {
      if (!document.getElementById("modal-disclaimer-lang-switch")) {
        var langBtn = document.createElement("button");
        langBtn.id = "modal-disclaimer-lang-switch";
        langBtn.type = "button";
        langBtn.style.cssText =
          "display:inline-block;margin-top:8px;margin-right:8px;padding:6px 12px;border-radius:6px;border:1px solid #0f4c81;background:#eff6ff;color:#0f4c81;font-weight:700;cursor:pointer;font-size:0.9rem;";
        langBtn.textContent = getLang() === "fr" ? "Switch to English (EN)" : "Passer en français (FR)";
        langBtn.onclick = function (e) {
          e.preventDefault();
          var nextLang = getLang() === "fr" ? "en" : "fr";
          switchLanguageAnywhere(nextLang);
        };
        modalBody.parentElement.insertBefore(langBtn, modalBody.nextSibling);
      }

      if (!document.getElementById("modal-disclaimer-tutorial-link")) {
        var modalBtn = document.createElement("button");
        modalBtn.id = "modal-disclaimer-tutorial-link";
        modalBtn.type = "button";
        modalBtn.style.cssText =
          "display:inline-block;margin-top:8px;padding:6px 12px;border-radius:6px;border:1px solid #0f4c81;background:#f8fafc;color:#0f4c81;font-weight:600;cursor:pointer;font-size:0.9rem;";
        modalBtn.textContent = getLang() === "fr" ? "? Tutoriel" : "? Tutorial";
        modalBtn.onclick = function (e) {
          e.preventDefault();
          showTutorialStep(0);
        };
        var anchorEl = document.getElementById("modal-disclaimer-lang-switch") || modalBody;
        anchorEl.parentElement.insertBefore(modalBtn, anchorEl.nextSibling);
      }
    }

    // 3. When the user clicks 'Yes, I Understand' / 'Oui, je comprends' on the welcome disclaimer, ask if they want the tutorial
    var yesBtn =
      document.querySelector('[data-i18n="modalYesBtn"]') ||
      document.getElementById("disclaimer-yes") ||
      document.getElementById("gate-yes");
    if (yesBtn && yesBtn.getAttribute("data-tutorial-hooked") !== "true") {
      yesBtn.setAttribute("data-tutorial-hooked", "true");
      yesBtn.addEventListener("click", function () {
        setTimeout(askOptionalTutorialAfterDisclaimer, 120);
      });
    }

    window.addEventListener("navigator:languagechange", function () {
      updateWelcomeDisclaimerLanguage();
      updateTutorialLinksLanguage();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTutorialHooks);
  } else {
    initTutorialHooks();
  }
})();
