/* about-copyright.js — Bilingual About, Civic Motto, Audio Jingle Player, Floating Quick-Jump Bar & P4tientZer0 Copyright Footer
 * Zero-Data Privacy Compliant: 100% client-side, no cookies, no localStorage, no external analytics.
 */
(function () {
  "use strict";

  const AUDIO_SRC = "assets/audio/keep-a-roof-jingle.mp3";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const CONTENT = {
    en: {
      floatNavLabel: "Quick section navigation",
      floatMissionBtn: "ℹ️ Our Mission",
      floatMissionAria: "Jump to Our Mission and About section",
      floatVoiceBtn: "📣 Change Housing Laws",
      floatVoiceAria: "Jump to How Your Voice Can Change the Housing Crisis in your province",
      toggleBtn: "ℹ️ About & Mission",
      badge: "100% Client-Side • Zero Data Collected • Bilingual EN / FR",
      title: "About Canada Renting Laws Navigator",
      mottoLabel: "Civic Motto",
      motto: "Needs Before Greed. Make Middle Class the New Lowest Floor. Make This a First-World Country in Action, Not Just Words.",
      verseTitle: "Community Anthem — “Keep a Roof, Keep a Plate”",
      playBtn: "▶ Play Jingle",
      pauseBtn: "⏸ Pause",
      stopBtn: "⏹ Stop",
      showLyricsBtn: "📜 Show Full Sing-Along Lyrics",
      hideLyricsBtn: "📜 Hide Lyrics",
      audioMissing: "Audio file pending upload at assets/audio/keep-a-roof-jingle.mp3 — read or sing along with the lyrics below!",
      lyricsSections: [
        {
          label: "[Verse 1]",
          lines: [
            "Keep a roof, keep a plate",
            "Never turn a family late",
            "When the baseline rises high",
            "Every home and pet gets by",
            "Don't just talk the first-world name",
            "Make the action match the claim"
          ]
        },
        {
          label: "[Chorus]",
          lines: [
            "Needs before greed",
            "A middle-class floor",
            "Open up the welcome door",
            "Food and shelter, steady and true",
            "Dignity for me and you"
          ]
        },
        {
          label: "[Verse 2]",
          lines: [
            "Shared street, shared air",
            "Every creature needs our care",
            "Stronger homes help people stand",
            "Lend a steady helping hand",
            "No one left out in the cold",
            "Every story worth its gold"
          ]
        },
        {
          label: "[Chorus]",
          lines: [
            "Needs before greed",
            "A middle-class floor",
            "Open up the welcome door",
            "Food and shelter, steady and true",
            "Dignity for me and you"
          ]
        },
        {
          label: "[Bridge / Outro]",
          lines: [
            "Keep a roof, keep a plate",
            "Make the action match the claim",
            "First-world action, clear and true",
            "Dignity for me and you"
          ]
        }
      ],
      pillars: [
        {
          heading: "Frontline Origin & Human-Animal Stability",
          text: "Built by a frontline Personal Support Worker and animal shelter attendant so families, seniors, students, and companion-pet owners are never misled by illegal rental myths or forced to choose between keeping their home and keeping the animals they love."
        },
        {
          heading: "Make Middle Class the New Lowest Floor",
          text: "Safe housing and healthy food are basic human dignity. By putting plain-language provincial and territorial tenancy rules directly in renters' hands across all 13 Canadian jurisdictions, we help make everyday middle-class stability the new lowest floor—in action, not just words."
        },
        {
          heading: "Zero-Data Privacy & Open “No Void” Feedback",
          text: "This tool runs 100% locally in your browser using deterministic legal lookup rules—never AI guesswork, never accounts, and never tracking. Spot an outdated rule or want to suggest an improvement? Open a public issue on our GitHub repository so community input never disappears into a void."
        }
      ],
      repoLinkText: "Submit Feedback / Suggest a Rule Update on GitHub",
      disclaimerNote: "Educational reference only — not formal legal advice. Always verify notices and deadlines with your provincial tenancy board or free community legal clinic.",
      copyright: "© 2026 P4tientZer0 — Canada Renting Laws Navigator. Open Civic Access."
    },
    fr: {
      floatNavLabel: "Navigation rapide des sections",
      floatMissionBtn: "ℹ️ Notre mission",
      floatMissionAria: "Aller à la section Notre mission et À propos",
      floatVoiceBtn: "📣 Agir pour le logement",
      floatVoiceAria: "Aller à la section Comment faire évoluer les lois dans votre province",
      toggleBtn: "ℹ️ À propos et mission",
      badge: "100 % local • Aucune donnée collectée • Bilingue FR / EN",
      title: "À propos du Navigateur des lois sur la location au Canada",
      mottoLabel: "Devise civique",
      motto: "Les besoins avant la cupidité. Faire de la classe moyenne le nouveau plancher. Faire de ce pays un pays développé en actes, pas seulement en paroles.",
      verseTitle: "Refrain communautaire — « Garder un toit, garder une assiette »",
      playBtn: "▶ Écouter le refrain",
      pauseBtn: "⏸ Pause",
      stopBtn: "⏹ Arrêter",
      showLyricsBtn: "📜 Afficher les paroles complètes",
      hideLyricsBtn: "📜 Masquer les paroles",
      audioMissing: "Fichier audio en attente à assets/audio/keep-a-roof-jingle.mp3 — lisez ou chantez les paroles ci-dessous !",
      lyricsSections: [
        {
          label: "[Couplet 1 — Paroles originales]",
          lines: [
            "Keep a roof, keep a plate",
            "Never turn a family late",
            "When the baseline rises high",
            "Every home and pet gets by",
            "Don't just talk the first-world name",
            "Make the action match the claim"
          ]
        },
        {
          label: "[Refrain]",
          lines: [
            "Needs before greed",
            "A middle-class floor",
            "Open up the welcome door",
            "Food and shelter, steady and true",
            "Dignity for me and you"
          ]
        },
        {
          label: "[Couplet 2]",
          lines: [
            "Shared street, shared air",
            "Every creature needs our care",
            "Stronger homes help people stand",
            "Lend a steady helping hand",
            "No one left out in the cold",
            "Every story worth its gold"
          ]
        },
        {
          label: "[Refrain]",
          lines: [
            "Needs before greed",
            "A middle-class floor",
            "Open up the welcome door",
            "Food and shelter, steady and true",
            "Dignity for me and you"
          ]
        },
        {
          label: "[Pont / Final]",
          lines: [
            "Keep a roof, keep a plate",
            "Make the action match the claim",
            "First-world action, clear and true",
            "Dignity for me and you",
            "(Gardons un toit et une assiette — les besoins avant la cupidité, la dignité pour chacun de nous.)"
          ]
        }
      ],
      pillars: [
        {
          heading: "Origine de terrain et stabilité humains-animaux",
          text: "Conçu par un préposé aux services de soutien à la personne et intervenant en refuge animalier afin que les familles, les aînés, les étudiants et les propriétaires d'animaux de compagnie ne soient plus trompés par des mythes locatifs ni forcés d'abandonner leurs animaux pour garder un logement."
        },
        {
          heading: "Faire de la classe moyenne le nouveau plancher",
          text: "Un logement sûr et une alimentation saine relèvent de la dignité humaine fondamentale. En rendant les lois locatives accessibles dans les 13 provinces et territoires du Canada, cet outil aide à faire de la stabilité de la classe moyenne le nouveau plancher — en actes, pas seulement en paroles."
        },
        {
          heading: "Confidentialité zéro donnée et écoute ouverte (« Sans vide »)",
          text: "Cet outil fonctionne à 100 % localement dans votre navigateur à l'aide de règles juridiques déterministes — sans collecte de données, sans compte et sans suivi. Vous avez repéré une règle à mettre à jour ? Proposez une amélioration sur notre dépôt GitHub afin qu'aucune contribution citoyenne ne tombe dans le vide."
        }
      ],
      repoLinkText: "Proposer une amélioration ou signaler une règle sur GitHub",
      disclaimerNote: "Référence éducative uniquement — ne constitue pas un avis juridique officiel. Vérifiez toujours vos délais auprès de votre tribunal du logement ou d'une clinique juridique communautaire gratuite.",
      copyright: "© 2026 P4tientZer0 — Navigateur des lois sur la location au Canada. Accès civique libre."
    }
  };

  let isOpen = false;
  let lyricsOpen = false;
  let audioEl = null;
  let audioUnavailable = false;

  function detectLang() {
    const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.startsWith("fr")) return "fr";
    const langBtn = document.getElementById("lang-toggle") || document.getElementById("btn-lang");
    if (langBtn && /english|en\b/i.test(langBtn.textContent || "")) {
      return "fr";
    }
    return "en";
  }

  function getScrollBehavior() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return "auto";
    }
    return "smooth";
  }

  function scrollToMission() {
    if (!isOpen) {
      isOpen = true;
      render();
    }
    requestAnimationFrame(function () {
      const target = document.getElementById("p4z-about-panel") || document.getElementById("p4z-about-wrapper");
      if (!target) return;
      target.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
      const heading = target.querySelector("h3");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    });
  }

  function findProvincialVoiceSection() {
    const direct =
      document.getElementById("p4z-provincial-voice") ||
      document.getElementById("provincial-voice-section") ||
      document.getElementById("provincial-voice") ||
      document.querySelector("[data-p4z-voice], [id*='provincial-voice'], [class*='provincial-voice']");
    if (direct) return direct;

    const candidates = document.querySelectorAll("section, div, article, details");
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (el.id === "p4z-about-wrapper" || el.id === "p4z-floating-nav") continue;
      const heading = el.querySelector("h2, h3, h4, summary");
      if (heading && /make a change in your province|faire évoluer les lois/i.test(heading.textContent || "")) {
        return el;
      }
    }
    return null;
  }

  function scrollToProvincialVoice() {
    const target = findProvincialVoiceSection();
    if (!target) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: getScrollBehavior() });
      return;
    }

    if (target.tagName === "DETAILS" && !target.open) {
      target.open = true;
    }
    const nestedDetails = target.querySelector("details");
    if (nestedDetails && !nestedDetails.open) {
      nestedDetails.open = true;
    }
    const collapsedToggle = target.querySelector("[aria-expanded='false']");
    if (collapsedToggle) {
      collapsedToggle.click();
    }

    requestAnimationFrame(function () {
      target.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
      const heading = target.querySelector("h2, h3, h4, summary");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    });
  }

  function injectStyles() {
    if (document.getElementById("p4z-about-styles")) return;
    const style = document.createElement("style");
    style.id = "p4z-about-styles";
    style.textContent = `
      body {
        padding-bottom: 78px;
      }
      #p4z-floating-nav {
        position: fixed;
        bottom: 12px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9990;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        max-width: calc(100vw - 20px);
        padding: 7px 10px;
        border-radius: 999px;
        background: rgba(15, 41, 58, 0.95);
        border: 1px solid rgba(255, 255, 255, 0.22);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24);
        backdrop-filter: blur(6px);
      }
      .p4z-float-btn {
        border: none;
        border-radius: 999px;
        padding: 8px 13px;
        font-size: 0.84rem;
        font-weight: 700;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        transition: transform 0.12s ease, background-color 0.15s ease;
      }
      .p4z-float-btn:active {
        transform: scale(0.97);
      }
      .p4z-float-mission {
        background: #ffffff;
        color: #13354a;
      }
      .p4z-float-mission:hover, .p4z-float-mission:focus {
        background: #e6f0f8;
        outline: 2px solid #90cdf4;
      }
      .p4z-float-voice {
        background: #1f7a4c;
        color: #ffffff;
      }
      .p4z-float-voice:hover, .p4z-float-voice:focus {
        background: #17603b;
        outline: 2px solid #9ae6b4;
      }
      @media (max-width: 400px) {
        #p4z-floating-nav {
          gap: 6px;
          padding: 6px 8px;
        }
        .p4z-float-btn {
          padding: 7px 10px;
          font-size: 0.78rem;
        }
      }
      #p4z-about-wrapper {
        max-width: 960px;
        margin: 24px auto 32px auto;
        padding: 0 16px;
        font-family: inherit;
      }
      #p4z-about-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 14px 18px;
        border-radius: 12px;
        background: #f4f7fb;
        border: 1px solid #d0d9e6;
      }
      #p4z-about-toggle {
        background: #1b4965;
        color: #ffffff;
        border: none;
        border-radius: 8px;
        padding: 10px 16px;
        font-size: 0.98rem;
        font-weight: 600;
        cursor: pointer;
      }
      #p4z-about-toggle:hover, #p4z-about-toggle:focus {
        background: #13354a;
        outline: 2px solid #0d2535;
      }
      #p4z-about-badge {
        font-size: 0.85rem;
        font-weight: 600;
        color: #1b4965;
      }
      #p4z-about-panel {
        margin-top: 12px;
        padding: 20px;
        border-radius: 12px;
        background: #ffffff;
        border: 1px solid #d0d9e6;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
        line-height: 1.6;
        color: #1a202c;
        scroll-margin-top: 16px;
      }
      #p4z-about-panel[hidden] {
        display: none;
      }
      .p4z-motto-box {
        background: #eef6ff;
        border-left: 4px solid #1b4965;
        padding: 14px 16px;
        border-radius: 8px;
        margin: 14px 0;
      }
      .p4z-motto-label {
        font-size: 0.8rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        font-weight: 700;
        color: #1b4965;
        display: block;
        margin-bottom: 4px;
      }
      .p4z-motto-text {
        font-size: 1.08rem;
        font-weight: 700;
        color: #0f293a;
      }
      .p4z-jingle-box {
        background: #f9fafb;
        border: 1px solid #dce3ec;
        border-radius: 10px;
        padding: 14px 16px;
        margin: 16px 0;
      }
      .p4z-jingle-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin: 10px 0;
      }
      .p4z-audio-btn {
        border: none;
        border-radius: 8px;
        padding: 8px 14px;
        font-size: 0.92rem;
        font-weight: 600;
        cursor: pointer;
      }
      .p4z-audio-play {
        background: #1f7a4c;
        color: #ffffff;
      }
      .p4z-audio-stop {
        background: #b83227;
        color: #ffffff;
      }
      .p4z-lyrics-toggle {
        background: #e2e8f0;
        color: #1a202c;
      }
      .p4z-lyrics-toggle:hover, .p4z-lyrics-toggle:focus {
        background: #cbd5e1;
      }
      .p4z-lyrics {
        margin-top: 10px;
        padding: 12px 14px;
        border-radius: 8px;
        background: #ffffff;
        border: 1px solid #d0d9e6;
        max-height: 260px;
        overflow-y: auto;
      }
      .p4z-lyrics[hidden] {
        display: none;
      }
      .p4z-lyrics-section {
        margin-bottom: 10px;
      }
      .p4z-lyrics-section:last-child {
        margin-bottom: 0;
      }
      .p4z-lyrics-label {
        display: block;
        font-size: 0.82rem;
        font-weight: 700;
        color: #1b4965;
        margin-bottom: 2px;
      }
      .p4z-lyrics p {
        margin: 2px 0;
        font-style: italic;
        color: #2d3748;
      }
      .p4z-audio-note {
        font-size: 0.85rem;
        color: #5a6778;
        margin-top: 6px;
      }
      .p4z-pillar {
        margin: 14px 0;
      }
      .p4z-pillar h4 {
        margin: 0 0 4px 0;
        font-size: 1.02rem;
        color: #1b4965;
      }
      .p4z-pillar p {
        margin: 0;
      }
      .p4z-feedback-link {
        display: inline-block;
        margin-top: 10px;
        color: #1b4965;
        font-weight: 600;
        text-decoration: underline;
      }
      .p4z-legal-note {
        margin-top: 14px;
        padding-top: 10px;
        border-top: 1px solid #e2e8f0;
        font-size: 0.85rem;
        color: #4a5568;
      }
      #p4z-copyright-footer {
        text-align: center;
        margin-top: 14px;
        font-size: 0.88rem;
        color: #4a5568;
      }
      /* High-Contrast Mode Compatibility */
      body.high-contrast #p4z-floating-nav,
      body.high-contrast #p4z-about-bar,
      body.high-contrast #p4z-about-panel,
      body.high-contrast .p4z-motto-box,
      body.high-contrast .p4z-jingle-box,
      body.high-contrast .p4z-lyrics {
        background: #000000 !important;
        color: #ffffff !important;
        border: 2px solid #ffff00 !important;
      }
      body.high-contrast .p4z-float-btn {
        background: #000000 !important;
        color: #ffff00 !important;
        border: 2px solid #ffff00 !important;
      }
      body.high-contrast .p4z-motto-text,
      body.high-contrast .p4z-motto-label,
      body.high-contrast .p4z-pillar h4,
      body.high-contrast .p4z-lyrics-label,
      body.high-contrast .p4z-lyrics p,
      body.high-contrast #p4z-about-badge,
      body.high-contrast #p4z-copyright-footer,
      body.high-contrast .p4z-feedback-link {
        color: #ffff00 !important;
      }
    `;
    document.head.appendChild(style);
  }

  function stopJingle() {
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    updatePlayLabel();
  }

  function toggleJingle() {
    if (!audioEl) {
      audioEl = new Audio(AUDIO_SRC);
      audioEl.preload = "none";
      audioEl.addEventListener("ended", updatePlayLabel);
      audioEl.addEventListener("error", function () {
        audioUnavailable = true;
        lyricsOpen = true;
        render();
      });
    }

    if (audioEl.paused) {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (!lyricsOpen) {
        lyricsOpen = true;
        render();
      }
      audioEl.play().then(updatePlayLabel).catch(function () {
        audioUnavailable = true;
        lyricsOpen = true;
        render();
      });
    } else {
      audioEl.pause();
      updatePlayLabel();
    }
  }

  function updatePlayLabel() {
    const playBtn = document.getElementById("p4z-jingle-play");
    if (!playBtn) return;
    const t = CONTENT[detectLang()];
    playBtn.textContent = audioEl && !audioEl.paused ? t.pauseBtn : t.playBtn;
  }

  function renderFloatingNav(t) {
    let nav = document.getElementById("p4z-floating-nav");
    if (!nav) {
      nav = document.createElement("nav");
      nav.id = "p4z-floating-nav";
      document.body.appendChild(nav);
    }
    nav.setAttribute("aria-label", t.floatNavLabel);
    nav.innerHTML =
      '<button type="button" id="p4z-float-mission-btn" class="p4z-float-btn p4z-float-mission" aria-label="' + escapeHtml(t.floatMissionAria) + '">' +
        escapeHtml(t.floatMissionBtn) +
      "</button>" +
      '<button type="button" id="p4z-float-voice-btn" class="p4z-float-btn p4z-float-voice" aria-label="' + escapeHtml(t.floatVoiceAria) + '">' +
        escapeHtml(t.floatVoiceBtn) +
      "</button>";

    const missionBtn = document.getElementById("p4z-float-mission-btn");
    if (missionBtn) {
      missionBtn.addEventListener("click", scrollToMission);
    }

    const voiceBtn = document.getElementById("p4z-float-voice-btn");
    if (voiceBtn) {
      voiceBtn.addEventListener("click", scrollToProvincialVoice);
    }
  }

  function render() {
    injectStyles();
    const lang = detectLang();
    const t = CONTENT[lang];

    renderFloatingNav(t);

    let wrapper = document.getElementById("p4z-about-wrapper");
    if (!wrapper) {
      wrapper = document.createElement("section");
      wrapper.id = "p4z-about-wrapper";
      wrapper.setAttribute("aria-label", "About and Copyright");
      const footerAnchor = document.querySelector("footer") || document.body;
      if (footerAnchor === document.body) {
        document.body.appendChild(wrapper);
      } else {
        footerAnchor.parentNode.insertBefore(wrapper, footerAnchor);
      }
    }

    const lyricsHtml = t.lyricsSections.map(function (section) {
      const lines = section.lines.map(function (line) {
        return "<p>" + escapeHtml(line) + "</p>";
      }).join("");
      return (
        '<div class="p4z-lyrics-section">' +
          '<span class="p4z-lyrics-label">' + escapeHtml(section.label) + "</span>" +
          lines +
        "</div>"
      );
    }).join("");

    const pillarsHtml = t.pillars.map(function (item) {
      return (
        '<div class="p4z-pillar">' +
          "<h4>" + escapeHtml(item.heading) + "</h4>" +
          "<p>" + escapeHtml(item.text) + "</p>" +
        "</div>"
      );
    }).join("");

    wrapper.innerHTML =
      '<div id="p4z-about-bar">' +
        '<button type="button" id="p4z-about-toggle" aria-expanded="' + String(isOpen) + '" aria-controls="p4z-about-panel">' +
          escapeHtml(t.toggleBtn) +
        "</button>" +
        '<span id="p4z-about-badge">' + escapeHtml(t.badge) + "</span>" +
      "</div>" +
      '<div id="p4z-about-panel" data-readable="true" ' + (isOpen ? "" : "hidden") + ">" +
        "<h3>" + escapeHtml(t.title) + "</h3>" +
        '<div class="p4z-motto-box">' +
          '<span class="p4z-motto-label">' + escapeHtml(t.mottoLabel) + "</span>" +
          '<div class="p4z-motto-text">' + escapeHtml(t.motto) + "</div>" +
        "</div>" +
        '<div class="p4z-jingle-box">' +
          "<strong>" + escapeHtml(t.verseTitle) + "</strong>" +
          '<div class="p4z-jingle-controls">' +
            '<button type="button" id="p4z-jingle-play" class="p4z-audio-btn p4z-audio-play">' +
              escapeHtml(audioEl && !audioEl.paused ? t.pauseBtn : t.playBtn) +
            "</button>" +
            '<button type="button" id="p4z-jingle-stop" class="p4z-audio-btn p4z-audio-stop">' +
              escapeHtml(t.stopBtn) +
            "</button>" +
            '<button type="button" id="p4z-lyrics-toggle" class="p4z-audio-btn p4z-lyrics-toggle" aria-expanded="' + String(lyricsOpen) + '" aria-controls="p4z-jingle-lyrics">' +
              escapeHtml(lyricsOpen ? t.hideLyricsBtn : t.showLyricsBtn) +
            "</button>" +
          "</div>" +
          '<div id="p4z-jingle-lyrics" class="p4z-lyrics" ' + (lyricsOpen ? "" : "hidden") + ">" +
            lyricsHtml +
          "</div>" +
          (audioUnavailable ? '<div class="p4z-audio-note">' + escapeHtml(t.audioMissing) + "</div>" : "") +
        "</div>" +
        pillarsHtml +
        '<a class="p4z-feedback-link" href="https://github.com/P4tientZer0-official/canada-renting-laws-navigator/issues" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(t.repoLinkText) +
        "</a>" +
        '<div class="p4z-legal-note">' + escapeHtml(t.disclaimerNote) + "</div>" +
      "</div>" +
      '<div id="p4z-copyright-footer" data-readable="true">' + escapeHtml(t.copyright) + "</div>";

    const toggleBtn = document.getElementById("p4z-about-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        isOpen = !isOpen;
        render();
      });
    }

    const playBtn = document.getElementById("p4z-jingle-play");
    if (playBtn) {
      playBtn.addEventListener("click", toggleJingle);
    }

    const stopBtn = document.getElementById("p4z-jingle-stop");
    if (stopBtn) {
      stopBtn.addEventListener("click", stopJingle);
    }

    const lyricsToggleBtn = document.getElementById("p4z-lyrics-toggle");
    if (lyricsToggleBtn) {
      lyricsToggleBtn.addEventListener("click", function () {
        lyricsOpen = !lyricsOpen;
        render();
      });
    }
  }

  function init() {
    render();
    let lastLang = detectLang();
    const observer = new MutationObserver(function () {
      const currentLang = detectLang();
      if (currentLang !== lastLang) {
        lastLang = currentLang;
        render();
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.addEventListener("click", function (e) {
      if (e.target && (e.target.id === "lang-toggle" || e.target.id === "btn-lang")) {
        setTimeout(render, 40);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.P4ZAbout = {
    render: render,
    stopJingle: stopJingle,
    scrollToMission: scrollToMission,
    scrollToProvincialVoice: scrollToProvincialVoice
  };
})();
