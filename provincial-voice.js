/* provincial-voice.js — Make a Change in Your Province (Enforcement & Provincial Policy Advocacy)
 * Zero-Data Privacy Compliant: 100% client-side, uses standard mailto: & clipboard only, zero tracking.
 */
(function () {
  "use strict";

  const TEMPLATES = {
    en: {
      sectionTitle: "Make a Change in Your Province",
      subtitle: "Enforce your current rights today — and press your provincial government to raise the standard of living.",
      zeroDataBadge: "Zero-Data Mailto & Copy • Nothing Saved on This Site",
      path1Heading: "1. Enforce Existing Rules Today (When Current Laws Are Broken)",
      path1Items: [
        {
          label: "Ontario Landlord and Tenant Board (LTB) — Tribunals Ontario",
          desc: "File tenant applications (such as T2 for rights/harassment/privacy or T6 for maintenance/repairs) and check hearing procedures.",
          url: "https://tribunalsontario.ca/ltb/"
        },
        {
          label: "Ontario Rental Housing Enforcement Unit (RHEU)",
          desc: "Report serious landlord offences such as illegal lockouts, vital-service cutoffs, or interference with vital services.",
          url: "https://www.ontario.ca/page/solve-dispute-your-landlord-or-tenant"
        },
        {
          label: "City of Ottawa Property Standards & 3-1-1 (Municipal Enforcement)",
          desc: "Report urgent municipal property standards, heat/plumbing hazards, or bylaw issues directly to the city.",
          url: "https://ottawa.ca/en/living-ottawa/laws-licences-and-permits/laws/laws-z/property-standards-law-no-2013-416"
        },
        {
          label: "Legal Aid Ontario — Community Legal Clinics",
          desc: "Find free or low-cost legal advice and tenant duty counsel for low-income residents.",
          url: "https://www.legalaid.on.ca/legal-clinics/"
        }
      ],
      path2Heading: "2. Pressure Your Province to Change the Law (Cost of Living, Rent Caps & Pets)",
      lookupLabel: "Find Your Local MPP (Ontario Legislative Assembly)",
      lookupDesc: "Look up your riding and MPP contact details using your postal code so your voice reaches your local representative.",
      lookupUrl: "https://www.ola.org/en/members/current",
      ministerLabel: "Ontario Ministry of Municipal Affairs and Housing",
      ministerUrl: "https://www.ontario.ca/page/ministry-municipal-affairs-housing",
      petitionLabel: "Legislative Assembly of Ontario — Petitions",
      petitionUrl: "https://www.ola.org/en/get-involved/petitions",
      customizerTitle: "One-Tap Preset Email Builder (Opens Your Own Email App)",
      postalPlaceholder: "Optional: Your Postal Code / Town (e.g., K2A / Ottawa)",
      templateSelectLabel: "Choose Policy Issue:",
      templates: [
        {
          id: "floor-rent-cap",
          title: "Raising the Floor & Rent-Cap Reform",
          subject: "Urgent Constituent Request: Rent-Cap Protections & Cost-of-Living Relief",
          body:
            "Hello,\n\n" +
            "I am a resident writing to urge stronger provincial action on housing affordability and the rising cost of living. Families and working renters are being crushed when housing and basic necessities consume the vast majority of household income.\n\n" +
            "Please support practical measures that protect everyday affordability—including real rent-cap protections, closing vacancy/new-build loopholes, strengthening tenant security, and making middle-class stability an achievable baseline rather than a constant crisis.\n\n" +
            "Thank you for logging my constituent message and sharing what steps you are taking on this issue.\n\n" +
            "Sincerely,\n" +
            "[Your Name]"
        },
        {
          id: "pet-inclusive",
          title: "100% Pet-Inclusive Housing & Shelter Prevention",
          subject: "Constituent Request: Protect Pet Owners & Prevent Housing-Driven Surrenders",
          body:
            "Hello,\n\n" +
            "I am writing as a constituent to highlight how housing barriers and confusing rules around companion animals push families, seniors, and low-income renters toward displacement or heartbreaking shelter surrenders.\n\n" +
            "Please support clear, enforceable protections against unlawful no-pet restrictions and policies that keep families and their companion animals safely housed together.\n\n" +
            "Sincerely,\n" +
            "[Your Name]"
        },
        {
          id: "ltb-accountability",
          title: "Tribunal Delays & Real Enforcement Against Abuses",
          subject: "Constituent Request: Faster Tribunal Resolution & Stronger Enforcement",
          body:
            "Hello,\n\n" +
            "I am writing to press for faster resolution times and real accountability when landlords or bad actors ignore tenancy rules, delay urgent repairs, or pursue bad-faith evictions.\n\n" +
            "Everyday residents need timely access to justice and effective enforcement so legal rights on paper actually protect people in practice.\n\n" +
            "Sincerely,\n" +
            "[Your Name]"
        }
      ],
      openMailBtn: "✉️ Open Preset Email in Mail App",
      copyDraftBtn: "📋 Copy Letter Text",
      copiedMsg: "Copied preset letter to clipboard."
    },
    fr: {
      sectionTitle: "Faire évoluer les lois dans votre province",
      subtitle: "Faites respecter vos droits actuels dès aujourd'hui — et demandez à votre gouvernement provincial d'améliorer le niveau de vie.",
      zeroDataBadge: "Courriel local et copie • Aucune donnée enregistrée sur ce site",
      path1Heading: "1. Faire respecter les règles actuelles (en cas de non-respect de la loi)",
      path1Items: [
        {
          label: "Commission de la location immobilière (CLI) — Tribunaux décisionnels Ontario",
          desc: "Déposer une requête de locataire (p. ex. T2 pour droits/harcèlement ou T6 pour entretien/réparations) et consulter les procédures.",
          url: "https://tribunalsontario.ca/fr/cli/"
        },
        {
          label: "Unité d'application des règles sur le logement locatif (UARLL)",
          desc: "Signaler des infractions graves comme une expulsion illégale, la coupure de services essentiels ou l'entrave aux droits.",
          url: "https://www.ontario.ca/fr/page/regler-un-differend-avec-votre-proprietaire-ou-locataire"
        },
        {
          label: "Normes de biens et 3-1-1 — Ville d'Ottawa (Application municipale)",
          desc: "Signaler des problèmes urgents d'entretien, de chauffage, de plomberie ou de règlement municipal à la Ville.",
          url: "https://ottawa.ca/fr/vivre-ottawa/lois-permis-et-licences/lois/lois-de-z/reglement-sur-les-normes-de-biens-no-2013-416"
        },
        {
          label: "Aide juridique Ontario — Cliniques juridiques communautaires",
          desc: "Trouver des conseils juridiques gratuits ou à faible coût pour les personnes à faible revenu.",
          url: "https://www.legalaid.on.ca/fr/cliniques-juridiques/"
        }
      ],
      path2Heading: "2. Exercer une pression sur votre province pour changer la loi (coût de la vie, plafonds de loyer et animaux)",
      lookupLabel: "Trouver votre député provincial / MPP (Assemblée législative de l'Ontario)",
      lookupDesc: "Repérez votre circonscription et les coordonnées de votre député afin que votre voix soit entendue.",
      lookupUrl: "https://www.ola.org/fr/deputes/actuels",
      ministerLabel: "Ministère des Affaires municipales et du Logement de l'Ontario",
      ministerUrl: "https://www.ontario.ca/fr/page/ministere-des-affaires-municipales-et-du-logement",
      petitionLabel: "Assemblée législative de l'Ontario — Pétitions",
      petitionUrl: "https://www.ola.org/fr/participer/petitions",
      customizerTitle: "Générateur de courriel prérédigé (ouvre votre application de courriel)",
      postalPlaceholder: "Optionnel : Votre code postal / Ville (ex. : K2A / Ottawa)",
      templateSelectLabel: "Choisir un enjeu :",
      templates: [
        {
          id: "floor-rent-cap",
          title: "Plancher de stabilité et encadrement des loyers",
          subject: "Demande citoyenne urgente : Encadrement des loyers et coût de la vie",
          body:
            "Bonjour,\n\n" +
            "J'écris à titre de résident afin de demander une action provinciale plus ferme face au coût du logement et de la vie. Les familles et les locataires subissent une pression énorme lorsque le logement et les besoins essentiels absorbent l'essentiel du revenu.\n\n" +
            "Veuillez appuyer des mesures concrètes d'abordabilité — notamment un véritable plafonnement des loyers, la fermeture des échappatoires, une meilleure sécurité d'occupation et des politiques visant la stabilité de la classe moyenne.\n\n" +
            "Merci d'enregistrer mon message citoyen et de me faire part des mesures prévues.\n\n" +
            "Cordialement,\n" +
            "[Votre nom]"
        },
        {
          id: "pet-inclusive",
          title: "Logements ouverts aux animaux et prévention des abandons",
          subject: "Demande citoyenne : Protéger les foyers avec animaux de compagnie",
          body:
            "Bonjour,\n\n" +
            "J'écris pour souligner comment les obstacles liés au logement et la confusion entourant les animaux de compagnie poussent des familles, des aînés et des ménages à faible revenu vers l'insécurité ou l'abandon en refuge.\n\n" +
            "Veuillez appuyer des protections claires et appliquées contre les clauses abusives visant les animaux afin que les familles et leurs compagnons puissent rester ensemble.\n\n" +
            "Cordialement,\n" +
            "[Votre nom]"
        },
        {
          id: "ltb-accountability",
          title: "Délais des tribunaux et application réelle de la loi",
          subject: "Demande citoyenne : Délais plus rapides et meilleure application des règles",
          body:
            "Bonjour,\n\n" +
            "Je demande une résolution plus rapide des dossiers et une réelle imputabilité lorsque des règles locatives sont ignorées, que des réparations urgentes tardent ou que des évictions de mauvaise foi sont entreprises.\n\n" +
            "Les citoyens ont besoin de recours accessibles et d'une application rigoureuse pour que leurs droits soient effectifs sur le terrain.\n\n" +
            "Cordialement,\n" +
            "[Votre nom]"
        }
      ],
      openMailBtn: "✉️ Ouvrir dans l'application courriel",
      copyDraftBtn: "📋 Copier le texte",
      copiedMsg: "Modèle copié dans le presse-papiers."
    }
  };

  let selectedTemplateIdx = 0;
  let postalNote = "";
  let statusNotice = "";

  function detectLang() {
    const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.startsWith("fr")) return "fr";
    const langBtn = document.getElementById("lang-toggle") || document.getElementById("btn-lang");
    if (langBtn && /english|en\b/i.test(langBtn.textContent || "")) {
      return "fr";
    }
    return "en";
  }

  function injectStyles() {
    if (document.getElementById("p4z-provincial-styles")) return;
    const style = document.createElement("style");
    style.id = "p4z-provincial-styles";
    style.textContent = `
      #p4z-provincial-wrapper {
        max-width: 960px;
        margin: 24px auto;
        padding: 0 16px;
      }
      #p4z-provincial-panel {
        background: #ffffff;
        border: 1px solid #d0d9e6;
        border-radius: 12px;
        padding: 20px;
        line-height: 1.6;
        color: #1a202c;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
      }
      .p4z-prov-header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 8px;
      }
      .p4z-prov-header h3 {
        margin: 0;
        color: #1b4965;
      }
      .p4z-prov-badge {
        font-size: 0.82rem;
        font-weight: 600;
        background: #eef6ff;
        color: #1b4965;
        padding: 4px 10px;
        border-radius: 999px;
      }
      .p4z-prov-sub {
        margin: 0 0 16px 0;
        color: #334155;
      }
      .p4z-prov-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 12px;
        margin: 12px 0 20px 0;
      }
      .p4z-prov-card {
        border: 1px solid #dce3ec;
        border-radius: 10px;
        padding: 12px 14px;
        background: #f9fafb;
      }
      .p4z-prov-card a {
        font-weight: 700;
        color: #1b4965;
        text-decoration: underline;
        display: inline-block;
        margin-bottom: 4px;
      }
      .p4z-prov-card p {
        margin: 0;
        font-size: 0.92rem;
        color: #334155;
      }
      .p4z-email-box {
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 14px;
        background: #f8fafc;
        margin-top: 12px;
      }
      .p4z-email-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin: 10px 0;
      }
      .p4z-select, .p4z-input, .p4z-textarea {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 11px;
        border: 1px solid #94a3b8;
        border-radius: 8px;
        font-family: inherit;
        font-size: 0.94rem;
        background: #ffffff;
        color: #0f172a;
      }
      .p4z-textarea {
        min-height: 150px;
        margin-top: 8px;
      }
      .p4z-action-btn {
        border: none;
        border-radius: 8px;
        padding: 10px 15px;
        font-size: 0.93rem;
        font-weight: 600;
        cursor: pointer;
      }
      .p4z-mail-btn {
        background: #1b4965;
        color: #ffffff;
      }
      .p4z-copy-btn {
        background: #1f7a4c;
        color: #ffffff;
      }
      .p4z-status-line {
        margin-top: 8px;
        font-size: 0.88rem;
        font-weight: 600;
        color: #1f7a4c;
      }
      body.high-contrast #p4z-provincial-panel,
      body.high-contrast .p4z-prov-card,
      body.high-contrast .p4z-email-box {
        background: #000000 !important;
        color: #ffffff !important;
        border: 2px solid #ffff00 !important;
      }
      body.high-contrast #p4z-provincial-panel a,
      body.high-contrast #p4z-provincial-panel h3,
      body.high-contrast #p4z-provincial-panel h4,
      body.high-contrast .p4z-prov-badge,
      body.high-contrast .p4z-status-line {
        color: #ffff00 !important;
      }
    `;
    document.head.appendChild(style);
  }

  function buildFinalLetter(t) {
    const tpl = t.templates[selectedTemplateIdx] || t.templates[0];
    const cleanPostal = (postalNote || "").trim();
    const bodyWithLocation = cleanPostal
      ? tpl.body.replace("[Your Name]", "[Your Name]\nLocation / Postal: " + cleanPostal)
      : tpl.body;
    return {
      subject: tpl.subject,
      body: bodyWithLocation
    };
  }

  function render() {
    injectStyles();
    const lang = detectLang();
    const t = TEMPLATES[lang];

    let wrapper = document.getElementById("p4z-provincial-wrapper");
    if (!wrapper) {
      wrapper = document.createElement("section");
      wrapper.id = "p4z-provincial-wrapper";
      wrapper.setAttribute("aria-label", "Make a Change in Your Province");
      const aboutWrapper = document.getElementById("p4z-about-wrapper");
      if (aboutWrapper && aboutWrapper.parentNode) {
        aboutWrapper.parentNode.insertBefore(wrapper, aboutWrapper);
      } else {
        document.body.appendChild(wrapper);
      }
    }

    const path1Html = t.path1Items.map(function (item) {
      return (
        '<div class="p4z-prov-card">' +
          '<a href="' + item.url + '" target="_blank" rel="noopener noreferrer">' + item.label + "</a>" +
          "<p>" + item.desc + "</p>" +
        "</div>"
      );
    }).join("");

    const path2Html =
      '<div class="p4z-prov-grid">' +
        '<div class="p4z-prov-card">' +
          '<a href="' + t.lookupUrl + '" target="_blank" rel="noopener noreferrer">' + t.lookupLabel + "</a>" +
          "<p>" + t.lookupDesc + "</p>" +
        "</div>" +
        '<div class="p4z-prov-card">' +
          '<a href="' + t.ministerUrl + '" target="_blank" rel="noopener noreferrer">' + t.ministerLabel + "</a>" +
          '<p><a href="' + t.petitionUrl + '" target="_blank" rel="noopener noreferrer">' + t.petitionLabel + "</a></p>" +
        "</div>" +
      "</div>";

    const optionsHtml = t.templates.map(function (item, idx) {
      const sel = idx === selectedTemplateIdx ? " selected" : "";
      return '<option value="' + idx + '"' + sel + ">" + item.title + "</option>";
    }).join("");

    const draft = buildFinalLetter(t);

    wrapper.innerHTML =
      '<div id="p4z-provincial-panel" data-readable="true">' +
        '<div class="p4z-prov-header">' +
          "<h3>" + t.sectionTitle + "</h3>" +
          '<span class="p4z-prov-badge">' + t.zeroDataBadge + "</span>" +
        "</div>" +
        '<p class="p4z-prov-sub">' + t.subtitle + "</p>" +
        "<h4>" + t.path1Heading + "</h4>" +
        '<div class="p4z-prov-grid">' + path1Html + "</div>" +
        "<h4>" + t.path2Heading + "</h4>" +
        path2Html +
        '<div class="p4z-email-box">' +
          "<h4>" + t.customizerTitle + "</h4>" +
          '<label for="p4z-tpl-select">' + t.templateSelectLabel + "</label>" +
          '<select id="p4z-tpl-select" class="p4z-select">' + optionsHtml + "</select>" +
          '<div style="margin-top:10px;">' +
            '<input id="p4z-postal-input" type="text" class="p4z-input" placeholder="' + t.postalPlaceholder + '" value="' + postalNote.replace(/"/g, "&quot;") + '" />' +
          "</div>" +
          '<textarea id="p4z-draft-body" class="p4z-textarea" aria-label="Preset Email Draft">' + draft.body + "</textarea>" +
          '<div class="p4z-email-controls">' +
            '<button type="button" id="p4z-open-mail" class="p4z-action-btn p4z-mail-btn">' + t.openMailBtn + "</button>" +
            '<button type="button" id="p4z-copy-draft" class="p4z-action-btn p4z-copy-btn">' + t.copyDraftBtn + "</button>" +
          "</div>" +
          (statusNotice ? '<div class="p4z-status-line">' + statusNotice + "</div>" : "") +
        "</div>" +
      "</div>";

    const selectEl = document.getElementById("p4z-tpl-select");
    if (selectEl) {
      selectEl.addEventListener("change", function () {
        selectedTemplateIdx = parseInt(selectEl.value, 10) || 0;
        statusNotice = "";
        render();
      });
    }

    const postalEl = document.getElementById("p4z-postal-input");
    if (postalEl) {
      postalEl.addEventListener("input", function () {
        postalNote = postalEl.value;
        const bodyArea = document.getElementById("p4z-draft-body");
        if (bodyArea) {
          bodyArea.value = buildFinalLetter(TEMPLATES[detectLang()]).body;
        }
      });
    }

    const openMailBtn = document.getElementById("p4z-open-mail");
    if (openMailBtn) {
      openMailBtn.addEventListener("click", function () {
        const currentT = TEMPLATES[detectLang()];
        const currentTpl = currentT.templates[selectedTemplateIdx] || currentT.templates[0];
        const bodyArea = document.getElementById("p4z-draft-body");
        const finalBody = bodyArea ? bodyArea.value : buildFinalLetter(currentT).body;
        const mailtoUrl =
          "mailto:?subject=" +
          encodeURIComponent(currentTpl.subject) +
          "&body=" +
          encodeURIComponent(finalBody);
        window.location.href = mailtoUrl;
      });
    }

    const copyBtn = document.getElementById("p4z-copy-draft");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const currentT = TEMPLATES[detectLang()];
        const currentTpl = currentT.templates[selectedTemplateIdx] || currentT.templates[0];
        const bodyArea = document.getElementById("p4z-draft-body");
        const textToCopy =
          "Subject: " +
          currentTpl.subject +
          "\n\n" +
          (bodyArea ? bodyArea.value : buildFinalLetter(currentT).body);

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy).then(function () {
            statusNotice = currentT.copiedMsg;
            render();
          }).catch(function () {
            if (bodyArea) {
              bodyArea.select();
              document.execCommand("copy");
              statusNotice = currentT.copiedMsg;
              render();
            }
          });
        } else if (bodyArea) {
          bodyArea.select();
          document.execCommand("copy");
          statusNotice = currentT.copiedMsg;
          render();
        }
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
        statusNotice = "";
        render();
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.addEventListener("click", function (e) {
      if (e.target && (e.target.id === "lang-toggle" || e.target.id === "btn-lang")) {
        setTimeout(function () {
          statusNotice = "";
          render();
        }, 40);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
