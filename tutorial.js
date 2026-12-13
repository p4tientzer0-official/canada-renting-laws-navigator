/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — OPTIONAL TUTORIAL MODULE (tutorial.js)
   Features: Disclaimer-Integrated Prompt + 4-Step Bilingual Walkthrough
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

    renderModal([
      '<h3 style="margin-top:0;color:#0f4c81;font-size:1.15rem;">' + current.title + "</h3>",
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
    renderModal([
      '<h3 style="margin-top:0;color:#0f4c81;font-size:1.15rem;">',
      lang === "fr" ? "Voulez-vous voir le tutoriel rapide ?" : "Would you like a quick tutorial?",
      "</h3>",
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

    document.getElementById("tut-skip-btn").onclick = closeModal;
    document.getElementById("tut-start-btn").onclick = function () {
      showTutorialStep(0);
    };
  }

  window.openNavigatorTutorial = function () {
    showTutorialStep(0);
  };
  window.askNavigatorTutorial = askOptionalTutorialAfterDisclaimer;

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

    // 2. Add '? Tutorial' button inside the welcome disclaimer popup body too
    var modalBody = document.querySelector('[data-i18n="modalBody"]');
    if (modalBody && modalBody.parentElement && !document.getElementById("modal-disclaimer-tutorial-link")) {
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
      modalBody.parentElement.insertBefore(modalBtn, modalBody.nextSibling);
    }

    // 3. When the user clicks 'Yes, I Understand' on the welcome disclaimer, ask if they want the tutorial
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

    window.addEventListener("navigator:languagechange", updateTutorialLinksLanguage);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTutorialHooks);
  } else {
    initTutorialHooks();
  }
})();
