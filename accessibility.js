/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — ACCESSIBILITY & SPEECH KILL-SWITCH MODULE
   Features:
   - Session-Locked Speech Engine (Stops Dead on Tap; Never Skips Paragraphs)
   - Auto-Stop Safeguards (Province Change, New Search, Clear, Tab Hide, Escape)
   - High-Contrast Mode Toggle (◐ Contrast) + 25% Text Zoom (100% to 200%)
   - Tap-to-Read Section Selection + Bilingual EN/FR Voice Auto-Selection
   Zero-Data Client-Side Only (No Cookies, No LocalStorage)
   ========================================================================== */
(function () {
  "use strict";

  var zoomPercent = 100;
  var tapToReadActive = false;
  var highContrastActive = false;
  var activeHighlightEl = null;

  // Global speech session lock: incrementing this immediately invalidates all queued chunks
  var speechSessionId = 0;
  var speechQueue = [];
  var isSpeakingNow = false;

  function getLang() {
    if (typeof window.getNavigatorLanguage === "function") {
      return window.getNavigatorLanguage() === "fr" ? "fr" : "en";
    }
    return document.documentElement.lang === "fr" ? "fr" : "en";
  }

  function setVoiceStatus(msg) {
    var statusEl = document.getElementById("voice-status");
    if (statusEl) {
      statusEl.textContent = msg;
    }
  }

  function clearHighlight() {
    if (activeHighlightEl) {
      activeHighlightEl.classList.remove("tts-speaking-highlight");
      activeHighlightEl = null;
    }
  }

  function stopAllNavigatorSpeech(silent) {
    speechSessionId += 1;
    speechQueue = [];
    isSpeakingNow = false;
    clearHighlight();

    if ("speechSynthesis" in window && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
      // Flush stubborn mobile Firefox / Android TTS sentence buffers
      setTimeout(function () {
        if (!isSpeakingNow && window.speechSynthesis) {
          try { window.speechSynthesis.cancel(); } catch (e) {}
        }
      }, 50);
      setTimeout(function () {
        if (!isSpeakingNow && window.speechSynthesis) {
          try { window.speechSynthesis.cancel(); } catch (e) {}
        }
      }, 150);
    }

    if (!silent) {
      setVoiceStatus(getLang() === "fr" ? "Lecture arrêtée." : "Audio stopped.");
    }
  }

  function splitIntoSpeechChunks(rawText) {
    var cleaned = String(rawText || "")
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+/g, " ")
      .trim();
    if (!cleaned) return [];

    // Split by paragraph breaks first, then split long paragraphs at sentence boundaries
    var paragraphs = cleaned.split(/\n+/);
    var chunks = [];

    for (var i = 0; i < paragraphs.length; i++) {
      var para = paragraphs[i].trim();
      if (!para) continue;

      if (para.length <= 220) {
        chunks.push(para);
      } else {
        var sentences = para.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [para];
        var buffer = "";
        for (var j = 0; j < sentences.length; j++) {
          var s = sentences[j].trim();
          if (!s) continue;
          if ((buffer + " " + s).trim().length <= 220) {
            buffer = (buffer ? buffer + " " : "") + s;
          } else {
            if (buffer) chunks.push(buffer);
            buffer = s;
          }
        }
        if (buffer) chunks.push(buffer);
      }
    }
    return chunks;
  }

  function pickVoiceForLang(lang) {
    if (!("speechSynthesis" in window) || !window.speechSynthesis.getVoices) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var targetPrefix = lang === "fr" ? "fr" : "en";
    var preferredLocale = lang === "fr" ? "fr-CA" : "en-CA";

    return (
      voices.find(function (v) { return v.lang === preferredLocale; }) ||
      voices.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf(targetPrefix) === 0; }) ||
      null
    );
  }

  function playNextChunk(mySession, lang) {
    // Hard abort if Stop was clicked or a newer speech request started
    if (mySession !== speechSessionId) return;

    if (!speechQueue.length) {
      isSpeakingNow = false;
      clearHighlight();
      setVoiceStatus(lang === "fr" ? "Lecture terminée." : "Finished reading aloud.");
      return;
    }

    var nextText = speechQueue.shift();
    var utterance = new SpeechSynthesisUtterance(nextText);
    utterance.lang = lang === "fr" ? "fr-CA" : "en-CA";
    utterance.rate = 0.96;
    utterance.pitch = 1.0;

    var chosenVoice = pickVoiceForLang(lang);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    utterance.onstart = function () {
      if (mySession !== speechSessionId) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
        return;
      }
      isSpeakingNow = true;
      setVoiceStatus(lang === "fr" ? "Lecture à voix haute..." : "Reading aloud...");
    };

    utterance.onend = function () {
      // CRITICAL: If Stop was pressed, mySession !== speechSessionId, so NEVER advance
      if (mySession !== speechSessionId) return;
      setTimeout(function () {
        if (mySession !== speechSessionId) return;
        playNextChunk(mySession, lang);
      }, 35);
    };

    utterance.onerror = function () {
      if (mySession !== speechSessionId) return;
      stopAllNavigatorSpeech(true);
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      stopAllNavigatorSpeech(true);
    }
  }

  function speakText(text, highlightEl) {
    var lang = getLang();
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance === "undefined") {
      setVoiceStatus(
        lang === "fr"
          ? "La lecture vocale n'est pas prise en charge sur ce navigateur."
          : "Read-aloud is not supported in this browser."
      );
      return;
    }

    stopAllNavigatorSpeech(true);

    var chunks = splitIntoSpeechChunks(text);
    if (!chunks.length) {
      setVoiceStatus(lang === "fr" ? "Rien à lire pour le moment." : "Nothing to read aloud yet.");
      return;
    }

    if (highlightEl) {
      activeHighlightEl = highlightEl;
      highlightEl.classList.add("tts-speaking-highlight");
    }

    speechQueue = chunks;
    isSpeakingNow = true;
    var mySession = speechSessionId;
    playNextChunk(mySession, lang);
  }

  function speakElement(el) {
    if (!el) return;
    var text = (el.innerText || el.textContent || "").trim();
    speakText(text, el);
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
      ".a11y-btn.active-contrast { background: #0f172a; color: #ffea00; border-color: #0f172a; }",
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
      "}",
      "/* High-Contrast Mode (Zero-Storage Session Theme) */",
      "body.high-contrast-mode,",
      "body.high-contrast-mode .container,",
      "body.high-contrast-mode header,",
      "body.high-contrast-mode main,",
      "body.high-contrast-mode footer,",
      "body.high-contrast-mode .card,",
      "body.high-contrast-mode .result-card,",
      "body.high-contrast-mode .a11y-toolbar,",
      "body.high-contrast-mode .top-legal-notice,",
      "body.high-contrast-mode .privacy-banner,",
      "body.high-contrast-mode #province-board-banner,",
      "body.high-contrast-mode #modal-a11y-strip,",
      "body.high-contrast-mode #nav-tutorial-overlay > div,",
      "body.high-contrast-mode [role='dialog'] > div {",
      "  background: #000000 !important;",
      "  background-color: #000000 !important;",
      "  color: #ffffff !important;",
      "  border-color: #ffea00 !important;",
      "}",
      "body.high-contrast-mode h1,",
      "body.high-contrast-mode h2,",
      "body.high-contrast-mode h3,",
      "body.high-contrast-mode strong,",
      "body.high-contrast-mode a {",
      "  color: #ffea00 !important;",
      "}",
      "body.high-contrast-mode p,",
      "body.high-contrast-mode li,",
      "body.high-contrast-mode label,",
      "body.high-contrast-mode span {",
      "  color: #ffffff !important;",
      "}",
      "body.high-contrast-mode button,",
      "body.high-contrast-mode .a11y-btn {",
      "  background: #000000 !important;",
      "  color: #ffea00 !important;",
      "  border: 2px solid #ffea00 !important;",
      "}",
      "body.high-contrast-mode button.stop-audio,",
      "body.high-contrast-mode #modal-stop-disclaimer,",
      "body.high-contrast-mode #tut-stop-btn {",
      "  background: #b91c1c !important;",
      "  color: #ffffff !important;",
      "  border: 2px solid #ffea00 !important;",
      "}",
      "body.high-contrast-mode button.active-audio,",
      "body.high-contrast-mode button.active-contrast {",
      "  background: #ffea00 !important;",
      "  color: #000000 !important;",
      "  border: 2px solid #ffffff !important;",
      "}",
      "body.high-contrast-mode input,",
      "body.high-contrast-mode textarea,",
      "body.high-contrast-mode select {",
      "  background: #000000 !important;",
      "  color: #ffffff !important;",
      "  border: 2px solid #ffea00 !important;",
      "}",
      "body.high-contrast-mode .tts-speaking-highlight {",
      "  outline: 4px solid #38bdf8 !important;",
      "  background-color: #0c4a6e !important;",
      "}",
      "body.high-contrast-mode *:focus-visible {",
      "  outline: 3px solid #ffea00 !important;",
      "  outline-offset: 2px !important;",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function updateToolbarLabels() {
    var isFr = getLang() === "fr";
    var zoomLabel = document.getElementById("a11y-zoom-label");
    var zoomDownBtn = document.getElementById("a11y-zoom-down");
    var zoomUpBtn = document.getElementById("a11y-zoom-up");
    var zoomResetBtn = document.getElementById("a11y-zoom-reset");
    var contrastBtn = document.getElementById("a11y-contrast-toggle");
    var readStartBtn = document.getElementById("a11y-read-start");
    var tapReadBtn = document.getElementById("a11y-tap-read");
    var readStopBtn = document.getElementById("a11y-read-stop");
    var tutBtn = document.getElementById("a11y-open-tutorial");

    if (zoomLabel) zoomLabel.textContent = (isFr ? "Taille : " : "Text: ") + zoomPercent + "%";
    if (zoomDownBtn) zoomDownBtn.disabled = zoomPercent <= 100;
    if (zoomUpBtn) {
      zoomUpBtn.textContent = isFr ? "🔍 +25 %" : "🔍 +25%";
      zoomUpBtn.disabled = zoomPercent >= 200;
    }
    if (zoomResetBtn) zoomResetBtn.textContent = isFr ? "100 %" : "Reset 100%";
    if (contrastBtn) {
      contrastBtn.classList.toggle("active-contrast", highContrastActive);
      contrastBtn.setAttribute("aria-pressed", highContrastActive ? "true" : "false");
      contrastBtn.textContent = isFr
        ? (highContrastActive ? "◐ Contraste (Activé)" : "◐ Contraste")
        : (highContrastActive ? "◐ Contrast (On)" : "◐ Contrast");
    }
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

  function setZoomPercent(nextPercent) {
    zoomPercent = Math.max(100, Math.min(200, nextPercent));
    document.documentElement.style.fontSize = zoomPercent + "%";
    updateToolbarLabels();
    try {
      window.dispatchEvent(new CustomEvent("navigator:zoomchange", { detail: { zoom: zoomPercent } }));
    } catch (e) {}
    return zoomPercent;
  }

  function toggleHighContrast() {
    highContrastActive = !highContrastActive;
    document.body.classList.toggle("high-contrast-mode", highContrastActive);
    updateToolbarLabels();
    return highContrastActive;
  }

  function toggleTapToRead() {
    tapToReadActive = !tapToReadActive;
    document.body.classList.toggle("tap-to-read-mode", tapToReadActive);
    updateToolbarLabels();
  }

  function bindMainReadAloudButton() {
    // Route the original 'Read Answer Aloud' (#btn-speak) button through our stoppable session engine
    var speakBtn = document.getElementById("btn-speak");
    if (speakBtn && speakBtn.getAttribute("data-a11y-hooked") !== "true") {
      speakBtn.setAttribute("data-a11y-hooked", "true");
      speakBtn.addEventListener(
        "click",
        function (e) {
          e.stopImmediatePropagation();
          e.preventDefault();
          var resultsList = document.getElementById("results-list");
          var clarifyPanel = document.getElementById("clarification-panel");
          var scenarioInput = document.getElementById("scenario-input");

          if (resultsList && resultsList.innerText.trim()) {
            speakElement(resultsList);
          } else if (clarifyPanel && clarifyPanel.classList.contains("active")) {
            speakElement(clarifyPanel);
          } else if (scenarioInput && scenarioInput.value.trim()) {
            speakText(scenarioInput.value, scenarioInput);
          } else {
            setVoiceStatus(
              getLang() === "fr"
                ? "Entrez une situation ou appuyez sur « Vérifier vos droits » d'abord."
                : "Type or speak a scenario first, or tap 'Check My Rights'."
            );
          }
        },
        true
      );
    }
  }

  function bindAutoStopSafeguards() {
    // 1. Stop speech when changing province/territory
    var provinceSelect = document.getElementById("province-select");
    if (provinceSelect && provinceSelect.getAttribute("data-a11y-stop-bound") !== "true") {
      provinceSelect.setAttribute("data-a11y-stop-bound", "true");
      provinceSelect.addEventListener("change", function () {
        stopAllNavigatorSpeech(true);
      });
    }

    // 2. Stop stale speech when running a new check, clearing, or tapping sample chips
    var resetTriggers = document.querySelectorAll("#btn-analyze, #btn-clear, [data-sample]");
    for (var i = 0; i < resetTriggers.length; i++) {
      if (resetTriggers[i].getAttribute("data-a11y-stop-bound") !== "true") {
        resetTriggers[i].setAttribute("data-a11y-stop-bound", "true");
        resetTriggers[i].addEventListener("click", function () {
          stopAllNavigatorSpeech(true);
        });
      }
    }

    // 3. Stop speech if user hides or leaves the browser tab
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAllNavigatorSpeech(true);
      }
    });
    window.addEventListener("pagehide", function () {
      stopAllNavigatorSpeech(true);
    });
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
      '<button type="button" id="a11y-zoom-down" class="a11y-btn" aria-label="Decrease text size">🔍 −</button>',
      '<button type="button" id="a11y-zoom-up" class="a11y-btn" aria-label="Increase text size">🔍 +25%</button>',
      '<button type="button" id="a11y-zoom-reset" class="a11y-btn">Reset 100%</button>',
      '<button type="button" id="a11y-contrast-toggle" class="a11y-btn" aria-pressed="false">◐ Contrast</button>',
      '<button type="button" id="a11y-read-start" class="a11y-btn">▶ Read Results</button>',
      '<button type="button" id="a11y-tap-read" class="a11y-btn">👆 Tap Section to Read</button>',
      '<button type="button" id="a11y-read-stop" class="a11y-btn stop-audio">⏹ Stop Audio</button>',
      '<button type="button" id="a11y-open-tutorial" class="a11y-btn">? Tutorial</button>'
    ].join("");

    container.insertBefore(bar, container.firstChild);

    document.getElementById("a11y-zoom-down").addEventListener("click", function () {
      setZoomPercent(zoomPercent - 25);
    });

    document.getElementById("a11y-zoom-up").addEventListener("click", function () {
      setZoomPercent(zoomPercent + 25);
    });

    document.getElementById("a11y-zoom-reset").addEventListener("click", function () {
      setZoomPercent(100);
    });

    document.getElementById("a11y-contrast-toggle").addEventListener("click", toggleHighContrast);

    document.getElementById("a11y-read-start").addEventListener("click", function () {
      var target =
        document.getElementById("results-list") ||
        document.querySelector(".results-panel.active") ||
        document.querySelector(".card");
      speakElement(target);
    });

    document.getElementById("a11y-tap-read").addEventListener("click", toggleTapToRead);
    document.getElementById("a11y-read-stop").addEventListener("click", function () {
      stopAllNavigatorSpeech(false);
    });

    document.getElementById("a11y-open-tutorial").addEventListener("click", function () {
      stopAllNavigatorSpeech(true);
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

    // Stop speech immediately on Escape key or language switch
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        stopAllNavigatorSpeech(false);
      }
    });

    window.addEventListener("navigator:languagechange", function () {
      stopAllNavigatorSpeech(true);
      updateToolbarLabels();
    });

    bindMainReadAloudButton();
    bindAutoStopSafeguards();
    updateToolbarLabels();
  }

  // Expose unified Speech, Zoom & Contrast API for tutorial.js and welcome disclaimer
  window.NAVIGATOR_SPEECH = {
    speakText: speakText,
    speakElement: speakElement,
    stopSpeaking: stopAllNavigatorSpeech,
    isSpeaking: function () { return isSpeakingNow; }
  };

  window.NAVIGATOR_A11Y = {
    getZoom: function () { return zoomPercent; },
    setZoom: setZoomPercent,
    stepUp: function () { return setZoomPercent(zoomPercent + 25); },
    stepDown: function () { return setZoomPercent(zoomPercent - 25); },
    reset: function () { return setZoomPercent(100); },
    toggleContrast: toggleHighContrast,
    isHighContrast: function () { return highContrastActive; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAccessibilityBar);
  } else {
    mountAccessibilityBar();
  }
})();
