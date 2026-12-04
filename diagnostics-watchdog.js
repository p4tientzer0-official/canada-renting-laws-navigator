/* =====================================================================
   CHUNK 5: CROSS-PROVINCE DIAGNOSTICS WATCHDOG & LAW-FRESHNESS MONITOR
   Verifies all 10 provincial rule files (AB, BC, MB, NB, NL, NS, ON,
   PE, QC, SK) + core engine modules, dynamically updates the footer
   freshness badge for the active province, and catches runtime errors.
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};
  window.APP_CHUNKS.diagnosticsWatchdog = true;
  window.CHUNK_LOAD_ERRORS = window.CHUNK_LOAD_ERRORS || [];
  window.BOOT_RUNTIME_ERRORS = window.BOOT_RUNTIME_ERRORS || [];

  const PROVINCE_PROFILES = {
    ON: {
      name: "Ontario",
      verifiedDate: "2026-12-04",
      note: "Ontario Rent Increase Guideline: 2.1% (2026), 1.9% (2027) | LTB Form N4: 7 days (eff. Sept 21, 2026)",
      globals: ["ONTARIO_RENTING_LAWS", "ON_RENTING_LAWS", "ONTARIO_RTA_LAWS"]
    },
    AB: {
      name: "Alberta",
      verifiedDate: "2026-12-04",
      note: "Alberta RTA / RTDRS | Security deposit capped at 1 month's rent; no statutory % rent cap on periodic tenancies",
      globals: ["AB_RENTING_LAWS", "ALBERTA_RENTING_LAWS"]
    },
    BC: {
      name: "British Columbia",
      verifiedDate: "2026-12-04",
      note: "BC RTA / RTB | Security deposit capped at 50% of 1 month's rent (plus max 50% pet damage deposit)",
      globals: ["BC_RENTING_LAWS", "BRITISH_COLUMBIA_RENTING_LAWS"]
    },
    MB: {
      name: "Manitoba",
      verifiedDate: "2026-12-04",
      note: "Manitoba RTA / RTB | Security deposit capped at 50% of 1 month's rent",
      globals: ["MB_RENTING_LAWS", "MANITOBA_RENTING_LAWS"]
    },
    NB: {
      name: "New Brunswick",
      verifiedDate: "2026-12-04",
      note: "New Brunswick RTA / SNB | Security deposit capped at 1 month's rent",
      globals: ["NB_RENTING_LAWS", "NEW_BRUNSWICK_RENTING_LAWS"]
    },
    NL: {
      name: "Newfoundland and Labrador",
      verifiedDate: "2026-12-04",
      note: "Newfoundland & Labrador RTA, 2018 | Security deposit capped at 75% of 1 month's rent",
      globals: ["NL_RENTING_LAWS", "NEWFOUNDLAND_RENTING_LAWS"]
    },
    NS: {
      name: "Nova Scotia",
      verifiedDate: "2026-12-04",
      note: "Nova Scotia RTA | Security deposit capped at 50% of 1 month's rent",
      globals: ["NS_RENTING_LAWS", "NOVA_SCOTIA_RENTING_LAWS"]
    },
    PE: {
      name: "Prince Edward Island",
      verifiedDate: "2026-12-04",
      note: "PEI Residential Tenancy Act / IRAC | Security deposit capped at 1 month's rent",
      globals: ["PE_RENTING_LAWS", "PEI_RENTING_LAWS"]
    },
    QC: {
      name: "Quebec",
      verifiedDate: "2026-12-04",
      note: "Civil Code of Québec / TAL | Security & damage deposits prohibited; max 1st month's rent in advance",
      globals: ["QC_RENTING_LAWS", "QUEBEC_RENTING_LAWS"]
    },
    SK: {
      name: "Saskatchewan",
      verifiedDate: "2026-12-04",
      note: "Saskatchewan RTA, 2006 / ORT | Security deposit capped at 1 month's rent",
      globals: ["SK_RENTING_LAWS", "SASKATCHEWAN_RENTING_LAWS"]
    }
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getActiveProvinceCode() {
    const sel = document.getElementById("province-select");
    const code = sel && sel.value ? String(sel.value).toUpperCase().trim() : "ON";
    return PROVINCE_PROFILES[code] ? code : "ON";
  }

  function fallbackCopy(text, onDone) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      if (onDone) onDone();
    } catch (_e) {}
    document.body.removeChild(temp);
  }

  window.DiagnosticWatchdog = {
    status: "INITIALIZING",
    lastCheck: null,
    totalRulesTracked: 0,
    provincesLoaded: [],
    provincesMissing: [],
    ruleCountsByProvince: {},
    verificationDate: "2026-12-04",
    reportEmail: "p4tientzer0.official@protonmail.com",
    runtimeErrors: [],

    init: function () {
      this.lastCheck = new Date().toISOString();
      this.attachErrorBoundaries();
      this.verifyDependencies();
      this.renderFreshnessBadge();
      this.updateDiagnosticDrawer();
      this.bindFooterButtons();
    },

    verifyDependencies: function () {
      const requiredEngines = ["voiceEngine", "matcherEngine", "diagnosticsWatchdog"];
      const missingEngines = requiredEngines.filter((key) => !window.APP_CHUNKS[key]);

      const loaded = [];
      const missingProvs = [];
      const counts = {};
      let total = 0;

      Object.keys(PROVINCE_PROFILES).forEach((code) => {
        const profile = PROVINCE_PROFILES[code];
        let foundArr = null;
        for (let i = 0; i < profile.globals.length; i += 1) {
          const candidate = window[profile.globals[i]];
          if (Array.isArray(candidate) && candidate.length > 0) {
            foundArr = candidate;
            break;
          }
        }
        if (foundArr) {
          loaded.push(code);
          counts[code] = foundArr.length;
          total += foundArr.length;
        } else {
          missingProvs.push(code);
          counts[code] = 0;
        }
      });

      this.provincesLoaded = loaded;
      this.provincesMissing = missingProvs;
      this.ruleCountsByProvince = counts;
      this.totalRulesTracked = total;

      const hasLoadErrors =
        window.CHUNK_LOAD_ERRORS.length > 0 || window.BOOT_RUNTIME_ERRORS.length > 0;
      const pill = document.getElementById("diag-status-pill");

      if (missingEngines.length === 0 && missingProvs.length === 0 && !hasLoadErrors) {
        this.status = "HEALTHY";
        if (pill) {
          pill.className = "diag-pill";
          pill.textContent = `System Status: Healthy (${loaded.length}/10 Provinces | ${total} Rules)`;
        }
      } else if (
        missingEngines.length === 1 &&
        missingEngines[0] === "voiceEngine" &&
        missingProvs.length === 0 &&
        !hasLoadErrors
      ) {
        this.status = "DEGRADED";
        if (pill) {
          pill.className = "diag-pill warn";
          pill.textContent = `System Status: Text Ready (${loaded.length}/10 Provinces | Voice Off)`;
        }
      } else {
        this.status = "PARTIAL_OR_ERROR";
        if (pill) {
          pill.className = "diag-pill error";
          pill.textContent = `System Status: ${loaded.length}/10 Provinces Loaded (Check Diagnostics)`;
        }
      }
    },

    onProvinceChanged: function () {
      this.renderFreshnessBadge();
      this.updateDiagnosticDrawer();
    },

    renderFreshnessBadge: function () {
      const freshnessEl = document.getElementById("law-freshness-text");
      if (!freshnessEl) return;
      const code = getActiveProvinceCode();
      const profile = PROVINCE_PROFILES[code] || PROVINCE_PROFILES.ON;
      freshnessEl.textContent = `Verified: ${profile.verifiedDate} | ${profile.note}`;
    },

    generateDiagnosticReport: function (extraErrorContext) {
      const reportData = {
        app: "Canada Renting Laws Navigator (10-Province Edition)",
        status: this.status,
        activeProvince: getActiveProvinceCode(),
        checkedAt: this.lastCheck || new Date().toISOString(),
        verifiedDate: this.verificationDate,
        provincesLoaded: this.provincesLoaded,
        provincesMissing: this.provincesMissing,
        ruleCountsByProvince: this.ruleCountsByProvince,
        totalRulesTracked: this.totalRulesTracked,
        onlineStatus: navigator.onLine ? "online" : "offline",
        screenSize: window.innerWidth + "x" + window.innerHeight,
        browserUserAgent: navigator.userAgent,
        chunksLoaded: window.APP_CHUNKS,
        chunkLoadErrors: window.CHUNK_LOAD_ERRORS,
        bootRuntimeErrors: window.BOOT_RUNTIME_ERRORS,
        runtimeErrors: this.runtimeErrors
      };
      if (extraErrorContext) reportData.latestCrash = extraErrorContext;
      return JSON.stringify(reportData, null, 2);
    },

    updateDiagnosticDrawer: function (extraErrorContext) {
      const outputEl = document.getElementById("diag-output");
      if (outputEl) {
        outputEl.textContent = this.generateDiagnosticReport(extraErrorContext);
      }
    },

    copyDiagnosticReport: function (buttonEl, extraErrorContext) {
      const text = this.generateDiagnosticReport(extraErrorContext);
      const originalLabel = buttonEl ? buttonEl.textContent : "";
      function markCopied() {
        if (buttonEl) {
          buttonEl.textContent = "Copied!";
          setTimeout(function () {
            buttonEl.textContent = originalLabel;
          }, 2000);
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(markCopied)
          .catch(function () {
            fallbackCopy(text, markCopied);
          });
      } else {
        fallbackCopy(text, markCopied);
      }
    },

    requestPermissionAndEmailReport: function (extraErrorContext) {
      const consentMessage =
        "Send an anonymous technical diagnostic report to the app creator (" +
        this.reportEmail +
        ")?\n\n" +
        "Privacy Guarantee:\n" +
        "- Includes ONLY module health status, province load counts, browser type, and technical error codes.\n" +
        "- Includes ZERO personal information and NOTHING you typed into the scenario box.\n\n" +
        "Select OK to open your email app with the pre-filled report, or Cancel to stay on this page.";

      if (!window.confirm(consentMessage)) return;

      const report = this.generateDiagnosticReport(extraErrorContext);
      const subject = encodeURIComponent(
        "Canada Renting Laws Navigator - Anonymous Technical Diagnostic Report"
      );
      const body = encodeURIComponent(
        "Hello,\n\nI am sharing an anonymous technical diagnostic report from the Canada Renting Laws Navigator.\n(No personal information or scenario text is included.)\n\n--- BEGIN ANONYMOUS DIAGNOSTIC REPORT ---\n" +
          report +
          "\n--- END ANONYMOUS DIAGNOSTIC REPORT ---\n"
      );
      const mailtoLink =
        "mailto:" + this.reportEmail + "?subject=" + subject + "&body=" + body;

      try {
        window.location.href = mailtoLink;
      } catch (_e) {
        alert(
          'Your browser blocked opening the email app automatically. Open "System Diagnostics & Law Check" in the footer and tap "Copy Diagnostic Report" instead.'
        );
      }
    },

    bindFooterButtons: function () {
      const self = this;
      const toggleBtn = document.getElementById("btn-toggle-diag");
      const drawer = document.getElementById("diag-drawer");
      if (toggleBtn && drawer) {
        toggleBtn.addEventListener("click", function () {
          self.verifyDependencies();
          self.updateDiagnosticDrawer();
          drawer.classList.toggle("open");
        });
      }
      const copyBtn = document.getElementById("btn-copy-diag");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          self.copyDiagnosticReport(copyBtn);
        });
      }
      const reportIssueBtn = document.getElementById("btn-report-issue");
      if (reportIssueBtn) {
        reportIssueBtn.addEventListener("click", function () {
          self.requestPermissionAndEmailReport();
        });
      }
      const emailDiagBtn = document.getElementById("btn-email-diag");
      if (emailDiagBtn) {
        emailDiagBtn.addEventListener("click", function () {
          self.requestPermissionAndEmailReport();
        });
      }
    },

    attachErrorBoundaries: function () {
      const self = this;
      window.onerror = function (message, source, lineno, colno) {
        const fileLabel = source ? String(source).split("/").pop() : "unknown";
        self.handleFatalError("Runtime Error", message, {
          file: fileLabel,
          line: lineno || 0,
          column: colno || 0
        });
        return false;
      };
      window.onunhandledrejection = function (event) {
        const reasonText =
          event && event.reason
            ? event.reason.message || String(event.reason)
            : "Unhandled promise rejection";
        self.handleFatalError("Async Operation Error", reasonText, {});
      };
    },

    handleFatalError: function (context, message, details) {
      this.status = "CRASHED";
      const crashRecord = {
        context: context,
        message: String(message || "Unexpected error"),
        details: details || {},
        time: new Date().toISOString()
      };
      this.runtimeErrors.push(crashRecord);
      this.updateDiagnosticDrawer(crashRecord);
      const pill = document.getElementById("diag-status-pill");
      if (pill) {
        pill.className = "diag-pill error";
        pill.textContent = "System Status: Error Detected";
      }
      this.renderCrashOverlay(crashRecord);
    },

    renderCrashOverlay: function (crashRecord) {
      if (document.getElementById("fatal-crash-overlay")) return;
      const overlay = document.createElement("div");
      overlay.id = "fatal-crash-overlay";
      overlay.setAttribute("role", "alertdialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-labelledby", "crash-title");
      Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        backgroundColor: "rgba(15, 23, 42, 0.82)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        zIndex: "10000",
        fontFamily: "system-ui, -apple-system, sans-serif"
      });
      overlay.innerHTML =
        '<div style="background:#ffffff; max-width:540px; width:100%; padding:24px; border-radius:12px; box-shadow:0 12px 28px rgba(0,0,0,0.25); border-left:6px solid #dc2626;">' +
        '<h2 id="crash-title" style="margin:0 0 10px 0; font-size:1.35rem; font-weight:800; color:#991b1b;">Unexpected Technical Interruption</h2>' +
        '<p style="margin:0 0 16px 0; line-height:1.5; font-size:1rem; color:#334155;">The <strong>Canada Renting Laws Navigator</strong> ran into a technical error and paused to prevent displaying incomplete information. Nothing you typed was saved or sent.</p>' +
        '<div style="background:#f8fafc; padding:12px; border-radius:8px; border:1px solid #cbd5e1; margin-bottom:18px; font-family:monospace; font-size:0.85rem; color:#1e293b; overflow-x:auto;">' +
        "<strong>Type:</strong> " +
        escapeHtml(crashRecord.context) +
        "<br><strong>Details:</strong> " +
        escapeHtml(crashRecord.message) +
        "</div>" +
        '<div style="display:flex; gap:10px; flex-wrap:wrap;">' +
        '<button id="crash-email-report-btn" type="button" style="flex:1; min-width:210px; padding:12px 16px; background:#0f4c81; color:#ffffff; border:none; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.95rem;">Email Anonymous Report to Creator</button>' +
        '<button id="crash-copy-report-btn" type="button" style="padding:12px 16px; background:#e2e8f0; color:#1e293b; border:none; border-radius:8px; font-weight:600; cursor:pointer; font-size:0.95rem;">Copy Error Details</button>' +
        '<button type="button" onclick="window.location.reload();" style="padding:12px 16px; background:#e2e8f0; color:#1e293b; border:none; border-radius:8px; font-weight:600; cursor:pointer; font-size:0.95rem;">Reload Page</button>' +
        "</div></div>";
      document.body.appendChild(overlay);
      const self = this;
      const emailBtn = document.getElementById("crash-email-report-btn");
      if (emailBtn) {
        emailBtn.addEventListener("click", function () {
          self.requestPermissionAndEmailReport(crashRecord);
        });
      }
      const copyBtn = document.getElementById("crash-copy-report-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          self.copyDiagnosticReport(copyBtn, crashRecord);
        });
      }
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      window.DiagnosticWatchdog.init();
    });
  } else {
    window.DiagnosticWatchdog.init();
  }
})();
