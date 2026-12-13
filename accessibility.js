/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — ACCESSIBILITY MODULE (accessibility.js)
   Features: 25% Text Zoom (100% to 200%) + Tap-to-Read Start/Stop Speech
   Zero-Data Client-Side Only (No Cookies, No LocalStorage)
   ========================================================================== */
(function () {
  "use strict";

  var zoomPercent = 100;
  var tapToReadActive = false;
  var activeHighlightEl = null;

  function getLang() {
    if (typeof window.getNavigatorLanguage === "function") {
      return window.getNavigatorLanguage() === "fr" ? "fr" : "en";
    }
    return document.documentElement.lang === "fr" ? "fr" : "en";
  }

  function injectAccessibilityStyles() {
    if (document.getElementById("a11y-module-styles")) return;
    var style = document.createElement("style");
    style.id = "a11y-module-styles";
    style.textContent = [
      ".a11y-toolbar {",
      "  display: flex;",
      "  flex-wrap: wrap;",
      "  gap: 8px;",
      "  align-items: center;",
      "  background: #ffffff;",
      "  border: 1px solid #cbd5e1;",
      "  border-radius: 10px;",
      "  padding: 10px 14px;",
      "  margin-bottom: 14px;",
      "}",
      ".a11y-btn {",
      "  background: #f1f5f9;",
      "  color: #0f172a;",
      "  border: 1px solid #94a3b8;",
      "  border-radius: 8px;",
      "  padding: 8px 12px;",
      "  font-size: 0.92rem;",
      "  font-weight: 600;",
      "  cursor: pointer;",
      "}",
      ".a11y-btn:hover { background: #e2e8f0; }",
      ".a11y-btn:disabled { opacity: 0.5; cursor: not-allowed; }",
      ".a11y-btn.active-audio { background: #0f4c81; color: #ffffff; border-color: #0f4c81; }",
      ".a11y-btn.stop-audio { background: #b91c1c; color: #ffffff; border-color: #991b1b; }",
      ".tts-speaking-highlight {",
      "  outline: 3px solid #2563eb !important;",
      "  background-color: #eff6ff !important;",
      "  transition: outline 0.15s ease;",
      "}",
      "body.tap-to-read-mode .result-card,",
      "body.tap-to-read-mode .top-legal-notice,",
      "body.tap-to-read-mode .privacy-banner,",
      "body.tap-to-read-mode .card {",
      "  cursor: pointer;",
      "  border: 2px dashed #2563eb;",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function updateToolbarLabels() {
    var isFr = getLang() === "fr";
    var zoomLabel = document.getElementById("a11y-zoom-label");
    var zoomUpBtn = document.getElementById("a11y-zoom-up");
    var zoomResetBtn = document.getElementById("a11y-zoom-reset");
    var readStartBtn = document.getElementById("a11y-read-start");
    var tapReadBtn = document.getElementById("a11y-tap-read");
    var readStopBtn = document.getElementById("a11y-read-stop");
    var tutBtn = document.getElementById("a11y-open-tutorial");

    if (zoomLabel) zoomLabel.textContent = (isFr ? "Taille : " : "Text: ") + zoomPercent + "%";
    if (zoomUpBtn) {
      zoomUpBtn.textContent = isFr ? "+25 % Taille" : "+25% Size";
      zoomUpBtn.disabled = zoomPercent >= 200;
    }
    if (zoomResetBtn) zoomResetBtn.textContent = isFr ? "Réinitialiser 100 %" : "Reset 100%";
    if (readStartBtn) readStartBtn.textContent = isFr ? "▶ Lire les résultats" : "▶ Read Results";
    if (tapReadBtn) {
      tapReadBtn.classList.toggle("active-audio", tapToReadActive);
      tapReadBtn.textContent = isFr
        ? (tapToReadActive ? "👆 Appuyez sur une carte (Actif)" : "👆 Choisir quoi lire")
        : (tapToReadActive ? "👆 Tap Any Section (On)" : "👆 Tap Section to Read");
    }
    if (readStopBtn) readStopBtn.textContent = isFr ? "⏹ Arrêter l'audio" : "⏹ Stop Audio";
    if (tutBtn) tutBtn.textContent = isFr ? "? Tutoriel" : "? Tutorial";
  }

  function applyZoom() {
    document.documentElement.style.fontSize = zoomPercent + "%";
    updateToolbarLabels();
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (activeHighlightEl) {
      activeHighlightEl.classList.remove("tts-speaking-highlight");
      activeHighlightEl = null;
    }
  }

  function speakElement(el) {
    if (!("speechSynthesis" in window) || !el) return;
    stopSpeaking();

    var text = (el.innerText || el.textContent || "").trim();
    if (!text) return;

    activeHighlightEl = el;
    el.classList.add("tts-speaking-highlight");

    var utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getLang() === "fr" ? "fr-CA" : "en-CA";
    utterance.rate = 0.96;

    utterance.onend = function () {
      if (activeHighlightEl) {
        activeHighlightEl.classList.remove("tts-speaking-highlight");
        activeHighlightEl = null;
      }
    };
    utterance.onerror = function () {
      stopSpeaking();
    };

    window.speechSynthesis.speak(utterance);
  }

  function toggleTapToRead() {
    tapToReadActive = !tapToReadActive;
    document.body.classList.toggle("tap-to-read-mode", tapToReadActive);
    updateToolbarLabels();
  }

  function mountAccessibilityBar() {
    if (document.getElementById("a11y-toolbar")) return;
    injectAccessibilityStyles();

    var container = document.querySelector(".container") || document.body;
    var bar = document.createElement("div");
    bar.id = "a11y-toolbar";
    bar.className = "a11y-toolbar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Accessibility and Audio Controls");

    bar.innerHTML = [
      '<span id="a11y-zoom-label" style="font-weight:700;font-size:0.92rem;">Text: 100%</span>',
      '<button type="button" id="a11y-zoom-up" class="a11y-btn">+25% Size</button>',
      '<button type="button" id="a11y-zoom-reset" class="a11y-btn">Reset 100%</button>',
      '<button type="button" id="a11y-read-start" class="a11y-btn">▶ Read Results</button>',
      '<button type="button" id="a11y-tap-read" class="a11y-btn">👆 Tap Section to Read</button>',
      '<button type="button" id="a11y-read-stop" class="a11y-btn stop-audio">⏹ Stop Audio</button>',
      '<button type="button" id="a11y-open-tutorial" class="a11y-btn">? Tutorial</button>'
    ].join("");

    container.insertBefore(bar, container.firstChild);

    document.getElementById("a11y-zoom-up").addEventListener("click", function () {
      if (zoomPercent < 200) {
        zoomPercent = Math.min(200, zoomPercent + 25);
        applyZoom();
      }
    });

    document.getElementById("a11y-zoom-reset").addEventListener("click", function () {
      zoomPercent = 100;
      applyZoom();
    });

    document.getElementById("a11y-read-start").addEventListener("click", function () {
      var target =
        document.getElementById("results-list") ||
        document.querySelector(".results-panel.active") ||
        document.querySelector(".card");
      speakElement(target);
    });

    document.getElementById("a11y-tap-read").addEventListener("click", toggleTapToRead);
    document.getElementById("a11y-read-stop").addEventListener("click", stopSpeaking);

    document.getElementById("a11y-open-tutorial").addEventListener("click", function () {
      if (typeof window.openNavigatorTutorial === "function") {
        window.openNavigatorTutorial();
      }
    });

    document.addEventListener("click", function (e) {
      if (!tapToReadActive) return;
      if (e.target.closest("#a11y-toolbar")) return;
      var readableBlock = e.target.closest(
        ".result-card, .top-legal-notice, .privacy-banner, .card"
      );
      if (readableBlock) {
        e.preventDefault();
        speakElement(readableBlock);
      }
    });

    window.addEventListener("navigator:languagechange", updateToolbarLabels);
    updateToolbarLabels();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAccessibilityBar);
  } else {
    mountAccessibilityBar();
  }
})();
