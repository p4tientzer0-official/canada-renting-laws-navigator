/* =====================================================================
   CHUNK 2: VOICE ENGINE (Speech-to-Text Input & Read-Aloud Output)
   Handles browser microphone dictation (SpeechRecognition / webkitSpeechRecognition)
   and Android-Chrome-safe chunked text-to-speech playback (window.speechSynthesis).
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};

  const SpeechRecognitionCtor =
    window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const synthesis = window.speechSynthesis || null;

  let recognition = null;
  let isListening = false;
  let cachedVoices = [];
  let speechRunId = 0;
  let resumeTimer = null;
  let activeSectionId = null;
  let activeSectionLabel = "";

  function detectLang() {
    const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.startsWith("fr")) return "fr";
    const langBtn = document.getElementById("lang-toggle") || document.getElementById("btn-lang");
    if (langBtn && /english|en\b/i.test(langBtn.textContent || "")) {
      return "fr";
    }
    return "en";
  }

  function setStatus(message, customStatusEl) {
    const statusEl = customStatusEl || document.getElementById("voice-status");
    if (statusEl) {
      statusEl.textContent = message;
    }
  }

  function updateMicButton(listening) {
    const micBtn = document.getElementById("btn-mic");
    if (!micBtn) return;
    micBtn.classList.toggle("listening", listening);
    micBtn.setAttribute("aria-pressed", listening ? "true" : "false");
    const labelSpan = micBtn.querySelector("span");
    if (labelSpan) {
      labelSpan.textContent = listening ? "Listening... Tap to Stop" : "Tap to Speak";
    }
  }

  function refreshVoices() {
    if (!synthesis || typeof synthesis.getVoices !== "function") return [];
    const list = synthesis.getVoices() || [];
    if (list.length > 0) {
      cachedVoices = list;
    }
    return cachedVoices;
  }

  if (synthesis) {
    refreshVoices();
    if (typeof synthesis.addEventListener === "function") {
      synthesis.addEventListener("voiceschanged", refreshVoices);
    } else {
      synthesis.onvoiceschanged = refreshVoices;
    }
  }

  function clearResumeTimer() {
    if (resumeTimer) {
      clearInterval(resumeTimer);
      resumeTimer = null;
    }
  }

  function isSpeaking() {
    if (!synthesis) return false;
    return Boolean(synthesis.speaking || synthesis.pending);
  }

  function stopSpeaking(customStatusEl) {
    speechRunId += 1;
    clearResumeTimer();
    activeSectionId = null;
    activeSectionLabel = "";
    if (synthesis) {
      try {
        synthesis.cancel();
      } catch (_err) {
        // Ignore browser cancel edge cases
      }
    }
    if (customStatusEl) {
      setStatus(detectLang() === "fr" ? "Lecture arrêtée." : "Audio stopped.", customStatusEl);
    }
  }

  function pickBestVoice(voices, lang) {
    if (!Array.isArray(voices) || voices.length === 0) return null;
    if (lang === "fr") {
      return (
        voices.find((v) => v.lang === "fr-CA" && v.localService) ||
        voices.find((v) => v.lang === "fr-FR" && v.localService) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("fr") && v.localService) ||
        voices.find((v) => v.lang === "fr-CA") ||
        voices.find((v) => v.lang === "fr-FR") ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("fr")) ||
        null
      );
    }
    return (
      voices.find((v) => v.lang === "en-CA" && v.localService) ||
      voices.find((v) => v.lang === "en-US" && v.localService) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en") && v.localService) ||
      voices.find((v) => v.lang === "en-CA") ||
      voices.find((v) => v.lang === "en-US") ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
      null
    );
  }

  function splitIntoChunks(rawText, maxLen) {
    const limit = maxLen || 180;
    const normalized = String(rawText || "")
      .replace(/\r?\n+/g, ". ")
      .replace(/\s+/g, " ")
      .replace(/\.\s*\./g, ".")
      .trim();

    if (!normalized) return [];

    const sentences = normalized.split(/(?<=[.!?;:])\s+/);
    const chunks = [];

    for (let i = 0; i < sentences.length; i += 1) {
      let part = sentences[i].trim();
      if (!part) continue;

      while (part.length > limit) {
        let cut = part.lastIndexOf(", ", limit);
        if (cut < 40) cut = part.lastIndexOf(" ", limit);
        if (cut < 40) cut = limit;
        chunks.push(part.slice(0, cut).trim());
        part = part.slice(cut).replace(/^,\s*/, "").trim();
      }

      if (part) {
        chunks.push(part);
      }
    }

    return chunks;
  }

  function buildInterruptPrompt(currentLabel, nextLabel, lang) {
    if (lang === "fr") {
      const fromText = currentLabel ? `« ${currentLabel} »` : "une autre section";
      const toText = nextLabel ? `« ${nextLabel} »` : "cette section";
      return `Lecture en cours (${fromText}). Voulez-vous arrêter ce que vous écoutiez et commencer la lecture de ${toText} ?`;
    }
    const fromText = currentLabel ? `"${currentLabel}"` : "another section";
    const toText = nextLabel ? `"${nextLabel}"` : "this section";
    return `Currently reading ${fromText} aloud. Do you want to stop what you were listening to and start listening to ${toText} instead?`;
  }

  function speakText(text, options) {
    const opts = options && typeof options === "object" ? options : {};
    const lang = opts.lang || detectLang();
    const sectionId = opts.sectionId || "default-section";
    const sectionLabel =
      opts.sectionLabel ||
      (lang === "fr" ? "Règles de location" : "Renting Rules & Results");
    const statusEl = opts.statusEl || null;
    const promptOnConflict = opts.promptOnConflict !== false;

    if (!text || !text.trim()) {
      setStatus(
        lang === "fr" ? "Rien à lire à voix haute pour le moment." : "Nothing to read aloud yet.",
        statusEl
      );
      return false;
    }
    if (!synthesis || typeof window.SpeechSynthesisUtterance === "undefined") {
      setStatus(
        "Error code: unsupported-browser — Read-aloud is not supported in this browser.",
        statusEl
      );
      return false;
    }

    const currentlyBusy = isSpeaking();
    const isDifferentSection =
      currentlyBusy && activeSectionId && activeSectionId !== sectionId;

    if (isDifferentSection && promptOnConflict) {
      const shouldSwitch = window.confirm(
        buildInterruptPrompt(activeSectionLabel, sectionLabel, lang)
      );
      if (!shouldSwitch) {
        return false;
      }
    }

    stopSpeaking();
    if (window.P4ZAbout && typeof window.P4ZAbout.stopJingle === "function") {
      window.P4ZAbout.stopJingle();
    }

    activeSectionId = sectionId;
    activeSectionLabel = sectionLabel;

    const currentRun = speechRunId;
    const chunks = splitIntoChunks(text, 180);
    if (chunks.length === 0) {
      activeSectionId = null;
      activeSectionLabel = "";
      setStatus(
        lang === "fr" ? "Rien à lire à voix haute pour le moment." : "Nothing to read aloud yet.",
        statusEl
      );
      return false;
    }

    const voices = refreshVoices();
    const preferredVoice = pickBestVoice(voices, lang);
    let useFallbackDefaultVoice = false;
    let index = 0;

    function speakNextChunk() {
      if (currentRun !== speechRunId) return;

      if (index >= chunks.length) {
        clearResumeTimer();
        activeSectionId = null;
        activeSectionLabel = "";
        setStatus(
          lang === "fr" ? "Lecture à voix haute terminée." : "Finished reading aloud.",
          statusEl
        );
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.rate = 0.98;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      if (!useFallbackDefaultVoice && preferredVoice) {
        utterance.voice = preferredVoice;
        utterance.lang = preferredVoice.lang || (lang === "fr" ? "fr-CA" : "en-US");
      } else {
        utterance.lang = lang === "fr" ? "fr-CA" : "en-US";
      }

      utterance.onstart = () => {
        if (currentRun !== speechRunId) return;
        const prefix =
          lang === "fr" ? `Lecture : ${sectionLabel}` : `Reading ${sectionLabel}`;
        setStatus(
          chunks.length > 1
            ? `${prefix} (${index + 1}/${chunks.length})...`
            : `${prefix}...`,
          statusEl
        );
      };

      utterance.onend = () => {
        if (currentRun !== speechRunId) return;
        index += 1;
        speakNextChunk();
      };

      utterance.onerror = (event) => {
        if (currentRun !== speechRunId) return;
        const errCode = event && event.error ? event.error : "unknown";
        window.__VOICE_LAST_ERROR__ = errCode;

        if (errCode === "interrupted" || errCode === "canceled") {
          return;
        }

        if (!useFallbackDefaultVoice && index === 0) {
          useFallbackDefaultVoice = true;
          try {
            synthesis.cancel();
          } catch (_e) {}
          setTimeout(speakNextChunk, 60);
          return;
        }

        clearResumeTimer();
        activeSectionId = null;
        activeSectionLabel = "";
        setStatus(
          `Could not play audio (Error code: ${errCode}); check media volume or phone Text-to-Speech settings.`,
          statusEl
        );
      };

      try {
        synthesis.speak(utterance);
      } catch (err) {
        clearResumeTimer();
        activeSectionId = null;
        activeSectionLabel = "";
        const msg = err && err.name ? err.name : "start-failed";
        window.__VOICE_LAST_ERROR__ = msg;
        setStatus(`Could not start audio playback (Error code: ${msg}).`, statusEl);
      }
    }

    resumeTimer = setInterval(() => {
      if (currentRun !== speechRunId) {
        clearResumeTimer();
        return;
      }
      if (synthesis.paused) {
        try {
          synthesis.resume();
        } catch (_e) {}
      }
    }, 3000);

    if (currentlyBusy) {
      setTimeout(speakNextChunk, 60);
    } else {
      speakNextChunk();
    }
    return true;
  }

  function speakSection(text, options) {
    return speakText(text, options);
  }

  function toggleDictation() {
    const textarea = document.getElementById("scenario-input");

    if (!SpeechRecognitionCtor) {
      setStatus("Typing mode ready (Browser voice dictation unavailable here).");
      if (textarea) textarea.focus();
      return;
    }

    if (isListening && recognition) {
      recognition.stop();
      return;
    }

    stopSpeaking();

    recognition = new SpeechRecognitionCtor();
    recognition.lang = detectLang() === "fr" ? "fr-CA" : "en-CA";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    const startingText = textarea && textarea.value ? textarea.value.trim() : "";

    recognition.onstart = () => {
      isListening = true;
      updateMicButton(true);
      setStatus("Listening... speak clearly.");
    };

    recognition.onresult = (event) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      if (textarea) {
        const combined = [startingText, finalTranscript, interimTranscript]
          .filter(Boolean)
          .join(" ")
          .trim();
        textarea.value = combined;
      }

      if (interimTranscript) {
        setStatus(`Hearing: "${interimTranscript.trim()}"`);
      }
    };

    recognition.onerror = (event) => {
      isListening = false;
      updateMicButton(false);
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setStatus("Microphone permission was blocked—allow mic access or type your scenario.");
      } else if (event.error === "no-speech") {
        setStatus("No speech detected. Tap 'Tap to Speak' and try again.");
      } else {
        setStatus(`Voice input notice (${event.error}). You can type your scenario directly.`);
      }
    };

    recognition.onend = () => {
      isListening = false;
      updateMicButton(false);
      setStatus("Voice capture complete. Tap 'Check My Rights' or speak again.");
    };

    try {
      recognition.start();
    } catch (_err) {
      isListening = false;
      updateMicButton(false);
      setStatus("Could not start microphone—please type your scenario below.");
    }
  }

  function bindVoiceControls() {
    const micBtn = document.getElementById("btn-mic");
    const speakBtn = document.getElementById("btn-speak");

    if (micBtn) {
      micBtn.addEventListener("click", toggleDictation);
    }

    if (speakBtn) {
      speakBtn.addEventListener("click", () => {
        const resultsList = document.getElementById("results-list");
        const clarifyPanel = document.getElementById("clarification-panel");
        const scenarioInput = document.getElementById("scenario-input");
        const lang = detectLang();

        if (
          resultsList &&
          resultsList.innerText.trim() &&
          resultsList.closest(".results-panel")?.classList.contains("active")
        ) {
          speakText(resultsList.innerText, {
            sectionId: "rules-results",
            sectionLabel: lang === "fr" ? "Règles de location" : "Renting Rules & Results",
            lang
          });
        } else if (clarifyPanel && clarifyPanel.classList.contains("active")) {
          speakText(clarifyPanel.innerText, {
            sectionId: "clarification-panel",
            sectionLabel: lang === "fr" ? "Questions de précision" : "Clarification Questions",
            lang
          });
        } else if (scenarioInput && scenarioInput.value.trim()) {
          speakText(scenarioInput.value, {
            sectionId: "scenario-input",
            sectionLabel: lang === "fr" ? "Votre situation" : "Your Scenario",
            lang
          });
        } else {
          setStatus("Type or speak a scenario first, or tap 'Check My Rights'.");
        }
      });
    }

    // Delegated support for any section-specific Read / Stop buttons using data attributes
    document.addEventListener("click", (event) => {
      const stopTarget = event.target.closest("[data-voice-stop]");
      if (stopTarget) {
        const statusSel = stopTarget.getAttribute("data-voice-status");
        const statusEl = statusSel ? document.querySelector(statusSel) : null;
        stopSpeaking(statusEl);
        return;
      }

      const readTarget = event.target.closest("[data-voice-read]");
      if (readTarget) {
        const containerSel = readTarget.getAttribute("data-voice-read");
        const container = containerSel ? document.querySelector(containerSel) : null;
        const sectionId = readTarget.getAttribute("data-voice-section-id") || "custom-section";
        const sectionLabel =
          readTarget.getAttribute("data-voice-section-label") || "Selected Section";
        const statusSel = readTarget.getAttribute("data-voice-status");
        const statusEl = statusSel ? document.querySelector(statusSel) : null;
        if (container && container.innerText.trim()) {
          speakText(container.innerText, {
            sectionId,
            sectionLabel,
            statusEl,
            lang: detectLang()
          });
        }
      }
    });

    if (!SpeechRecognitionCtor) {
      setStatus("Typing mode ready (Browser voice dictation unavailable here).");
    }
  }

  window.APP_CHUNKS.voiceEngine = true;
  window.ONTARIO_NAVIGATOR_VOICE = {
    speakText,
    speakSection,
    stopSpeaking,
    isSpeaking,
    getActiveSection: () => ({ id: activeSectionId, label: activeSectionLabel }),
    toggleDictation,
    isSupported: Boolean(SpeechRecognitionCtor || synthesis)
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindVoiceControls);
  } else {
    bindVoiceControls();
  }
})();
