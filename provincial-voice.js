/* provincial-voice.js — Make a Change in Your Province (Enforcement & Provincial Policy Advocacy)
 * Zero-Data Privacy Compliant: 100% client-side, uses standard mailto: & clipboard only, zero tracking.
 */
(function () {
  "use strict";

  const PROVINCE_PROFILES = {
    ON: {
      code: "ON",
      en: {
        name: "Ontario",
        path1: [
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
            label: "Local Municipal Property Standards & 3-1-1",
            desc: "Report urgent property standards, heat/plumbing hazards, or bylaw issues to your local municipal enforcement desk.",
            url: "https://ottawa.ca/en/living-ottawa/laws-licences-and-permits/laws/laws-z/property-standards-law-no-2013-416"
          },
          {
            label: "Legal Aid Ontario — Community Legal Clinics",
            desc: "Find free or low-cost legal advice and tenant duty counsel for eligible low-income residents.",
            url: "https://www.legalaid.on.ca/legal-clinics/"
          }
        ],
        lookupLabel: "Find Your Local MPP (Legislative Assembly of Ontario)",
        lookupDesc: "Look up your riding and MPP contact details using your postal code.",
        lookupUrl: "https://www.ola.org/en/members/current",
        ministerLabel: "Ontario Ministry of Municipal Affairs and Housing",
        ministerUrl: "https://www.ontario.ca/page/ministry-municipal-affairs-housing",
        petitionLabel: "Legislative Assembly of Ontario — Petitions",
        petitionUrl: "https://www.ola.org/en/get-involved/petitions",
        repTitle: "MPP / Provincial Housing Representative"
      },
      fr: {
        name: "Ontario",
        path1: [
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
            label: "Normes de biens et 3-1-1 — Municipalité locale",
            desc: "Signaler les problèmes urgents d'entretien, de chauffage, de plomberie ou de règlement municipal.",
            url: "https://ottawa.ca/fr/vivre-ottawa/lois-permis-et-licences/lois/lois-de-z/reglement-sur-les-normes-de-biens-no-2013-416"
          },
          {
            label: "Aide juridique Ontario — Cliniques juridiques communautaires",
            desc: "Trouver des conseils juridiques gratuits ou à faible coût pour les personnes admissibles.",
            url: "https://www.legalaid.on.ca/fr/cliniques-juridiques/"
          }
        ],
        lookupLabel: "Trouver votre député provincial / MPP (Assemblée législative de l'Ontario)",
        lookupDesc: "Repérez votre circonscription et les coordonnées de votre député.",
        lookupUrl: "https://www.ola.org/fr/deputes/actuels",
        ministerLabel: "Ministère des Affaires municipales et du Logement de l'Ontario",
        ministerUrl: "https://www.ontario.ca/fr/page/ministere-des-affaires-municipales-et-du-logement",
        petitionLabel: "Assemblée législative de l'Ontario — Pétitions",
        petitionUrl: "https://www.ola.org/fr/participer/petitions",
        repTitle: "Député(e) provincial(e) / Logement"
      }
    },
    NB: {
      code: "NB",
      en: {
        name: "New Brunswick",
        path1: [
          {
            label: "Tenant and Landlord Relations Office (TLRO) — Service New Brunswick",
            desc: "Submit Applications for Assistance, review security deposit remittance/claims, and check residential tenancies guidance.",
            url: "https://www2.snb.ca/content/snb/en/sites/rent.html"
          },
          {
            label: "New Brunswick Residential Tenancies Act & Regulations (GNB)",
            desc: "Review statutory rules on rent caps, notice periods, entry rules, and landlord/tenant duties.",
            url: "https://www2.snb.ca/content/snb/en/sites/rent.html"
          },
          {
            label: "Public Legal Education and Information Service of New Brunswick (PLEIS-NB)",
            desc: "Read plain-language guides on renting, repairs, deposits, and eviction notices in New Brunswick.",
            url: "https://www.legal-info-legale.nb.ca/en"
          },
          {
            label: "Local Municipal Bylaw & Property Standards Office",
            desc: "Report local municipal safety, occupancy, or property bylaw concerns to your city or town.",
            url: "https://www2.snb.ca/content/snb/en/sites/rent.html"
          }
        ],
        lookupLabel: "Find Your MLA (Legislative Assembly of New Brunswick)",
        lookupDesc: "Look up your New Brunswick constituency and Member of the Legislative Assembly (MLA).",
        lookupUrl: "https://www.gnb.ca/legis/bios/index-e.asp",
        ministerLabel: "Service New Brunswick / Housing & Provincial Policy",
        ministerUrl: "https://www2.snb.ca/content/snb/en/sites/rent.html",
        petitionLabel: "Legislative Assembly of New Brunswick",
        petitionUrl: "https://www.legnb.ca/",
        repTitle: "MLA / Provincial Housing Representative"
      },
      fr: {
        name: "Nouveau-Brunswick",
        path1: [
          {
            label: "Bureau des relations entre locataires et propriétaires (BRLP) — Service Nouveau-Brunswick",
            desc: "Déposer une demande d'aide, vérifier les dépôts de garantie et consulter l'information sur la location à usage d'habitation.",
            url: "https://www2.snb.ca/content/snb/fr/sites/rent.html"
          },
          {
            label: "Loi sur la location de locaux d'habitation du Nouveau-Brunswick (GNB)",
            desc: "Consulter les règles encadrant les augmentations de loyer, les avis et les obligations des parties.",
            url: "https://www2.snb.ca/content/snb/fr/sites/rent.html"
          },
          {
            label: "Service d'éducation et d'information juridiques du Nouveau-Brunswick (SÉIJNB)",
            desc: "Consulter des guides clairs sur les baux, les réparations, les dépôts et les avis au Nouveau-Brunswick.",
            url: "https://www.legal-info-legale.nb.ca/fr"
          },
          {
            label: "Bureau municipal local (Règlements et normes)",
            desc: "Signaler les enjeux locaux d'entretien, de sécurité ou de règlements municipaux.",
            url: "https://www2.snb.ca/content/snb/fr/sites/rent.html"
          }
        ],
        lookupLabel: "Trouver votre député(e) / MLA (Assemblée législative du Nouveau-Brunswick)",
        lookupDesc: "Repérez votre circonscription et votre député(e) au Nouveau-Brunswick.",
        lookupUrl: "https://www.gnb.ca/legis/bios/index-f.asp",
        ministerLabel: "Service Nouveau-Brunswick / Logement et politiques provinciales",
        ministerUrl: "https://www2.snb.ca/content/snb/fr/sites/rent.html",
        petitionLabel: "Assemblée législative du Nouveau-Brunswick",
        petitionUrl: "https://www.legnb.ca/",
        repTitle: "Député(e) provincial(e) / Logement"
      }
    },
    BC: {
      code: "BC",
      en: {
        name: "British Columbia",
        path1: [
          {
            label: "Residential Tenancy Branch (RTB) — Province of British Columbia",
            desc: "Apply for dispute resolution, review rent increase rules, and check tenancy rights and forms in BC.",
            url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies"
          },
          {
            label: "TRAC Tenant Resource & Advisory Centre (BC)",
            desc: "Access tenant rights fact sheets, sample letters, and renting guidance in British Columbia.",
            url: "https://tenants.bc.ca/"
          },
          {
            label: "Local Municipal Bylaw & Property Maintenance Office",
            desc: "Report municipal standards or bylaw concerns to your city or local government.",
            url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies"
          },
          {
            label: "Access Pro Bono / Legal Aid BC Housing Resources",
            desc: "Find free or low-cost legal information and tenant support resources in BC.",
            url: "https://legalaid.bc.ca/"
          }
        ],
        lookupLabel: "Find Your MLA (Legislative Assembly of British Columbia)",
        lookupDesc: "Look up your BC riding and Member of the Legislative Assembly (MLA).",
        lookupUrl: "https://www.leg.bc.ca/members",
        ministerLabel: "BC Housing & Ministry of Housing",
        ministerUrl: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies",
        petitionLabel: "Legislative Assembly of British Columbia — Petitions",
        petitionUrl: "https://www.leg.bc.ca/parliamentary-business/petitions",
        repTitle: "MLA / Provincial Housing Representative"
      },
      fr: {
        name: "Colombie-Britannique",
        path1: [
          {
            label: "Direction de la location à usage d'habitation (RTB) — Colombie-Britannique",
            desc: "Demander le règlement d'un différend et consulter les règles de location en Colombie-Britannique.",
            url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies"
          },
          {
            label: "TRAC Tenant Resource & Advisory Centre (C.-B.)",
            desc: "Consulter des fiches d'information et des outils pratiques pour locataires en Colombie-Britannique.",
            url: "https://tenants.bc.ca/"
          },
          {
            label: "Service municipal des règlements et normes",
            desc: "Signaler les préoccupations locales liées aux règlements municipaux ou à l'entretien.",
            url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies"
          },
          {
            label: "Legal Aid BC — Ressources juridiques",
            desc: "Trouver de l'information juridique et des services d'aide en Colombie-Britannique.",
            url: "https://legalaid.bc.ca/"
          }
        ],
        lookupLabel: "Trouver votre député(e) / MLA (Assemblée législative de la C.-B.)",
        lookupDesc: "Repérez votre circonscription en Colombie-Britannique.",
        lookupUrl: "https://www.leg.bc.ca/members",
        ministerLabel: "Ministère du Logement de la Colombie-Britannique",
        ministerUrl: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies",
        petitionLabel: "Assemblée législative de la Colombie-Britannique — Pétitions",
        petitionUrl: "https://www.leg.bc.ca/parliamentary-business/petitions",
        repTitle: "Député(e) provincial(e) / Logement"
      }
    },
    QC: {
      code: "QC",
      en: {
        name: "Quebec",
        path1: [
          {
            label: "Tribunal administratif du logement (TAL) — Quebec",
            desc: "Check lease rules, rent increase notice rules, and residential tenancy recourse in Quebec.",
            url: "https://www.tal.gouv.qc.ca/en"
          },
          {
            label: "Éducaloi — Housing & Residential Leases in Quebec",
            desc: "Read plain-language guides on Quebec leases, repairs, and tenant rights.",
            url: "https://educaloi.qc.ca/en/categories/housing/"
          },
          {
            label: "Municipal Housing Inspection & 3-1-1 Services",
            desc: "Report local property maintenance, heating, or municipal bylaw issues.",
            url: "https://www.tal.gouv.qc.ca/en"
          },
          {
            label: "Commission des services juridiques (Legal Aid Quebec)",
            desc: "Check eligibility for free or low-cost legal services in Quebec.",
            url: "https://www.csj.qc.ca/"
          }
        ],
        lookupLabel: "Find Your MNA (National Assembly of Québec)",
        lookupDesc: "Look up your Quebec riding and Member of the National Assembly (MNA).",
        lookupUrl: "https://www.assnat.qc.ca/en/deputes/index.html",
        ministerLabel: "Tribunal administratif du logement / Quebec Housing Policy",
        ministerUrl: "https://www.tal.gouv.qc.ca/en",
        petitionLabel: "National Assembly of Québec — Petitions",
        petitionUrl: "https://www.assnat.qc.ca/en/exprimez-votre-opinion/petition/index.html",
        repTitle: "MNA / Provincial Housing Representative"
      },
      fr: {
        name: "Québec",
        path1: [
          {
            label: "Tribunal administratif du logement (TAL) — Québec",
            desc: "Consulter les règles sur les baux, l'ajustement de loyer et les recours en matière de logement au Québec.",
            url: "https://www.tal.gouv.qc.ca/"
          },
          {
            label: "Éducaloi — Logement et bail au Québec",
            desc: "Consulter des guides clairs sur les baux, l'entretien et les droits des locataires au Québec.",
            url: "https://educaloi.qc.ca/categories/logement/"
          },
          {
            label: "Inspection municipale et services 3-1-1",
            desc: "Signaler les enjeux de salubrité, de chauffage ou de règlements municipaux.",
            url: "https://www.tal.gouv.qc.ca/"
          },
          {
            label: "Commission des services juridiques (Aide juridique)",
            desc: "Vérifier l'admissibilité aux services d'aide juridique au Québec.",
            url: "https://www.csj.qc.ca/"
          }
        ],
        lookupLabel: "Trouver votre député(e) (Assemblée nationale du Québec)",
        lookupDesc: "Repérez votre circonscription et votre député(e) à l'Assemblée nationale.",
        lookupUrl: "https://www.assnat.qc.ca/fr/deputes/index.html",
        ministerLabel: "Tribunal administratif du logement / Logement au Québec",
        ministerUrl: "https://www.tal.gouv.qc.ca/",
        petitionLabel: "Assemblée nationale du Québec — Pétitions",
        petitionUrl: "https://www.assnat.qc.ca/fr/exprimez-votre-opinion/petition/index.html",
        repTitle: "Député(e) / Logement au Québec"
      }
    }
  };

  function getFallbackProfile(code, lang) {
    const cleanCode = (code || "CA").toUpperCase();
    if (lang === "fr") {
      return {
        name: cleanCode,
        path1: [
          {
            label: "Autorité provinciale ou territoriale du logement locatif (" + cleanCode + ")",
            desc: "Consultez l'organisme officiel de location résidentielle de votre province ou territoire pour les règles et recours en vigueur.",
            url: "https://www.canada.ca/fr.html"
          },
          {
            label: "Services municipaux et d'inspection locaux",
            desc: "Signalez les problèmes locaux d'entretien, de sécurité ou de règlements municipaux.",
            url: "https://www.canada.ca/fr.html"
          },
          {
            label: "Services d'information ou d'aide juridique locaux",
            desc: "Renseignez-vous sur les cliniques juridiques ou centres d'information disponibles dans votre région.",
            url: "https://www.canada.ca/fr.html"
          }
        ],
        lookupLabel: "Trouver votre représentant(e) provincial(e) ou territorial(e)",
        lookupDesc: "Repérez votre circonscription et votre représentant(e) élu(e).",
        lookupUrl: "https://www.canada.ca/fr.html",
        ministerLabel: "Ministère responsable du logement (" + cleanCode + ")",
        ministerUrl: "https://www.canada.ca/fr.html",
        petitionLabel: "Pétitions et participation citoyenne",
        petitionUrl: "https://www.canada.ca/fr.html",
        repTitle: "Représentant(e) provincial(e) ou territorial(e)"
      };
    }
    return {
      name: cleanCode,
      path1: [
        {
          label: "Provincial / Territorial Residential Tenancies Authority (" + cleanCode + ")",
          desc: "Check your selected province or territory's official residential tenancies office for current rules and dispute pathways.",
          url: "https://www.canada.ca/en.html"
        },
        {
          label: "Local Municipal Bylaw & Property Standards Office",
          desc: "Report local property maintenance, safety, or bylaw issues to your municipal office.",
          url: "https://www.canada.ca/en.html"
        },
        {
          label: "Local Legal Information & Tenant Support Services",
          desc: "Look up legal aid or community housing information resources available in your jurisdiction.",
          url: "https://www.canada.ca/en.html"
        }
      ],
      lookupLabel: "Find Your Provincial / Territorial Representative",
      lookupDesc: "Look up your electoral district and elected provincial/territorial representative.",
      lookupUrl: "https://www.canada.ca/en.html",
      ministerLabel: "Housing Ministry / Provincial Housing Authority (" + cleanCode + ")",
      ministerUrl: "https://www.canada.ca/en.html",
      petitionLabel: "Legislature & Citizen Petitions",
      petitionUrl: "https://www.canada.ca/en.html",
      repTitle: "Provincial / Territorial Housing Representative"
    };
  }

  const UI_STRINGS = {
    en: {
      sectionTitle: "Make a Change in Your Province",
      subtitle: "Enforce your current rights today — and press your provincial government to raise the standard of living.",
      zeroDataBadge: "Zero-Data Mailto & Copy • Nothing Saved on This Site",
      readBtn: "🔊 Read Section Aloud",
      stopBtn: "⏹ Stop Audio",
      path1Heading: "1. Enforce Existing Rules Today (When Current Laws Are Broken)",
      path2Heading: "2. Pressure Your Province to Change the Law (Cost of Living, Rent Caps & Pets)",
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
          id: "tribunal-accountability",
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
      readBtn: "🔊 Lire la section à voix haute",
      stopBtn: "⏹ Arrêter l'audio",
      path1Heading: "1. Faire respecter les règles actuelles (en cas de non-respect de la loi)",
      path2Heading: "2. Exercer une pression sur votre province pour changer la loi (coût de la vie, plafonds de loyer et animaux)",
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
          id: "tribunal-accountability",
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

  function detectProvince() {
    const candidates = [
      document.getElementById("province-select"),
      document.getElementById("sel-province"),
      document.querySelector("select[name='province']"),
      document.querySelector("[data-active-province]")
    ];

    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!el) continue;
      const val = (el.value || el.getAttribute("data-active-province") || "").trim().toUpperCase();
      if (/^(ON|AB|BC|MB|NB|NL|NS|PE|QC|SK|NT|NU|YT)$/.test(val)) {
        return val;
      }
    }

    if (window.ONTARIO_NAVIGATOR_STATE && window.ONTARIO_NAVIGATOR_STATE.province) {
      const stateProv = String(window.ONTARIO_NAVIGATOR_STATE.province).trim().toUpperCase();
      if (/^(ON|AB|BC|MB|NB|NL|NS|PE|QC|SK|NT|NU|YT)$/.test(stateProv)) {
        return stateProv;
      }
    }

    return "ON";
  }

  function getActiveProfile(lang) {
    const code = detectProvince();
    if (PROVINCE_PROFILES[code] && PROVINCE_PROFILES[code][lang]) {
      return PROVINCE_PROFILES[code][lang];
    }
    return getFallbackProfile(code, lang);
  }

  function buildSpokenSectionText(ui, profile) {
    const parts = [
      ui.sectionTitle + " — " + profile.name + ".",
      ui.subtitle,
      ui.path1Heading + "."
    ];

    profile.path1.forEach(function (item) {
      parts.push(item.label + ". " + item.desc);
    });

    parts.push(ui.path2Heading + ".");
    parts.push(profile.lookupLabel + ". " + profile.lookupDesc);
    parts.push(profile.ministerLabel + ". " + profile.petitionLabel + ".");

    const activeTpl = ui.templates[selectedTemplateIdx] || ui.templates[0];
    parts.push(ui.customizerTitle + ". " + activeTpl.title + ".");

    return parts.join(" ");
  }

  function speakProvincialSection() {
    const lang = detectLang();
    const ui = UI_STRINGS[lang];
    const profile = getActiveProfile(lang);
    const spokenText = buildSpokenSectionText(ui, profile);
    const sectionLabel = ui.sectionTitle + " — " + profile.name;
    const statusEl = document.getElementById("p4z-prov-voice-status");

    const voiceApi = window.ONTARIO_NAVIGATOR_VOICE;
    if (voiceApi && typeof voiceApi.speakSection === "function") {
      voiceApi.speakSection(spokenText, {
        sectionId: "provincial-voice",
        sectionLabel: sectionLabel,
        statusEl: statusEl,
        lang: lang
      });
      return;
    }

    if (voiceApi && typeof voiceApi.speakText === "function") {
      voiceApi.speakText(spokenText, {
        sectionId: "provincial-voice",
        sectionLabel: sectionLabel,
        statusEl: statusEl,
        lang: lang
      });
      return;
    }

    if (window.speechSynthesis && typeof window.SpeechSynthesisUtterance !== "undefined") {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(spokenText);
      utt.lang = lang === "fr" ? "fr-CA" : "en-CA";
      window.speechSynthesis.speak(utt);
      if (statusEl) {
        statusEl.textContent =
          lang === "fr" ? "Lecture : " + sectionLabel + "..." : "Reading " + sectionLabel + "...";
      }
    }
  }

  function stopProvincialSectionAudio() {
    const lang = detectLang();
    const statusEl = document.getElementById("p4z-prov-voice-status");
    const voiceApi = window.ONTARIO_NAVIGATOR_VOICE;

    if (voiceApi && typeof voiceApi.stopSpeaking === "function") {
      voiceApi.stopSpeaking(statusEl);
      return;
    }

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (statusEl) {
      statusEl.textContent = lang === "fr" ? "Lecture arrêtée." : "Audio stopped.";
    }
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
        scroll-margin-top: 16px;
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
        margin: 0 0 14px 0;
        color: #334155;
      }
      .p4z-voice-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin-bottom: 14px;
      }
      .p4z-prov-voice-status {
        font-size: 0.85rem;
        font-weight: 600;
        color: #1b4965;
        min-height: 1.2em;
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
      .p4z-voice-btn {
        background: #334155;
        color: #ffffff;
        padding: 8px 13px;
        font-size: 0.88rem;
      }
      .p4z-voice-btn:hover, .p4z-voice-btn:focus {
        background: #1e293b;
        outline: 2px solid #94a3b8;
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
      body.high-contrast .p4z-prov-voice-status,
      body.high-contrast .p4z-status-line {
        color: #ffff00 !important;
      }
    `;
    document.head.appendChild(style);
  }

  function buildFinalLetter(ui, profile) {
    const tpl = ui.templates[selectedTemplateIdx] || ui.templates[0];
    const cleanPostal = (postalNote || "").trim();
    const locationLine = cleanPostal
      ? (profile.repTitle + " (" + profile.name + ") • Location / Postal: " + cleanPostal)
      : (profile.repTitle + " (" + profile.name + ")");
    const bodyWithLocation = tpl.body.replace("[Your Name]", "[Your Name]\n" + locationLine);
    return {
      subject: "[" + profile.name + "] " + tpl.subject,
      body: bodyWithLocation
    };
  }

  function render() {
    injectStyles();
    const lang = detectLang();
    const ui = UI_STRINGS[lang];
    const profile = getActiveProfile(lang);

    let wrapper = document.getElementById("p4z-provincial-wrapper");
    if (!wrapper) {
      wrapper = document.createElement("section");
      wrapper.id = "p4z-provincial-wrapper";
      wrapper.setAttribute("data-p4z-voice", "true");
      wrapper.setAttribute("aria-label", ui.sectionTitle);
      const aboutWrapper = document.getElementById("p4z-about-wrapper");
      if (aboutWrapper && aboutWrapper.parentNode) {
        aboutWrapper.parentNode.insertBefore(wrapper, aboutWrapper);
      } else {
        document.body.appendChild(wrapper);
      }
    }

    const path1Html = profile.path1.map(function (item) {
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
          '<a href="' + profile.lookupUrl + '" target="_blank" rel="noopener noreferrer">' + profile.lookupLabel + "</a>" +
          "<p>" + profile.lookupDesc + "</p>" +
        "</div>" +
        '<div class="p4z-prov-card">' +
          '<a href="' + profile.ministerUrl + '" target="_blank" rel="noopener noreferrer">' + profile.ministerLabel + "</a>" +
          '<p><a href="' + profile.petitionUrl + '" target="_blank" rel="noopener noreferrer">' + profile.petitionLabel + "</a></p>" +
        "</div>" +
      "</div>";

    const optionsHtml = ui.templates.map(function (item, idx) {
      const sel = idx === selectedTemplateIdx ? " selected" : "";
      return '<option value="' + idx + '"' + sel + ">" + item.title + "</option>";
    }).join("");

    const draft = buildFinalLetter(ui, profile);

    wrapper.innerHTML =
      '<div id="p4z-provincial-panel" data-readable="true">' +
        '<div class="p4z-prov-header">' +
          "<h3>" + ui.sectionTitle + " — " + profile.name + "</h3>" +
          '<span class="p4z-prov-badge">' + ui.zeroDataBadge + "</span>" +
        "</div>" +
        '<p class="p4z-prov-sub">' + ui.subtitle + "</p>" +
        '<div class="p4z-voice-bar">' +
          '<button type="button" id="p4z-prov-read" class="p4z-action-btn p4z-voice-btn">' + ui.readBtn + "</button>" +
          '<button type="button" id="p4z-prov-stop" class="p4z-action-btn p4z-voice-btn">' + ui.stopBtn + "</button>" +
          '<span id="p4z-prov-voice-status" class="p4z-prov-voice-status" role="status" aria-live="polite"></span>' +
        "</div>" +
        "<h4>" + ui.path1Heading + "</h4>" +
        '<div class="p4z-prov-grid">' + path1Html + "</div>" +
        "<h4>" + ui.path2Heading + "</h4>" +
        path2Html +
        '<div class="p4z-email-box">' +
          "<h4>" + ui.customizerTitle + "</h4>" +
          '<label for="p4z-tpl-select">' + ui.templateSelectLabel + "</label>" +
          '<select id="p4z-tpl-select" class="p4z-select">' + optionsHtml + "</select>" +
          '<div style="margin-top:10px;">' +
            '<input id="p4z-postal-input" type="text" class="p4z-input" placeholder="' + ui.postalPlaceholder + '" value="' + postalNote.replace(/"/g, "&quot;") + '" />' +
          "</div>" +
          '<textarea id="p4z-draft-body" class="p4z-textarea" aria-label="Preset Email Draft">' + draft.body + "</textarea>" +
          '<div class="p4z-email-controls">' +
            '<button type="button" id="p4z-open-mail" class="p4z-action-btn p4z-mail-btn">' + ui.openMailBtn + "</button>" +
            '<button type="button" id="p4z-copy-draft" class="p4z-action-btn p4z-copy-btn">' + ui.copyDraftBtn + "</button>" +
          "</div>" +
          (statusNotice ? '<div class="p4z-status-line">' + statusNotice + "</div>" : "") +
        "</div>" +
      "</div>";

    const readBtn = document.getElementById("p4z-prov-read");
    if (readBtn) {
      readBtn.addEventListener("click", speakProvincialSection);
    }

    const stopBtn = document.getElementById("p4z-prov-stop");
    if (stopBtn) {
      stopBtn.addEventListener("click", stopProvincialSectionAudio);
    }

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
          const curLang = detectLang();
          bodyArea.value = buildFinalLetter(UI_STRINGS[curLang], getActiveProfile(curLang)).body;
        }
      });
    }

    const openMailBtn = document.getElementById("p4z-open-mail");
    if (openMailBtn) {
      openMailBtn.addEventListener("click", function () {
        const curLang = detectLang();
        const currentT = UI_STRINGS[curLang];
        const currentProf = getActiveProfile(curLang);
        const currentTpl = currentT.templates[selectedTemplateIdx] || currentT.templates[0];
        const bodyArea = document.getElementById("p4z-draft-body");
        const finalBody = bodyArea ? bodyArea.value : buildFinalLetter(currentT, currentProf).body;
        const mailtoUrl =
          "mailto:?subject=" +
          encodeURIComponent("[" + currentProf.name + "] " + currentTpl.subject) +
          "&body=" +
          encodeURIComponent(finalBody);
        window.location.href = mailtoUrl;
      });
    }

    const copyBtn = document.getElementById("p4z-copy-draft");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const curLang = detectLang();
        const currentT = UI_STRINGS[curLang];
        const currentProf = getActiveProfile(curLang);
        const currentTpl = currentT.templates[selectedTemplateIdx] || currentT.templates[0];
        const bodyArea = document.getElementById("p4z-draft-body");
        const textToCopy =
          "Subject: [" +
          currentProf.name +
          "] " +
          currentTpl.subject +
          "\n\n" +
          (bodyArea ? bodyArea.value : buildFinalLetter(currentT, currentProf).body);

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
    let lastProv = detectProvince();

    const observer = new MutationObserver(function () {
      const currentLang = detectLang();
      const currentProv = detectProvince();
      if (currentLang !== lastLang || currentProv !== lastProv) {
        lastLang = currentLang;
        lastProv = currentProv;
        statusNotice = "";
        render();
      }
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    document.addEventListener("change", function () {
      const currentProv = detectProvince();
      if (currentProv !== lastProv) {
        lastProv = currentProv;
        statusNotice = "";
        render();
      }
    });

    document.addEventListener("click", function (e) {
      if (e.target && (e.target.id === "lang-toggle" || e.target.id === "btn-lang")) {
        setTimeout(function () {
          lastLang = detectLang();
          lastProv = detectProvince();
          statusNotice = "";
          render();
        }, 40);
      }
    });
  }

  window.P4ZProvincialVoice = {
    refresh: render,
    getProvince: detectProvince,
    speak: speakProvincialSection,
    stop: stopProvincialSectionAudio
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
