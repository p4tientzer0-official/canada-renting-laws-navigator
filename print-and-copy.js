/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — COPY CITATION & CLEAN PRINT/PDF MODULE
   Features:
   - One-Tap 'Copy Rule & Citation' Button on Every Result Card
   - Clean @media print Stylesheet (Hides UI Clutter for Save-to-PDF / Print)
   - Toolbar 'Print / Save PDF' Button (Stops Speech Before Printing)
   Zero-Data Client-Side Only (No Cookies, No LocalStorage)
   ========================================================================== */
(function () {
  "use strict";

  var isAttachingButtons = false;

  function getLang() {
    if (typeof window.getNavigatorLanguage === "function") {
      return window.getNavigatorLanguage() === "fr" ? "fr" : "en";
    }
    return document.documentElement.lang === "fr" ? "fr" : "en";
  }

  function getSelectedProvinceLabel() {
    var sel = document.getElementById("province-select");
    if (!sel || sel.selectedIndex < 0) return "";
    return (sel.options[sel.selectedIndex].text || "").trim();
  }

  function copyTextToClipboard(text, onDone) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () {
          if (onDone) onDone(true);
        },
        function () {
          fallbackTextareaCopy(text, onDone);
        }
      );
    } else {
      fallbackTextareaCopy(text, onDone);
    }
  }

  function fallbackTextareaCopy(text, onDone) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (onDone) onDone(Boolean(ok));
    } catch (e) {
      if (onDone) onDone(false);
    }
  }

  function formatCardForClipboard(card) {
    var isFr = getLang() === "fr";
    var clone = card.cloneNode(true);

    // Remove any injected copy toolbar before extracting clean rule text
    var injectedFooter = clone.querySelector(".rule-copy-footer");
    if (injectedFooter) injectedFooter.remove();

    var lines = [];
    var prov = getSelectedProvinceLabel();
    if (prov) {
      lines.push((isFr ? "Juridiction : " : "Jurisdiction: ") + prov);
    }

    var textBody = (clone.innerText || clone.textContent || "")
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (textBody) {
      lines.push(textBody);
    }

    // Include official link URLs if present inside the card
    var links = card.querySelectorAll("a[href]");
    var seenUrls = {};
    for (var i = 0; i < links.length; i++) {
      var href = links[i].href;
      if (href && !seenUrls[href]) {
        seenUrls[href] = true;
        lines.push((isFr ? "Source officielle : " : "Official Source: ") + href);
      }
    }

    lines.push(
      isFr
        ? "Extrait via Canada Renting Laws Navigator (Information juridique générale, non un avis juridique)"
        : "Copied from Canada Renting Laws Navigator (General legal information, not legal advice)"
    );

    return lines.join("\n\n");
  }

  function injectPrintAndCopyStyles() {
    if (document.getElementById("print-and-copy-styles")) return;
    var style = document.createElement("style");
    style.id = "print-and-copy-styles";
    style.textContent = [
      ".rule-copy-footer {",
      "  display: flex;",
      "  justify-content: flex-end;",
      "  align-items: center;",
      "  gap: 8px;",
      "  margin-top: 12px;",
      "  padding-top: 10px;",
      "  border-top: 1px solid #e2e8f0;",
      "}",
      ".rule-copy-btn {",
      "  background: #eff6ff;",
      "  color: #0f4c81;",
      "  border: 1px solid #0f4c81;",
      "  border-radius: 8px;",
      "  padding: 6px 12px;",
      "  font-size: 0.88rem;",
      "  font-weight: 600;",
      "  cursor: pointer;",
      "}",
      ".rule-copy-btn:hover { background: #dbeafe; }",
      ".rule-copy-btn.copied-ok {",
      "  background: #15803d !important;",
      "  color: #ffffff !important;",
      "  border-color: #166534 !important;",
      "}",
      "@media print {",
      "  html, body {",
      "    background: #ffffff !important;",
      "    color: #000000 !important;",
      "    font-size: 11pt !important;",
      "  }",
      "  #a11y-toolbar,",
      "  #nav-tutorial-overlay,",
      "  #modal-a11y-strip,",
      "  #disclaimer-tutorial-link,",
      "  #lang-toggle,",
      "  .sample-chips,",
      "  .voice-controls,",
      "  #voice-status,",
      "  #btn-analyze,",
      "  #btn-clear,",
      "  #btn-speak,",
      "  #btn-mic,",
      "  .rule-copy-footer,",
      "  #deadline-drawer-panel {",
      "    display: none !important;",
      "  }",
      "  .container, main, .card, .result-card, .top-legal-notice {",
      "    box-shadow: none !important;",
      "    border: 1px solid #94a3b8 !important;",
      "    background: #ffffff !important;",
      "    color: #000000 !important;",
      "    page-break-inside: avoid;",
      "    break-inside: avoid;",
      "  }",
      "  a::after {",
      "    content: ' (' attr(href) ')';",
      "    font-size: 9pt;",
      "    word-break: break-all;",
      "  }",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function attachCopyButtonsToResultCards() {
    if (isAttachingButtons) return;
    isAttachingButtons = true;

    try {
      var isFr = getLang() === "fr";
      var labelDefault = isFr ? "📋 Copier la règle et la citation" : "📋 Copy Rule & Citation";
      var cards = document.querySelectorAll("#results-list .result-card, .result-card");

      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var existingBtn = card.querySelector(".rule-copy-btn");

        if (existingBtn) {
          if (!existingBtn.classList.contains("copied-ok")) {
            existingBtn.textContent = labelDefault;
          }
          continue;
        }

        var footer = document.createElement("div");
        footer.className = "rule-copy-footer";

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rule-copy-btn";
        btn.textContent = labelDefault;

        (function (targetCard, targetBtn) {
          targetBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            var payload = formatCardForClipboard(targetCard);
            copyTextToClipboard(payload, function (success) {
              var frNow = getLang() === "fr";
              if (success) {
                targetBtn.classList.add("copied-ok");
                targetBtn.textContent = frNow ? "✓ Copié dans le presse-papiers !" : "✓ Copied to Clipboard!";
                setTimeout(function () {
                  targetBtn.classList.remove("copied-ok");
                  targetBtn.textContent =
                    getLang() === "fr" ? "📋 Copier la règle et la citation" : "📋 Copy Rule & Citation";
                }, 2200);
              }
            });
          });
        })(card, btn);

        footer.appendChild(btn);
        card.appendChild(footer);
      }
    } finally {
      isAttachingButtons = false;
    }
  }

  function triggerCleanPrintOrPdf() {
    if (window.NAVIGATOR_SPEECH && typeof window.NAVIGATOR_SPEECH.stopSpeaking === "function") {
      window.NAVIGATOR_SPEECH.stopSpeaking(true);
    }
    window.print();
  }

  function updatePrintButtonLanguage() {
    var printBtn = document.getElementById("a11y-print-pdf");
    if (printBtn) {
      printBtn.textContent = getLang() === "fr" ? "🖨️ Imprimer / PDF" : "🖨️ Print / Save PDF";
    }
  }

  function mountPrintButton() {
    if (document.getElementById("a11y-print-pdf")) return;
    var toolbar = document.getElementById("a11y-toolbar");
    var fallbackHost = document.querySelector(".container") || document.body;

    var btn = document.createElement("button");
    btn.id = "a11y-print-pdf";
    btn.type = "button";
    btn.className = "a11y-btn";
    btn.textContent = getLang() === "fr" ? "🖨️ Imprimer / PDF" : "🖨️ Print / Save PDF";
    btn.addEventListener("click", triggerCleanPrintOrPdf);

    if (toolbar) {
      var tutBtn = document.getElementById("a11y-open-tutorial");
      if (tutBtn) {
        toolbar.insertBefore(btn, tutBtn);
      } else {
        toolbar.appendChild(btn);
      }
    } else if (fallbackHost) {
      fallbackHost.insertBefore(btn, fallbackHost.firstChild);
    }
  }

  function observeResultsList() {
    var resultsRoot = document.getElementById("results-list") || document.body;
    var debounceTimer = null;

    var observer = new MutationObserver(function () {
      if (isAttachingButtons) return;
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        attachCopyButtonsToResultCards();
      }, 40);
    });

    observer.observe(resultsRoot, { childList: true, subtree: true });
  }

  function initPrintAndCopyModule() {
    injectPrintAndCopyStyles();
    mountPrintButton();
    attachCopyButtonsToResultCards();
    observeResultsList();

    window.addEventListener("navigator:languagechange", function () {
      updatePrintButtonLanguage();
      attachCopyButtonsToResultCards();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPrintAndCopyModule);
  } else {
    initPrintAndCopyModule();
  }
})();
