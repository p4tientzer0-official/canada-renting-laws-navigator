/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — BILINGUAL DISCLAIMER & TUTORIAL (tutorial.js)
   Features:
   - Welcome Disclaimer Pocket Accessibility Strip (EN/FR, 🔍 -/+, 🔊 Read, ⏹ Stop)
   - Synced 100%–200% Zoom & Session-Locked Speech Kill-Switch Integration
   - Optional Post-Disclaimer 4-Step Bilingual Walkthrough
   Zero-Data Client-Side Only (No Cookies, No LocalStorage)
   ========================================================================== */
(function () {
  "use strict";

  var stepIdx = 0;
  var fallbackZoom = 100;

  function getLang() {
    if (typeof window.getNavigatorLanguage === "function") {
      return window.getNavigatorLanguage() === "fr" ? "fr" : "en";
    }
    return document.documentElement.lang === "fr" ? "fr" : "en";
  }

  function getCurrentZoom() {
    if (window.NAVIGATOR_A11Y && typeof window.NAVIGATOR_A11Y.getZoom === "function") {
      return window.NAVIGATOR_A11Y.getZoom();
    }
    return fallbackZoom;
  }

  function adjustZoom(delta) {
    var next;
    if (window.NAVIGATOR_A11Y) {
      next = delta > 0 ? window.NAVIGATOR_A11Y.stepUp() : window.NAVIGATOR_A11Y.stepDown();
    } else {
      fallbackZoom = Math.max(100, Math.min(200, fallbackZoom + delta));
      document.documentElement.style.fontSize = fallbackZoom + "%";
      next = fallbackZoom;
    }
    syncAllZoomIndicators(next);
  }

  function syncAllZoomIndicators(zoomVal) {
    var z = zoomVal || getCurrentZoom();
    var modalZoomLabel = document.getElementById("modal-zoom-label");
    var modalZoomDown = document.getElementById("modal-zoom-down");
    var modalZoomUp = document.getElementById("modal-zoom-up");
    var tutZoomLabel = document.getElementById("tut-zoom-label");
    var tutZoomDown = document.getElementById("tut-zoom-down");
    var tutZoomUp = document.getElementById("tut-zoom-up");

    if (modalZoomLabel) modalZoomLabel.textContent = z + "%";
    if (modalZoomDown) modalZoomDown.disabled = z <= 100;
    if (modalZoomUp) modalZoomUp.disabled = z >= 200;

    if (tutZoomLabel) tutZoomLabel.textContent = z + "%";
    if (tutZoomDown) tutZoomDown.disabled = z <= 100;
    if (tutZoomUp) tutZoomUp.disabled = z >= 200;
  }

  function stopSpeech(silent) {
    if (window.NAVIGATOR_SPEECH && typeof window.NAVIGATOR_SPEECH.stopSpeaking === "function") {
      window.NAVIGATOR_SPEECH.stopSpeaking(Boolean(silent));
    } else if ("speechSynthesis" in window && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speakPopupText(text) {
    if (!text) return;
    if (window.NAVIGATOR_SPEECH && typeof window.NAVIGATOR_SPEECH.speakText === "function") {
      window.NAVIGATOR_SPEECH.speakText(text);
      return;
    }
    // Fallback if accessibility.js has not loaded yet
    stopSpeech(true);
    if ("speechSynthesis" in window && typeof window.SpeechSynthesisUtterance !== "undefined") {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = getLang() === "fr" ? "fr-CA" : "en-CA";
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    }
  }

  function switchLanguageAnywhere(targetLang) {
    stopSpeech(true);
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
        body: "Use '+25%' at the top to enlarge text up to 200%, or tap 'Tap Section to Read' and click any rule card to listen aloud and stop audio anytime."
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
        body: "Utilisez « +25 % » pour agrandir le texte jusqu'à 200 %, ou touchez « Choisir quoi lire » puis une carte pour l'écouter et arrêter l'audio à tout moment."
      },
      {
        title: "Étape 4 sur 4 : 100 % confidentiel sur votre téléphone",
        body: "Aucune recherche n'est envoyée à un serveur ni enregistrée. Dès que vous fermez l'onglet, tout disparaît."
      }
    ]
  };

  function buildModalA11yBarHtml(lang, prefix, readLabel) {
    var z = getCurrentZoom();
    var switchLabel = lang === "fr" ? "English (EN)" : "Français (FR)";
    var stopLabel = lang === "fr" ? "⏹ Arrêter" : "⏹ Stop";
    return [
      '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;margin-bottom:12px;">',
      '  <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">',
      '    <button type="button" id="' + prefix + '-zoom-down" style="padding:5px 9px;border-radius:6px;border:1px solid #94a3b8;background:#ffffff;color:#0f172a;font-weight:700;cursor:pointer;font-size:0.85rem;" aria-label="Decrease text size">🔍 −</button>',
      '    <span id="' + prefix + '-zoom-label" style="font-weight:700;font-size:0.85rem;min-width:42px;text-align:center;">' + z + '%</span>',
      '    <button type="button" id="' + prefix + '-zoom-up" style="padding:5px 9px;border-radius:6px;border:1px solid #94a3b8;background:#ffffff;color:#0f172a;font-weight:700;cursor:pointer;font-size:0.85rem;" aria-label="Increase text size">🔍 +</button>',
      '    <button type="button" id="' + prefix + '-read-btn" style="padding:5px 10px;border-radius:6px;border:1px solid #0f4c81;background:#eff6ff;color:#0f4c81;font-weight:700;cursor:pointer;font-size:0.85rem;">' + readLabel + '</button>',
      '    <button type="button" id="' + prefix + '-stop-btn" style="padding:5px 10px;border-radius:6px;border:1px solid #991b1b;background:#b91c1c;color:#ffffff;font-weight:700;cursor:pointer;font-size:0.85rem;">' + stopLabel + '</button>',
      '  </div>',
      '  <button type="button" id="' + prefix + '-lang-switch" style="padding:5px 10px;border-radius:6px;border:1px solid #0f4c81;background:#ffffff;color:#0f4c81;font-weight:700;cursor:pointer;font-size:0.85rem;">' + switchLabel + '</button>',
      '</div>'
    ].join("");
  }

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
      '<div style="background:#ffffff;color:#0f172a;max-width:500px;width:100%;max-height:90vh;overflow-y:auto;border-radius:14px;padding:20px;box-shadow:0 12px 30px rgba(0,0,0,0.28);border:1px solid #cbd5e1;">',
      htmlContent,
      "</div>"
    ].join("");
  }

  function closeModal() {
    stopSpeech(true);
    var overlay = document.getElementById("nav-tutorial-overlay");
    if (overlay) overlay.remove();
  }

  function showTutorialStep(index) {
    stopSpeech(true);
    var lang = getLang();
    var steps = TUTORIAL_STEPS[lang];
    stepIdx = Math.max(0, Math.min(steps.length - 1, index));
    var current = steps[stepIdx];
    var isLast = stepIdx === steps.length - 1;
    var switchTarget = lang === "fr" ? "en" : "fr";
    var readLabel = lang === "fr" ? "🔊 Lire l'étape" : "🔊 Read Step";

    renderModal([
      buildModalA11yBarHtml(lang, "tut", readLabel),
      '<h3 style="margin:0 0 8px 0;color:#0f4c81;font-size:1.12rem;">' + current.title + "</h3>",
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

    syncAllZoomIndicators();

    document.getElementById("tut-zoom-down").onclick = function () { adjustZoom(-25); };
    document.getElementById("tut-zoom-up").onclick = function () { adjustZoom(25); };
    document.getElementById("tut-read-btn").onclick = function () {
      speakPopupText(current.title + ". " + current.body);
    };
    document.getElementById("tut-stop-btn").onclick = function () { stopSpeech(false); };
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
    stopSpeech(true);
    var lang = getLang();
    var switchTarget = lang === "fr" ? "en" : "fr";
    var readLabel = lang === "fr" ? "🔊 Lire" : "🔊 Read";
    var promptTitle = lang === "fr" ? "Voulez-vous voir le tutoriel rapide ?" : "Would you like a quick tutorial?";
    var promptBody =
      lang === "fr"
        ? "Découvrez en 30 secondes comment rechercher vos droits, agrandir le texte jusqu'à 200 % et écouter les règles à voix haute."
        : "Take a 30-second tour of how to look up renting rules, zoom text up to 200%, and tap any section to listen aloud.";

    renderModal([
      buildModalA11yBarHtml(lang, "tut", readLabel),
      '<h3 style="margin:0 0 8px 0;color:#0f4c81;font-size:1.12rem;">' + promptTitle + "</h3>",
      '<p style="line-height:1.55;margin-bottom:18px;">' + promptBody + "</p>",
      '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">',
      '<button type="button" id="tut-skip-btn" class="a11y-btn" style="padding:9px 14px;border-radius:8px;cursor:pointer;">' +
        (lang === "fr" ? "Non, continuer" : "No, Skip to App") +
        "</button>",
      '<button type="button" id="tut-start-btn" style="background:#0f4c81;color:#ffffff;border:none;font-weight:600;padding:10px 16px;border-radius:8px;cursor:pointer;">' +
        (lang === "fr" ? "Oui, voir le tutoriel" : "Yes, Show Tutorial") +
        "</button>",
      "</div>"
    ].join(""));

    syncAllZoomIndicators();

    document.getElementById("tut-zoom-down").onclick = function () { adjustZoom(-25); };
    document.getElementById("tut-zoom-up").onclick = function () { adjustZoom(25); };
    document.getElementById("tut-read-btn").onclick = function () {
      speakPopupText(promptTitle + ". " + promptBody);
    };
    document.getElementById("tut-stop-btn").onclick = function () { stopSpeech(false); };
    document.getElementById("tut-lang-switch").onclick = function () {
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

  function getWelcomeDisclaimerText() {
    var modalTitle = document.querySelector('[data-i18n="modalTitle"]');
    var modalBody = document.querySelector('[data-i18n="modalBody"]');
    var t = modalTitle ? modalTitle.textContent.trim() : "";
    var b = modalBody ? modalBody.textContent.trim() : "";
    return (t ? t + ". " : "") + b;
  }

  function updateWelcomeDisclaimerLanguage() {
    var isFr = getLang() === "fr";
    var switchBtn = document.getElementById("modal-disclaimer-lang-switch");
    var readBtn = document.getElementById("modal-read-disclaimer");
    var stopBtn = document.getElementById("modal-stop-disclaimer");
    var modalTutLink = document.getElementById("modal-disclaimer-tutorial-link");

    if (switchBtn) {
      switchBtn.textContent = isFr ? "Switch to English (EN)" : "Passer en français (FR)";
    }
    if (readBtn) {
      readBtn.textContent = isFr ? "🔊 Lire l'avis" : "🔊 Read Disclaimer";
    }
    if (stopBtn) {
      stopBtn.textContent = isFr ? "⏹ Arrêter" : "⏹ Stop";
    }
    if (modalTutLink) {
      modalTutLink.textContent = isFr ? "? Tutoriel" : "? Tutorial";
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

  function mountWelcomeDisclaimerControls() {
    var modalTitle = document.querySelector('[data-i18n="modalTitle"]');
    var modalBody = document.querySelector('[data-i18n="modalBody"]');
    var modalContainer = (modalTitle && modalTitle.parentElement) || (modalBody && modalBody.parentElement);
    if (!modalContainer || document.getElementById("modal-a11y-strip")) return;

    var isFr = getLang() === "fr";
    var z = getCurrentZoom();

    var strip = document.createElement("div");
    strip.id = "modal-a11y-strip";
    strip.setAttribute("role", "region");
    strip.setAttribute("aria-label", "Disclaimer Accessibility and Language Controls");
    strip.style.cssText =
      "display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;margin-bottom:12px;";

    strip.innerHTML = [
      '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">',
      '  <button type="button" id="modal-zoom-down" style="padding:5px 9px;border-radius:6px;border:1px solid #94a3b8;background:#ffffff;color:#0f172a;font-weight:700;cursor:pointer;font-size:0.85rem;" aria-label="Decrease disclaimer text size">🔍 −</button>',
      '  <span id="modal-zoom-label" style="font-weight:700;font-size:0.85rem;min-width:42px;text-align:center;">' + z + '%</span>',
      '  <button type="button" id="modal-zoom-up" style="padding:5px 9px;border-radius:6px;border:1px solid #94a3b8;background:#ffffff;color:#0f172a;font-weight:700;cursor:pointer;font-size:0.85rem;" aria-label="Increase disclaimer text size">🔍 +</button>',
      '  <button type="button" id="modal-read-disclaimer" style="padding:5px 10px;border-radius:6px;border:1px solid #0f4c81;background:#eff6ff;color:#0f4c81;font-weight:700;cursor:pointer;font-size:0.85rem;">' +
        (isFr ? "🔊 Lire l'avis" : "🔊 Read Disclaimer") +
      '</button>',
      '  <button type="button" id="modal-stop-disclaimer" style="padding:5px 10px;border-radius:6px;border:1px solid #991b1b;background:#b91c1c;color:#ffffff;font-weight:700;cursor:pointer;font-size:0.85rem;">' +
        (isFr ? "⏹ Arrêter" : "⏹ Stop") +
      '</button>',
      '</div>',
      '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">',
      '  <button type="button" id="modal-disclaimer-lang-switch" style="padding:5px 10px;border-radius:6px;border:1px solid #0f4c81;background:#ffffff;color:#0f4c81;font-weight:700;cursor:pointer;font-size:0.85rem;">' +
        (isFr ? "Switch to English (EN)" : "Passer en français (FR)") +
      '</button>',
      '  <button type="button" id="modal-disclaimer-tutorial-link" style="padding:5px 10px;border-radius:6px;border:1px solid #0f4c81;background:#f8fafc;color:#0f4c81;font-weight:600;cursor:pointer;font-size:0.85rem;">' +
        (isFr ? "? Tutoriel" : "? Tutorial") +
      '</button>',
      '</div>'
    ].join("");

    modalContainer.insertBefore(strip, modalContainer.firstChild);

    document.getElementById("modal-zoom-down").addEventListener("click", function (e) {
      e.preventDefault();
      adjustZoom(-25);
    });

    document.getElementById("modal-zoom-up").addEventListener("click", function (e) {
      e.preventDefault();
      adjustZoom(25);
    });

    document.getElementById("modal-read-disclaimer").addEventListener("click", function (e) {
      e.preventDefault();
      speakPopupText(getWelcomeDisclaimerText());
    });

    document.getElementById("modal-stop-disclaimer").addEventListener("click", function (e) {
      e.preventDefault();
      stopSpeech(false);
    });

    document.getElementById("modal-disclaimer-lang-switch").addEventListener("click", function (e) {
      e.preventDefault();
      var nextLang = getLang() === "fr" ? "en" : "fr";
      switchLanguageAnywhere(nextLang);
    });

    document.getElementById("modal-disclaimer-tutorial-link").addEventListener("click", function (e) {
      e.preventDefault();
      showTutorialStep(0);
    });

    syncAllZoomIndicators();
  }

  function initTutorialHooks() {
    // 1. Add '? Tutorial' button inside the top legal disclaimer notice on the main screen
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

    // 2. Mount the Pocket Accessibility Strip (🔍 -, 🔍 +, 🔊 Read, ⏹ Stop, FR/EN, ? Tutorial) on the Welcome Disclaimer
    mountWelcomeDisclaimerControls();

    // 3. Stop disclaimer speech if user clicks 'No — Go to Official Authority'
    var noBtn = document.querySelector('[data-i18n="modalNoBtn"]');
    if (noBtn && noBtn.getAttribute("data-a11y-stop-hooked") !== "true") {
      noBtn.setAttribute("data-a11y-stop-hooked", "true");
      noBtn.addEventListener("click", function () {
        stopSpeech(true);
      });
    }

    // 4. When the user clicks 'Yes, I Understand' / 'Oui, je comprends', stop disclaimer speech and ask if they want the tutorial
    var yesBtn =
      document.querySelector('[data-i18n="modalYesBtn"]') ||
      document.getElementById("disclaimer-yes") ||
      document.getElementById("gate-yes");
    if (yesBtn && yesBtn.getAttribute("data-tutorial-hooked") !== "true") {
      yesBtn.setAttribute("data-tutorial-hooked", "true");
      yesBtn.addEventListener("click", function () {
        stopSpeech(true);
        setTimeout(askOptionalTutorialAfterDisclaimer, 120);
      });
    }

    window.addEventListener("navigator:languagechange", function () {
      updateWelcomeDisclaimerLanguage();
      updateTutorialLinksLanguage();
    });

    window.addEventListener("navigator:zoomchange", function (e) {
      syncAllZoomIndicators(e && e.detail ? e.detail.zoom : getCurrentZoom());
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTutorialHooks);
  } else {
    initTutorialHooks();
  }
})();
