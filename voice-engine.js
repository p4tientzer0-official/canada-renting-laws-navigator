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

  function setStatus(message) {
    const statusEl = document.getElementById("voice-status");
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

  function stopSpeaking() {
    speechRunId += 1;
    clearResumeTimer();
    if (synthesis) {
      try {
        synthesis.cancel();
      } catch (_err) {
        // Ignore browser cancel edge cases
      }
    }
  }

  function pickBestVoice(voices) {
    if (!Array.isArray(voices) || voices.length === 0) return null;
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

  function speakText(text) {
    if (!text || !text.trim()) {
      setStatus("Nothing to read aloud yet.");
      return;
    }
    if (!synthesis || typeof window.SpeechSynthesisUtterance === "undefined") {
      setStatus("Error code: unsupported-browser — Read-aloud is not supported in this browser.");
      return;
    }

    const wasBusy = Boolean(synthesis.speaking || synthesis.pending);
    stopSpeaking();
    if (window.P4ZAbout && typeof window.P4ZAbout.stopJingle === "function") {
      window.P4ZAbout.stopJingle();
    }

    const currentRun = speechRunId;
    const chunks = splitIntoChunks(text, 180);
    if (chunks.length === 0) {
      setStatus("Nothing to read aloud yet.");
      return;
    }

    const voices = refreshVoices();
    const preferredVoice = pickBestVoice(voices);
    let useFallbackDefaultVoice = false;
    let index = 0;

    function speakNextChunk() {
      if (currentRun !== speechRunId) return;

      if (index >= chunks.length) {
        clearResumeTimer();
        setStatus("Finished reading aloud.");
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.rate = 0.98;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      if (!useFallbackDefaultVoice && preferredVoice) {
        utterance.voice = preferredVoice;
        utterance.lang = preferredVoice.lang || "en-US";
      } else {
        utterance.lang = "en-US";
      }

      utterance.onstart = () => {
        if (currentRun !== speechRunId) return;
        setStatus(
          chunks.length > 1
            ? `Reading answer aloud (${index + 1}/${chunks.length})...`
            : "Reading answer aloud..."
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

        // Retry once using the device's default TTS voice if the specific voice/locale failed
        if (!useFallbackDefaultVoice && index === 0) {
          useFallbackDefaultVoice = true;
          try {
            synthesis.cancel();
          } catch (_e) {}
          setTimeout(speakNextChunk, 60);
          return;
        }

        clearResumeTimer();
        setStatus(
          `Could not play audio (Error code: ${errCode}); check media volume or phone Text-to-Speech settings.`
        );
      };

      try {
        synthesis.speak(utterance);
      } catch (err) {
        clearResumeTimer();
        const msg = err && err.name ? err.name : "start-failed";
        window.__VOICE_LAST_ERROR__ = msg;
        setStatus(`Could not start audio playback (Error code: ${msg}).`);
      }
    }

    // Keep Android/desktop Chromium speech engine awake across multi-chunk playback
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

    if (wasBusy) {
      setTimeout(speakNextChunk, 50);
    } else {
      speakNextChunk();
    }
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
    recognition.lang = "en-CA";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    const startingText = textarea && textarea.value ? textarea.value.trim() : "";

    recognition.onstart = () => {
      isListening = true;
      updateMicButton(true);
      setStatus("Listening... speak clearly in English.");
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

        if (
          resultsList &&
          resultsList.innerText.trim() &&
          resultsList.closest(".results-panel")?.classList.contains("active")
        ) {
          speakText(resultsList.innerText);
        } else if (clarifyPanel && clarifyPanel.classList.contains("active")) {
          speakText(clarifyPanel.innerText);
        } else if (scenarioInput && scenarioInput.value.trim()) {
          speakText(scenarioInput.value);
        } else {
          setStatus("Type or speak a scenario first, or tap 'Check My Rights'.");
        }
      });
    }

    if (!SpeechRecognitionCtor) {
      setStatus("Typing mode ready (Browser voice dictation unavailable here).");
    }
  }

  window.APP_CHUNKS.voiceEngine = true;
  window.ONTARIO_NAVIGATOR_VOICE = {
    speakText,
    stopSpeaking,
    toggleDictation,
    isSupported: Boolean(SpeechRecognitionCtor || synthesis)
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindVoiceControls);
  } else {
    bindVoiceControls();
  }
})();
