/* ==========================================================================
   CANADA RENTING LAWS NAVIGATOR — BILINGUAL DICTIONARY & ENGINE (EN / FR)
   Zero-Memory Client-Side Localization (No Cookies, No LocalStorage)
   ========================================================================== */
(function () {
  "use strict";

  window.NAVIGATOR_I18N = {
    en: {
      langCode: "en",
      langToggle: "FR",
      langToggleAria: "Passer en français",
      topLegalNoticeHtml: "<strong>Not Legal Advice:</strong> This navigator provides plain-language general residential tenancy information for tenants and landlords across all Canadian provinces and territories. It is not legal advice. For official forms, rulings, or legal representation, use the official provincial/territorial authority link below or select <strong>No</strong> on the welcome notice.",
      appTitle: "Canada Renting Laws Navigator",
      appSubtitle: "Plain-English provincial & territorial tenancy rule lookup",
      provinceLabel: "Select Province or Territory:",
      privacyBadgeHtml: "<strong>Zero-Data Privacy Shield:</strong> Everything runs locally on your device. Never enter your name, street address, or landlord's name—describe only the lease rule or situation.",
      checkerHeading: "1. Speak or Type Your Renting Situation",
      tapToSpeak: "Tap to Speak",
      readAloud: "Read Answer Aloud",
      voiceReady: "Ready (Voice or Text)",
      scenarioLabel: "Describe what your lease says or what your landlord or tenant situation involves:",
      scenarioPlaceholder: "Example: How much security deposit can my landlord ask for, or what rules apply to a rent increase...",
      checkBtn: "Check My Rights",
      copySearchBtn: "Copy Search",
      copySearchBufferNote: "Copied to clipboard only (not saved to a file; may be overwritten or cleared when keyboard history cycles).",
      clearBtn: "Clear",
      sampleChip1: "Sample: Security Deposit Cap",
      sampleChip2: "Sample: No-Pets & Pet Deposit",
      sampleChip3: "Sample: Rent Increase & Renewal",
      sampleQuery1: "How much security deposit or damage deposit can a landlord legally require?",
      sampleQuery2: "My lease has a strict no pets clause and the landlord wants a pet damage deposit.",
      sampleQuery3: "My landlord says I have to sign a new lease with a 5% rent increase or move out at the end of my fixed term.",
      clarifyTitle: "A Little More Context Will Give You an Exact Answer",
      clarifyIntro: "Your scenario is missing a few details that change how provincial law applies. Instead of guessing, please tap the options that match your situation or add a short note above:",
      clarifyRecheck: "Update & Re-Check",
      clarifySkip: "Show General Rules Anyway",
      resultsHeading: "2. Provincial Statutory Breakdown",
      encycHeading: "3. Provincial Renting Rules & Red-Flags Encyclopedia",
      encycSub: "Browse loaded tenancy rules for the currently selected province or territory.",
      encycSearchPlaceholder: "Search loaded rules (e.g., deposit, pets, rent increase, notice, repairs)...",
      filterAll: "All Rules",
      filterVoid: "Void / Unenforceable",
      filterConditional: "Conditional / Exceptions",
      filterOk: "Lawful / Enforceable",
      filterClarify: "Needs Clarification",
      badgeVoid: "UNENFORCEABLE / ILLEGAL",
      badgeConditional: "CONDITIONAL",
      badgeOk: "ALLOWED / LEGAL",
      badgeClarify: "CHECK DETAILS",
      whatChangesTitle: "What changes the outcome:",
      officialSourceLabel: "Official Act & Tribunal:",
      disclaimerTitle: "Educational Starting Point — Not Legal Advice",
      disclaimerBody: "This tool is a deterministic rule index, not an AI and not a lawyer. Nothing you enter is stored or transmitted. If you face an urgent lockout or eviction, contact your local community legal clinic or housing board.",
      modalTitle: "Notice — Not Legal Advice",
      modalBody: "This tool provides plain-language general residential tenancy information across Canadian provinces and territories and is not legal advice. For guidance on your specific situation, consult a licensed lawyer or paralegal or check your province's official tenancy authority.",
      modalNoBtn: "No — Go to Official Authority",
      modalYesBtn: "Yes, I Understand",
      diagBtn: "System Diagnostics & Law Check",
      reportBtn: "Report Technical Issue",
      copyDiagBtn: "Copy Diagnostic Report",
      emailDiagBtn: "Email Anonymous Report to Creator",
      frFallbackNote: "",
      provinces: {
        ON: "Ontario (RTA, 2006 / LTB)",
        AB: "Alberta (RTA / RTDRS)",
        BC: "British Columbia (RTA / RTB)",
        MB: "Manitoba (RTA / RTB)",
        NB: "New Brunswick (RTA / TLRO)",
        NL: "Newfoundland and Labrador (RTA, 2018 / Service NL)",
        NS: "Nova Scotia (RTA / Residential Tenancies)",
        PE: "Prince Edward Island (RTA / IRAC)",
        QC: "Quebec (Civil Code / TAL)",
        SK: "Saskatchewan (RTA, 2006 / ORT)",
        NT: "Northwest Territories (RTA / Rental Office)",
        NU: "Nunavut (RTA / Rental Office)",
        YT: "Yukon (RTA / Residential Tenancies Office)"
      }
    },
    fr: {
      langCode: "fr",
      langToggle: "EN",
      langToggleAria: "Switch to English",
      topLegalNoticeHtml: "<strong>Ceci n’est pas un avis juridique :</strong> Ce navigateur fournit des renseignements généraux en langage clair sur la location résidentielle pour les locataires et propriétaires partout au Canada. Pour les formulaires officiels, décisions ou conseils juridiques, utilisez le lien officiel ci-dessous ou sélectionnez <strong>Non</strong> sur l’avis de bienvenue.",
      appTitle: "Navigateur des lois sur la location au Canada",
      appSubtitle: "Recherche simple des règles provinciales et territoriales sur le logement",
      provinceLabel: "Sélectionnez une province ou un territoire :",
      privacyBadgeHtml: "<strong>Bouclier de confidentialité zéro donnée :</strong> Tout fonctionne localement sur votre appareil. N’inscrivez jamais votre nom, votre adresse ni le nom de votre propriétaire — décrivez uniquement la règle ou la situation.",
      checkerHeading: "1. Dictez ou décrivez votre situation de logement",
      tapToSpeak: "Appuyer pour parler",
      readAloud: "Lire la réponse à voix haute",
      voiceReady: "Prêt (Voix ou Texte)",
      scenarioLabel: "Décrivez ce que prévoit votre bail ou votre situation avec le propriétaire ou le locataire :",
      scenarioPlaceholder: "Exemple : Quel dépôt de garantie mon propriétaire peut-il exiger, ou quelles règles s’appliquent à une hausse de loyer...",
      checkBtn: "Vérifier vos droits",
      copySearchBtn: "Copier la recherche",
      copySearchBufferNote: "Copié dans le presse-papiers uniquement (non enregistré dans un fichier ; peut être écrasé ou effacé lorsque l’historique du clavier défile).",
      clearBtn: "Effacer",
      sampleChip1: "Exemple : Plafond du dépôt de garantie",
      sampleChip2: "Exemple : Interdiction d’animaux et dépôt",
      sampleChip3: "Exemple : Hausse de loyer et renouvellement",
      sampleQuery1: "Quel dépôt de garantie ou dépôt pour dommages un propriétaire peut-il légalement exiger ?",
      sampleQuery2: "Mon bail contient une clause stricte interdisant les animaux et le propriétaire exige un dépôt pour animal.",
      sampleQuery3: "Mon propriétaire dit que je dois signer un nouveau bail avec une hausse de loyer de 5 % ou quitter à la fin du bail.",
      clarifyTitle: "Quelques précisions permettront une réponse exacte",
      clarifyIntro: "Il manque certains détails qui changent l’application de la loi provinciale ou territoriale. Sélectionnez les options qui correspondent à votre situation ou ajoutez une courte note ci-dessus :",
      clarifyRecheck: "Mettre à jour et revérifier",
      clarifySkip: "Afficher les règles générales quand même",
      resultsHeading: "2. Analyse des règles législatives",
      encycHeading: "3. Encyclopédie des règles de location et signaux d’alerte",
      encycSub: "Parcourez les règles de location chargées pour la province ou le territoire sélectionné.",
      encycSearchPlaceholder: "Rechercher dans les règles (ex. : dépôt, animaux, hausse de loyer, avis, réparations)...",
      filterAll: "Toutes les règles",
      filterVoid: "Nul / Inapplicable",
      filterConditional: "Conditionnel / Exceptions",
      filterOk: "Permis / Légal",
      filterClarify: "À préciser",
      badgeVoid: "ILLÉGAL / NUL ET NON AVENU",
      badgeConditional: "CONDITIONNEL",
      badgeOk: "PERMIS / LÉGAL",
      badgeClarify: "VÉRIFIER LES CONDITIONS",
      whatChangesTitle: "Ce qui change le résultat :",
      officialSourceLabel: "Loi et tribunal officiels :",
      disclaimerTitle: "Point de départ éducatif — Ceci ne constitue pas un avis juridique",
      disclaimerBody: "Cet outil est un index déterministe de règles, et non une IA ni un avocat. Aucune donnée saisie n’est sauvegardée ou transmise. En cas d’expulsion urgente ou de changement de serrure, contactez votre clinique juridique communautaire ou votre tribunal du logement.",
      modalTitle: "Avis — Ceci ne constitue pas un avis juridique",
      modalBody: "Cet outil fournit des renseignements généraux en langage clair sur la location résidentielle au Canada et ne constitue pas un avis juridique. Pour toute situation particulière, consultez un avocat, un parajuriste ou l’organisme officiel de votre province ou territoire.",
      modalNoBtn: "Non — Aller vers l’organisme officiel",
      modalYesBtn: "Oui, je comprends",
      diagBtn: "Diagnostics système et vérification des lois",
      reportBtn: "Signaler un problème technique",
      copyDiagBtn: "Copier le rapport de diagnostic",
      emailDiagBtn: "Envoyer un rapport anonyme au créateur",
      frFallbackNote: "Mode français actif : l’interface et les règles affichées ci-dessous sont traduites en français (les renvois d’articles correspondent aux lois officielles).",
      provinces: {
        ON: "Ontario (Loi de 2006 sur la location à usage d’habitation / CLI)",
        AB: "Alberta (RTA / RTDRS)",
        BC: "Colombie-Britannique (RTA / RTB)",
        MB: "Manitoba (RTA / RTB)",
        NB: "Nouveau-Brunswick (Loi sur la location de locaux d’habitation / TLRO)",
        NL: "Terre-Neuve-et-Labrador (RTA, 2018 / Service NL)",
        NS: "Nouvelle-Écosse (RTA / Residential Tenancies)",
        PE: "Île-du-Prince-Édouard (RTA / IRAC)",
        QC: "Québec (Code civil du Québec / TAL)",
        SK: "Saskatchewan (RTA, 2006 / ORT)",
        NT: "Territoires du Nord-Ouest (Loi sur la location / Bureau de location)",
        NU: "Nunavut (RTA / Bureau des tenures résidentielles)",
        YT: "Yukon (RTA / Bureau des tenures résidentielles)"
      }
    }
  };

  /* Exact French Translations for Full Rule Cards (Keyed by Normalized English Title) */
  var EXACT_RULE_FR = {
    "no pets lease clauses pet bans": {
      title: "Clauses « animaux interdits » dans le bail et interdiction d’animaux",
      summary: "Dans une location résidentielle standard en Ontario, une clause « animaux interdits » dans un bail est nulle et ne peut pas servir à expulser un locataire parce qu’il possède un animal.",
      action: "Des exceptions s’appliquent si le logement est situé dans une copropriété (condominium) dotée de règlements valides restreignant les animaux ou si une ordonnance de la CLI s’applique (p. ex., allergies graves ou animal dangereux en vertu de l’art. 76 de la Loi). Vérifiez les règlements de la copropriété avant d’emménager."
    },
    "pet deposits damage deposits cleaning fees": {
      title: "Dépôts pour animaux, dépôts pour dommages et frais de nettoyage",
      summary: "Les propriétaires ne peuvent pas exiger de dépôt pour animal, de dépôt de garantie ou pour dommages, ni de frais obligatoires de nettoyage. Seuls un dépôt pour le dernier mois de loyer (maximum un mois de loyer) et un dépôt remboursable pour clé ou puce d’accès (au coût réel de remplacement) sont permis.",
      action: "Si un dépôt illégal a été perçu, vous pouvez en demander le remboursement par écrit ou déposer une requête auprès de la Commission de la location immobilière (CLI) pour le récupérer."
    },
    "mandatory post dated cheques or pre authorized payments": {
      title: "Chèques postdatés ou paiements préautorisés obligatoires",
      summary: "Un propriétaire ne peut pas exiger de chèques postdatés ni de paiements préautorisés (débit ou crédit automatique) comme condition pour conclure ou poursuivre une location.",
      action: "Le locataire et le propriétaire peuvent convenir ensemble d’un mode de paiement pratique, mais vous ne pouvez pas être forcé de fournir des chèques postdatés ou d’accepter le prélèvement automatique."
    },
    "forced lease renewal new fixed term or move out at term end": {
      title: "Renouvellement forcé du bail, nouveau terme fixe ou obligation de quitter à la fin du bail",
      summary: "Lorsqu’un bail à durée déterminée (comme un bail d’un an) prend fin, il se transforme automatiquement en location au mois aux mêmes conditions. Un propriétaire ne peut pas vous obliger à signer un nouveau bail ni à quitter le logement simplement parce que la période fixe est terminée.",
      action: "Si vous choisissez de mettre fin à une location au mois, vous devez généralement donner un préavis écrit d’au moins 60 jours au moyen du formulaire N9 de la CLI, aligné sur la fin d’une période de location."
    },
    "annual rent increase guideline 90 day notice 2026 2 1 2027 1 9": {
      title: "Taux légal annuel d’augmentation de loyer et préavis de 90 jours (2026 : 2,1 % | 2027 : 1,9 %)",
      summary: "Pour les logements soumis au contrôle des loyers (occupés à des fins résidentielles pour la première fois au plus tard le 15 novembre 2018), les hausses de loyer sont plafonnées au taux directeur provincial (2,1 % en 2026 ; 1,9 % en 2027) sans autorisation de la CLI, au moins 12 mois après l’emménagement ou la dernière hausse, avec un préavis écrit d’au moins 90 jours sur le formulaire officiel. Les logements occupés pour la première fois après le 15 novembre 2018 sont exemptés du plafond en pourcentage, mais exigent tout de même 12 mois entre les hausses et un préavis écrit de 90 jours.",
      action: "Vérifiez si la première occupation date d’au plus tard le 15 novembre 2018, confirmez qu’au moins 12 mois se sont écoulés et qu’un préavis de 90 jours a été remis sur le formulaire N1 (ou N2 si exempté), puis consultez les formulaires de la CLI."
    },
    "repairs maintenance repair deductible clauses": {
      title: "Réparations, entretien et clauses de franchise de réparation",
      summary: "Les propriétaires doivent maintenir le logement locatif ainsi que les services et appareils essentiels en bon état de réparation et propres à l’habitation, même si le locataire connaissait un problème avant d’emménager. Les clauses transférant aux locataires les coûts d’entretien courant ou une franchise de réparation sont généralement nulles.",
      action: "Les locataires sont responsables de la propreté courante et de la réparation des dommages causés volontairement ou par négligence par eux-mêmes ou leurs invités. Signalez rapidement par écrit tout besoin de réparation."
    },
    "24 hour written notice for landlord entry 8 00 a m 8 00 p m": {
      title: "Préavis écrit de 24 heures pour l’entrée du propriétaire (8 h à 20 h)",
      summary: "Sauf en cas d’urgence ou avec le consentement du locataire au moment de l’entrée, le propriétaire doit donner un préavis écrit d’au moins 24 heures indiquant un motif valide et une plage horaire raisonnable entre 8 h et 20 h.",
      action: "Propriétaires : indiquez par écrit la date, la plage horaire (8 h à 20 h) et le motif autorisé au moins 24 heures à l’avance. Locataires : documentez toute entrée sans préavis ou non conforme."
    },
    "banning overnight guests or charging guest fees": {
      title: "Interdiction d’invités pour la nuit ou frais supplémentaires pour visiteurs",
      summary: "Un propriétaire ne peut pas interdire les invités ni exiger des frais supplémentaires pour des visiteurs occasionnels ou des invités passant la nuit dans un logement régi par la Loi.",
      action: "Veillez à ce que vos invités ne causent pas de dommages matériels graves, d’actes illégaux ni de perturbation déraisonnable pour les autres occupants."
    },
    "shared kitchen or bathroom with owner rta exemption": {
      title: "Cuisine ou salle de bain partagée avec le propriétaire (exemption de la Loi)",
      summary: "Si un locataire doit partager une cuisine ou une salle de bain avec le propriétaire ou avec le conjoint, les parents ou les enfants du propriétaire, le logement est généralement exempté de la plupart des protections de la Loi sur la location à usage d’habitation.",
      action: "Clarifiez les modalités de cohabitation et consignez par écrit dès le départ des règles claires concernant le logement et l’occupation."
    },
    "mandatory ontario standard lease form 2229e": {
      title: "Bail standard obligatoire de l’Ontario (Formulaire 2229F)",
      summary: "La plupart des baux résidentiels conclus à compter du 30 avril 2018 doivent utiliser le formulaire obligatoire de bail standard de l’Ontario. Si le propriétaire ne le fournit pas dans les 21 jours suivant la demande écrite du locataire, des règles précises de retenue de loyer peuvent s’appliquer.",
      action: "Propriétaires : utilisez la version officielle en vigueur du bail standard de l’Ontario. Locataires : formulez toute demande de bail standard par écrit et conservez-en une copie."
    },
    "lockouts changing locks without consent utility shutoffs": {
      title: "Expulsions illégales, changement de serrures sans consentement et coupure des services publics",
      summary: "Un propriétaire ne peut pas verrouiller l’accès au logement, changer les serrures sans consentement ou autorisation légale, ni couper délibérément le chauffage, l’eau ou l’électricité — même en cas de loyer impayé. Seule la CLI peut ordonner une expulsion, exécutée par le Bureau d’exécution des actes de procédure (shérif).",
      action: "En cas de verrouillage illégal ou de coupure des services essentiels, contactez immédiatement l’Unité de l’application des mesures législatives en matière de location (1-888-772-9277) et obtenez de l’aide juridique."
    },
    "unpaid rent notice form n4 7 day notice rule as of sept 21 2026": {
      title: "Avis pour loyer impayé (Formulaire N4 — Règle du préavis de 7 jours au 21 sept. 2026)",
      summary: "Attendez le lendemain de l’échéance du loyer avant de signifier le formulaire N4. En vertu des règles de la CLI en vigueur le 21 septembre 2026, le formulaire N4 prévoit un délai de préavis de 7 jours (plus les délais postaux ou de signification applicables) pour payer le loyer intégralement avant le dépôt d’une requête L1.",
      action: "Utilisez le formulaire N4 en vigueur (2026/09), calculez soigneusement les dates de résiliation et de signification, et n’incluez que les montants de loyer légalement exigibles."
    },
    "landlord s own use form n12 good faith sept 21 2026 notice compensation rule": {
      title: "Reprise du logement par le propriétaire (Formulaire N12 — Bonne foi et règle préavis/indemnité du 21 sept. 2026)",
      summary: "Un propriétaire (ou un membre admissible de sa famille ou un aidant) peut demander la reprise du logement pour l’habiter personnellement de bonne foi pendant au moins 12 mois. Selon les modifications entrées en vigueur le 21 septembre 2026, un préavis d’au moins 120 jours pour usage personnel ou familial dispense de l’indemnité d’un mois de loyer, tandis qu’un préavis de 60 jours exige toujours cette indemnité.",
      action: "Confirmez une intention authentique et de bonne foi, choisissez le délai de préavis et la règle d’indemnisation appropriés sur le formulaire N12 en vigueur, et déposez une requête L2 auprès de la CLI au besoin."
    },
    "unauthorized occupants remaining after tenant leaves form a2": {
      title: "Occupants non autorisés demeurant dans le logement après le départ du locataire (Formulaire A2)",
      summary: "Si un locataire quitte le logement ou cède l’occupation sans consentement et qu’une personne non autorisée demeure sur place, le propriétaire peut déposer une requête auprès de la CLI au moyen du formulaire A2 — généralement dans les 60 jours suivant la découverte de l’occupation non autorisée — à condition de ne pas accepter de loyer d’une manière qui créerait une nouvelle location.",
      action: "Documentez soigneusement les dates, évitez d’accepter un loyer pouvant créer une nouvelle location et déposez rapidement le formulaire A2 auprès de la CLI."
    },
    "security deposits key deposits post dated cheques prohibited": {
      title: "Dépôts de garantie, dépôts pour clés et chèques postdatés interdits",
      summary: "Au Québec, un propriétaire ne peut pas exiger de dépôt de garantie, de dépôt pour dommages, de dépôt pour clés ni de chèques postdatés. Seul le paiement du premier mois de loyer (ne dépassant pas un mois) peut être exigé d’avance.",
      action: "Refusez par écrit toute demande de dépôt de garantie ou de dépôt pour clés en citant l’art. 1904 du Code civil du Québec, ou adressez-vous au Tribunal administratif du logement (TAL) pour récupérer un dépôt illégal."
    },
    "rent increase lease modification notice windows": {
      title: "Délais d’avis de hausse de loyer et de modification du bail",
      summary: "Pour un bail de 12 mois, le propriétaire doit envoyer un avis écrit d’augmentation de loyer ou de modification du bail de 3 à 6 mois avant la fin du bail. Le locataire dispose d’un mois après réception de l’avis pour refuser la hausse tout en renouvelant le bail ; en cas de refus, le propriétaire a un mois pour demander au TAL de fixer le loyer.",
      action: "Vérifiez la date de réception de l’avis écrit. Envoyez un refus écrit avec preuve de réception dans le délai d’un mois si vous souhaitez demeurer dans le logement et contester la hausse devant le TAL."
    },
    "urgent repairs habitability maintenance": {
      title: "Réparations urgentes et maintien de l’habitabilité",
      summary: "Le propriétaire doit délivrer et maintenir le logement en bon état d’habitabilité. Si une réparation urgente et nécessaire (comme une panne de chauffage ou une fuite majeure) survient et que le propriétaire est introuvable ou n’agit pas rapidement, le locataire peut entreprendre les réparations urgentes raisonnables et en réclamer le remboursement documenté.",
      action: "Avisez immédiatement le propriétaire par écrit et conservez tous les messages datés, photos et reçus détaillés avant de déduire le coût d’une réparation urgente."
    },
    "eviction repossession notice deadlines": {
      title: "Délais d’avis d’éviction et de reprise du logement",
      summary: "Au Québec, le bail se reconduit automatiquement à moins qu’un avis conforme ne soit donné. Pour une reprise du logement par le propriétaire ou une subdivision/démolition/agrandissement, un avis écrit est généralement requis au moins 6 mois avant la fin d’un bail de 12 mois, et toute contestation nécessite l’autorisation du TAL.",
      action: "Vérifiez le délai et le motif inscrits sur l’avis selon les règles du TAL ; répondez par écrit dans le mois suivant la réception d’un avis de reprise ou d’éviction."
    },
    "security deposit cap 1 month s rent 7 business day return": {
      title: "Plafond du dépôt de garantie (1 mois de loyer) et remboursement en 7 jours ouvrables",
      summary: "En Saskatchewan, le dépôt de garantie ne peut pas dépasser l’équivalent d’un mois de loyer. Dans les 7 jours ouvrables suivant la fin de la location, le propriétaire doit soit rembourser la totalité du dépôt avec les intérêts courus, soit signifier un avis écrit de réclamation au locataire et à l’Office of Residential Tenancies (ORT).",
      action: "Fournissez une adresse de réexpédition à votre départ et déposez une demande auprès de l’ORT si le dépôt ou l’avis de réclamation n’est pas transmis dans les 7 jours ouvrables."
    },
    "rent increase notice periods no percentage cap": {
      title: "Délais de préavis de hausse de loyer (aucun plafond en pourcentage)",
      summary: "La Saskatchewan n’impose aucun plafond légal en pourcentage aux hausses de loyer, mais le loyer ne peut pas être augmenté pendant un bail à durée déterminée sauf stipulation contraire au bail. Pour les locations périodiques, le propriétaire doit donner un préavis écrit d’au moins 12 mois (ou de 6 mois s’il est membre en règle d’une association reconnue de propriétaires).",
      action: "Vérifiez si le propriétaire est membre d’une association reconnue (p. ex., SKLA) et confirmez le délai de préavis obligatoire de 6 ou 12 mois."
    },
    "proper statutory notice ort eviction orders": {
      title: "Préavis légal obligatoire et ordonnances d’expulsion de l’ORT",
      summary: "Un propriétaire ne peut pas verrouiller l’accès au logement ni saisir les biens d’un locataire sans une ordonnance officielle de possession rendue par l’Office of Residential Tenancies (ORT). Un préavis écrit valide doit être signifié au moyen des formulaires approuvés.",
      action: "Vérifiez le formulaire et le délai indiqués sur l’avis reçu ; déposez une contestation auprès de l’ORT avant l’échéance du préavis si vous contestez l’expulsion."
    },
    "rent increase frequency once per 12 months 3 months notice": {
      title: "Fréquence des hausses de loyer (une fois par 12 mois) et préavis de 3 mois",
      summary: "Le propriétaire ne peut augmenter le loyer qu’une seule fois par période de 12 mois et doit donner au locataire un préavis écrit d’au moins 3 mois avant l’entrée en vigueur de la hausse.",
      action: "Vérifiez la date de la dernière augmentation de loyer et assurez-vous qu’un préavis écrit d’au moins 3 mois complets a été remis."
    },
    "security pet deposit limits and 10 day accounting": {
      title: "Plafonds des dépôts de garantie / pour animaux et décompte en 10 jours",
      summary: "Le dépôt de garantie ne peut pas dépasser un mois de loyer (plus un dépôt optionnel pour animal allant jusqu’à 50 % d’un mois de loyer si les animaux sont permis). Les dépôts portent intérêt et doivent être remboursés ou justifiés par un relevé détaillé dans les 10 jours suivant le départ du locataire.",
      action: "Remplissez des rapports d’inspection à l’entrée et à la sortie et communiquez avec le Bureau de location si le dépôt est retenu après 10 jours sans justification détaillée."
    },
    "termination eviction only by rental officer order": {
      title: "Résiliation et expulsion uniquement sur ordonnance d’un agent de location",
      summary: "Un propriétaire ne peut pas expulser de force un locataire ni changer les serrures sans une ordonnance officielle de résiliation et d’expulsion rendue par un agent de location après audience.",
      action: "Communiquez immédiatement avec le Bureau de location en cas de menace de verrouillage illégal ou d’avis de résiliation irrégulier."
    },
    "security deposit cap 1 month s rent 10 day return": {
      title: "Plafond du dépôt de garantie (1 mois de loyer) et remboursement en 10 jours",
      summary: "Le dépôt de garantie ne peut pas dépasser un mois de loyer, porte intérêt au taux réglementaire et doit être remboursé ou justifié par un relevé détaillé des retenues dans les 10 jours suivant le départ du locataire.",
      action: "Conservez les rapports d’inspection signés et adressez-vous au Bureau des tenures résidentielles si un dépôt est retenu sans décompte approprié après 10 jours."
    },
    "habitability repairs rental officer eviction orders": {
      title: "Habitabilité, réparations et ordonnances d’expulsion de l’agent de location",
      summary: "Le propriétaire doit maintenir les lieux loués en bon état de réparation et propres à l’habitation. Un locataire ne peut pas être expulsé sans une ordonnance rendue par un agent de location.",
      action: "Documentez les problèmes d’entretien par écrit et communiquez avec le Bureau des tenures résidentielles pour tout différend relatif aux réparations ou à la résiliation."
    }
  };

  /* Deterministic Bilingual Phrase Replacements for Rules in All Other Provinces/Territories */
  var PHRASE_MAP_FR = [
    [/Residential Tenancies Act,\s*2006/gi, "Loi de 2006 sur la location à usage d’habitation"],
    [/Residential Tenancies Act,\s*2018\s*\(NL\)/gi, "Loi de 2018 sur la location résidentielle (T.-N.-L.)"],
    [/Residential Tenancies Act\s*\(Alberta\)/gi, "Loi sur la location résidentielle (Alberta)"],
    [/Residential Tenancy Act\s*\(BC\)/gi, "Loi sur la location résidentielle (C.-B.)"],
    [/The Residential Tenancies Act\s*\(Manitoba\)/gi, "Loi sur la location à usage d’habitation (Manitoba)"],
    [/Residential Tenancies Act\s*\(New Brunswick\)/gi, "Loi sur la location de locaux d’habitation (N.-B.)"],
    [/Residential Tenancies Act\s*\(Nova Scotia\)/gi, "Loi sur la location résidentielle (Nouvelle-Écosse)"],
    [/Residential Tenancy Act\s*\(PEI\)/gi, "Loi sur la location résidentielle (Î.-P.-É.)"],
    [/Civil Code of Québec\s*\(CCQ\s*—\s*Lease of a Dwelling\)/gi, "Code civil du Québec (CCQ — Louage d’un logement)"],
    [/The Residential Tenancies Act,\s*2006\s*\(Saskatchewan\)/gi, "Loi de 2006 sur la location résidentielle (Saskatchewan)"],
    [/Residential Tenancies Act\s*\(Northwest Territories\)/gi, "Loi sur la location résidentielle (Territoires du Nord-Ouest)"],
    [/Residential Tenancies Act\s*\(Nunavut\)/gi, "Loi sur la location résidentielle (Nunavut)"],
    [/Residential Landlord and Tenant Act\s*\(Yukon\)/gi, "Loi sur la location résidentielle (Yukon)"],
    [/Landlord and Tenant Board\s*\(LTB\)/gi, "Commission de la location immobilière (CLI)"],
    [/Residential Tenancy Dispute Resolution Service\s*\(RTDRS\)/gi, "Service de règlement des différends locatifs (RTDRS)"],
    [/Residential Tenancy Branch\s*\(RTB\)/gi, "Direction de la location résidentielle (RTB)"],
    [/Residential Tenancies Branch\s*\(RTB Manitoba\)/gi, "Direction de la location à usage d’habitation (RTB Manitoba)"],
    [/Residential Tenancies Tribunal\s*\(SNB\)/gi, "Tribunal sur la location de locaux d’habitation (SNB)"],
    [/Residential Tenancies Office\s*\(Digital Government and Service NL\)/gi, "Bureau de la location résidentielle (Service NL)"],
    [/Residential Tenancies Program\s*\(Service Nova Scotia\)/gi, "Programme de location résidentielle (Service Nouvelle-Écosse)"],
    [/Island Regulatory and Appeals Commission\s*\(IRAC\)\s*\/\s*Residential Rental Property/gi, "Commission de réglementation et d’appels de l’Île (IRAC)"],
    [/Office of Residential Tenancies\s*\(ORT\)/gi, "Bureau de la location résidentielle (ORT)"],
    [/Rental Office\s*\(NWT\)/gi, "Bureau de location (T.N.-O.)"],
    [/Rental Office\s*\(Nunavut\)/gi, "Bureau des tenures résidentielles (Nunavut)"],
    [/Residential Tenancies Office\s*\(Yukon\)/gi, "Bureau des tenures résidentielles (Yukon)"],
    [/Security Deposit/gi, "Dépôt de garantie"],
    [/Damage Deposit/gi, "Dépôt pour dommages"],
    [/Pet Damage Deposit/gi, "Dépôt pour dommages causés par un animal"],
    [/Pet Deposit/gi, "Dépôt pour animal"],
    [/Rent Increase/gi, "Hausse de loyer"],
    [/Notice to Quit|Notice to End Tenancy|Eviction Notice/gi, "Avis d’expulsion / de résiliation"],
    [/Landlord Entry/gi, "Entrée du propriétaire"],
    [/Repairs and Maintenance|Repairs & Maintenance/gi, "Réparations et entretien"],
    [/Fixed-Term Lease|Fixed Term Lease/gi, "Bail à durée déterminée"],
    [/Month-to-Month/gi, "Au mois"],
    [/Subletting and Assignment|Sublet and Assignment/gi, "Sous-location et cession de bail"],
    [/Unpaid Rent/gi, "Loyer impayé"],
    [/Landlord's Own Use/gi, "Reprise du logement par le propriétaire"],
    [/Lockouts and Utility Shutoffs|Lockouts & Utility Shutoffs/gi, "Verrouillage illégal et coupure des services publics"],
    [/\bLandlords cannot\b/gi, "Les propriétaires ne peuvent pas"],
    [/\bA landlord cannot\b/gi, "Un propriétaire ne peut pas"],
    [/\bLandlords must\b/gi, "Les propriétaires doivent"],
    [/\bA landlord must\b/gi, "Un propriétaire doit"],
    [/\bTenants must\b/gi, "Les locataires doivent"],
    [/\bA tenant must\b/gi, "Un locataire doit"],
    [/\bwritten notice\b/gi, "préavis écrit"],
    [/\bone month's rent\b/gi, "un mois de loyer"],
    [/\bhalf a month's rent\b/gi, "un demi-mois de loyer"],
    [/\bsecurity deposit\b/gi, "dépôt de garantie"],
    [/\bdamage deposit\b/gi, "dépôt pour dommages"],
    [/\bpet deposit\b/gi, "dépôt pour animal"],
    [/\brent increase\b/gi, "hausse de loyer"],
    [/\bfixed-term tenancy\b/gi, "location à durée déterminée"],
    [/\bmonth-to-month tenancy\b/gi, "location au mois"],
    [/\bvital services\b/gi, "services essentiels"],
    [/\bfor habitability|fit for habitation\b/gi, "propre à l’habitation"],
    [/\bRTA s\.\s*/g, "Loi, art. "]
  ];

  var currentLang = "en";
  var isTranslatingDom = false;
  var domObserver = null;
  var observerDebounceTimer = null;

  var CHIP_TO_QUERY_MAP = {
    sampleChip1: "sampleQuery1",
    sampleChip2: "sampleQuery2",
    sampleChip3: "sampleQuery3"
  };

  function normalizeRuleKey(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function applyPhraseMapFr(text) {
    var out = String(text || "");
    for (var i = 0; i < PHRASE_MAP_FR.length; i++) {
      out = out.replace(PHRASE_MAP_FR[i][0], PHRASE_MAP_FR[i][1]);
    }
    return out;
  }

  function translateRuleCardToFr(card) {
    if (!card || card.getAttribute("data-fr-translated") === "true") return;

    if (!card.hasAttribute("data-en-html")) {
      card.setAttribute("data-en-html", card.innerHTML);
    }

    var h3 = card.querySelector("h3");
    var paragraphs = card.querySelectorAll("p");
    if (!h3) {
      card.setAttribute("data-fr-translated", "true");
      return;
    }

    var span = h3.querySelector("span");
    var citationText = span ? span.textContent : "";
    var rawTitle = "";
    for (var n = 0; n < h3.childNodes.length; n++) {
      if (h3.childNodes[n].nodeType === 3) {
        rawTitle += h3.childNodes[n].textContent;
      }
    }
    rawTitle = rawTitle.trim();

    var exact = EXACT_RULE_FR[normalizeRuleKey(rawTitle)];
    var translatedTitle = exact ? exact.title : applyPhraseMapFr(rawTitle);
    var translatedCitation = applyPhraseMapFr(citationText);

    h3.textContent = translatedTitle + " ";
    if (span) {
      span.textContent = translatedCitation;
      h3.appendChild(span);
    }

    if (paragraphs.length >= 1) {
      var rawSummary = paragraphs[0].textContent.trim();
      paragraphs[0].textContent = exact ? exact.summary : applyPhraseMapFr(rawSummary);
    }

    if (paragraphs.length >= 2) {
      var strongEl = paragraphs[1].querySelector("strong");
      var rawAction = "";
      for (var k = 0; k < paragraphs[1].childNodes.length; k++) {
        if (paragraphs[1].childNodes[k].nodeType === 3) {
          rawAction += paragraphs[1].childNodes[k].textContent;
        }
      }
      rawAction = rawAction.trim();
      var translatedAction = exact ? exact.action : applyPhraseMapFr(rawAction);

      paragraphs[1].textContent = "";
      if (strongEl) {
        strongEl.textContent = "Étape pratique suivante :";
        paragraphs[1].appendChild(strongEl);
        paragraphs[1].appendChild(document.createTextNode(" " + translatedAction));
      } else {
        paragraphs[1].textContent = translatedAction;
      }
    }

    card.setAttribute("data-fr-translated", "true");
  }

  function observeTargetContainers() {
    if (!domObserver) return;
    var targets = ["results-list", "encyclopedia-list", "province-board-banner"];
    for (var i = 0; i < targets.length; i++) {
      var el = document.getElementById(targets[i]);
      if (el) {
        domObserver.observe(el, { childList: true, subtree: true });
      }
    }
  }

  function translateDynamicPanelsToFr() {
    if (currentLang !== "fr" || isTranslatingDom) return;
    isTranslatingDom = true;

    // Disconnect observer while mutating DOM so innerHTML/textContent changes NEVER trigger an infinite loop
    if (domObserver) {
      domObserver.disconnect();
    }

    try {
      var banner = document.getElementById("province-board-banner");
      if (banner && banner.innerHTML && banner.getAttribute("data-fr-rendered") !== "true") {
        banner.setAttribute("data-en-html", banner.innerHTML);
        banner.innerHTML = applyPhraseMapFr(banner.innerHTML);
        banner.setAttribute("data-fr-rendered", "true");
      }

      var cards = document.querySelectorAll("#results-list .result-card, #encyclopedia-list .result-card");
      for (var i = 0; i < cards.length; i++) {
        translateRuleCardToFr(cards[i]);
      }
    } finally {
      if (domObserver && typeof domObserver.takeRecords === "function") {
        domObserver.takeRecords();
      }
      isTranslatingDom = false;
      if (currentLang === "fr") {
        observeTargetContainers();
      }
    }
  }

  function restoreDynamicPanelsToEn() {
    if (isTranslatingDom) return;
    isTranslatingDom = true;

    if (domObserver) {
      domObserver.disconnect();
    }

    try {
      var banner = document.getElementById("province-board-banner");
      if (banner && banner.hasAttribute("data-en-html")) {
        banner.innerHTML = banner.getAttribute("data-en-html");
        banner.removeAttribute("data-en-html");
        banner.removeAttribute("data-fr-rendered");
      }

      var cards = document.querySelectorAll("#results-list .result-card, #encyclopedia-list .result-card");
      for (var i = 0; i < cards.length; i++) {
        if (cards[i].hasAttribute("data-en-html")) {
          cards[i].innerHTML = cards[i].getAttribute("data-en-html");
          cards[i].removeAttribute("data-en-html");
          cards[i].removeAttribute("data-fr-translated");
        }
      }
    } finally {
      if (domObserver && typeof domObserver.takeRecords === "function") {
        domObserver.takeRecords();
      }
      isTranslatingDom = false;
    }
  }

  function startDomTranslationObserver() {
    if (typeof MutationObserver === "undefined") return;
    if (!domObserver) {
      domObserver = new MutationObserver(function () {
        if (currentLang !== "fr" || isTranslatingDom) return;
        clearTimeout(observerDebounceTimer);
        observerDebounceTimer = setTimeout(function () {
          translateDynamicPanelsToFr();
        }, 30);
      });
    }
    if (currentLang === "fr") {
      observeTargetContainers();
    }
  }

  function applyLanguage(lang) {
    var dict = window.NAVIGATOR_I18N[lang] ? window.NAVIGATOR_I18N[lang] : window.NAVIGATOR_I18N.en;
    currentLang = dict.langCode;
    document.documentElement.lang = currentLang;

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        textNodes[i].textContent = dict[key];
      }
      if (CHIP_TO_QUERY_MAP[key] && dict[CHIP_TO_QUERY_MAP[key]] !== undefined) {
        textNodes[i].setAttribute("data-sample", dict[CHIP_TO_QUERY_MAP[key]]);
      }
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var htmlKey = htmlNodes[j].getAttribute("data-i18n-html");
      if (dict[htmlKey] !== undefined) {
        htmlNodes[j].innerHTML = dict[htmlKey];
      }
    }

    var placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var k = 0; k < placeholderNodes.length; k++) {
      var phKey = placeholderNodes[k].getAttribute("data-i18n-placeholder");
      if (dict[phKey] !== undefined) {
        placeholderNodes[k].setAttribute("placeholder", dict[phKey]);
      }
    }

    var sampleNodes = document.querySelectorAll("[data-sample-key]");
    for (var s = 0; s < sampleNodes.length; s++) {
      var sKey = sampleNodes[s].getAttribute("data-sample-key");
      if (dict[sKey] !== undefined) {
        sampleNodes[s].setAttribute("data-sample", dict[sKey]);
      }
    }

    var provinceSelect = document.getElementById("province-select");
    if (provinceSelect && dict.provinces) {
      var opts = provinceSelect.options;
      for (var m = 0; m < opts.length; m++) {
        var code = opts[m].value;
        if (dict.provinces[code]) {
          opts[m].textContent = dict.provinces[code];
        }
      }
    }

    var fallbackBanner = document.getElementById("fr-fallback-banner");
    if (fallbackBanner) {
      if (dict.frFallbackNote) {
        fallbackBanner.textContent = dict.frFallbackNote;
        fallbackBanner.style.display = "block";
      } else {
        fallbackBanner.textContent = "";
        fallbackBanner.style.display = "none";
      }
    }

    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = dict.langToggle;
      toggleBtn.setAttribute("aria-label", dict.langToggleAria);
      toggleBtn.setAttribute("aria-pressed", currentLang === "fr" ? "true" : "false");
    }

    try {
      window.dispatchEvent(new CustomEvent("navigator:languagechange", { detail: { lang: currentLang } }));
    } catch (e) {}

    if (currentLang === "fr") {
      translateDynamicPanelsToFr();
    } else {
      restoreDynamicPanelsToEn();
    }
  }

  window.setNavigatorLanguage = applyLanguage;
  window.getNavigatorLanguage = function () { return currentLang; };

  function initSampleButtons() {
    var sampleBtns = document.querySelectorAll("[data-sample]");
    var inputBox = document.getElementById("scenario-input");
    var analyzeBtn = document.getElementById("btn-analyze");
    if (!inputBox || !sampleBtns.length) return;

    for (var i = 0; i < sampleBtns.length; i++) {
      (function (btn) {
        if (btn.getAttribute("data-sample-bound") === "true") return;
        btn.setAttribute("data-sample-bound", "true");
        btn.addEventListener("click", function () {
          var text = btn.getAttribute("data-sample") || "";
          inputBox.value = text;
          inputBox.focus();
          try {
            inputBox.dispatchEvent(new Event("input", { bubbles: true }));
          } catch (e) {}
          if (analyzeBtn) {
            analyzeBtn.click();
          }
        });
      })(sampleBtns[i]);
    }
  }

  function initToggle() {
    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var nextLang = currentLang === "en" ? "fr" : "en";
        applyLanguage(nextLang);
      });
    }
    initSampleButtons();
    startDomTranslationObserver();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initToggle);
  } else {
    initToggle();
  }
})();
