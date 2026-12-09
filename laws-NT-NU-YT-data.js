/* =====================================================================
   COMBINED NORTHERN TERRITORIES MODULE: laws-NT-NU-YT-data.js
   Covers Northwest Territories (NT), Nunavut (NU), and Yukon (YT)
   Includes Yukon Residential Tenancies Act amendments effective Dec 1, 2026
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};

  /* -------------------------------------------------------------------
     1. NORTHWEST TERRITORIES (NT)
     ------------------------------------------------------------------- */
  window.NT_RENTING_LAWS = [
    {
      id: "nt-security-deposit-cap-interest-10-day-return",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit Cap (Max 1 Month), Pet Deposit & 10-Day Return Rule",
      citation: "Northwest Territories Residential Tenancies Act (R.S.N.W.T. 1988, c. R-5), ss. 14–18; NWT Rental Office",
      keywords: [
        "security deposit", "damage deposit", "pet deposit", "1 month", "1 week",
        "10 days", "interest", "service animal", "rental office", "northwest territories", "nwt", "nt"
      ],
      summary:
        "In the Northwest Territories, a security deposit cannot exceed one month's rent (or one week's rent for a weekly tenancy), and a landlord may also require a pet deposit of up to 50% of one month's rent (service animals are exempt). Deposits earn statutory interest, and within 10 days after the tenant vacates, the landlord must return the deposit with interest or serve an itemized written notice explaining any lawful deductions for unpaid rent or damage beyond normal wear and tear.",
      action:
        "Keep security deposits within one month's rent (and any pet deposit within 50%), complete move-in/move-out condition reports, and return or account for the deposit in writing within 10 days."
    },
    {
      id: "nt-rent-increase-12-month-rule-3-months-notice",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Rent Increases: No Percentage Cap, 12-Month Interval & 3 Months' Written Notice",
      citation: "Northwest Territories Residential Tenancies Act, s. 47; NWT Rental Office",
      keywords: [
        "rent increase", "raise rent", "rent hike", "3 months", "12 months",
        "fixed term", "subsidized", "northwest territories", "nwt", "nt"
      ],
      summary:
        "The Northwest Territories does not set a fixed percentage cap on rent increases, but rent cannot be increased during the first 12 months of a tenancy, during a fixed-term tenancy agreement, or more than once in any 12-month period. Landlords must give the tenant at least 3 months' written notice before a rent increase takes effect (subsidized public housing units follow separate income-based rules).",
      action:
        "Verify the 12-month waiting interval and fixed-term lease dates, serve at least 3 months' written notice before raising rent, and contact the NWT Rental Office if an increase violates timing rules."
    },
    {
      id: "nt-entry-notice-and-rental-officer-evictions",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "24-Hour Entry Notice (8 a.m.–8 p.m.), Habitability & Rental Officer Eviction Orders",
      citation: "Northwest Territories Residential Tenancies Act, ss. 26–30, 51–58; NWT Rental Office",
      keywords: [
        "entry", "enter", "24 hours", "notice", "8am", "8pm", "eviction", "termination",
        "lockout", "repairs", "rental officer", "northwest territories", "nwt", "nt"
      ],
      summary:
        "Except in emergencies or with tenant consent, a landlord in the Northwest Territories must give at least 24 hours' written notice stating the reason and entry time between 8:00 a.m. and 8:00 p.m. Landlords must maintain habitable premises (critical in northern climates) and cannot lock out a tenant or seize belongings without following statutory notice rules and obtaining a termination/eviction order from the NWT Rental Officer.",
      action:
        "Serve at least 24 hours' written notice for non-emergency entry between 8:00 a.m. and 8:00 p.m., document repair requests in writing, and apply to the NWT Rental Officer for formal orders."
    }
  ];

  /* -------------------------------------------------------------------
     2. NUNAVUT (NU)
     ------------------------------------------------------------------- */
  window.NU_RENTING_LAWS = [
    {
      id: "nu-security-deposit-cap-interest-10-day-return",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit Cap (Max 1 Month), Trust Interest & 10-Day Return Rule",
      citation: "Nunavut Residential Tenancies Act (R.S.N.W.T. (Nu) 1988, c. R-5), ss. 14–18; Nunavut Residential Tenancies Office",
      keywords: [
        "security deposit", "damage deposit", "1 month", "1 week", "10 days",
        "interest", "trust", "nunavut", "nu", "residential tenancies office"
      ],
      summary:
        "In Nunavut, a security deposit cannot exceed one month's rent (or one week's rent for a weekly tenancy) and must be held in trust with statutory interest. Within 10 days after a tenant vacates the rental premises, the landlord must return the security deposit plus accrued interest or deliver an itemized written statement detailing any lawful retention for unpaid rent or damage beyond normal wear and tear.",
      action:
        "Cap any security deposit at one month's rent, record move-in and move-out condition, and return the deposit with interest or provide an itemized written statement within 10 days."
    },
    {
      id: "nu-rent-increase-12-month-rule-3-months-notice",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Rent Increases: No Fixed Percentage Cap, 12-Month Wait & 3 Months' Notice",
      citation: "Nunavut Residential Tenancies Act, s. 47; Nunavut Residential Tenancies Office",
      keywords: [
        "rent increase", "raise rent", "rent hike", "3 months", "12 months",
        "fixed term", "public housing", "nunavut", "nu"
      ],
      summary:
        "Nunavut has no fixed percentage rent cap under the Residential Tenancies Act, but rent cannot be increased during the first 12 months of a tenancy, during a fixed-term agreement unless provided in the lease, or more than once every 12 months. The landlord must serve at least 3 months' written notice before the increased rent takes effect (income-geared public housing is exempt).",
      action:
        "Check the 12-month waiting period and lease terms, deliver written notice at least 3 months ahead, and contact Nunavut's Residential Tenancies Office if a notice is improper."
    },
    {
      id: "nu-entry-notice-habitability-and-eviction-orders",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "24-Hour Entry Notice (8 a.m.–8 p.m.), Habitability & Statutory Eviction Process",
      citation: "Nunavut Residential Tenancies Act, ss. 26–30, 51–58; Nunavut Residential Tenancies Office",
      keywords: [
        "entry", "enter", "24 hours", "notice", "8am", "8pm", "eviction",
        "termination", "lockout", "heat", "repairs", "nunavut", "nu"
      ],
      summary:
        "In Nunavut, landlords must give at least 24 hours' written notice specifying the reason and entry window between 8:00 a.m. and 8:00 p.m. (except in emergencies or with consent), keep the unit in a good and habitable state of repair, and never carry out self-help lockouts. Ending a tenancy for arrears or breach requires valid statutory notice and an order from Nunavut's Residential Tenancies Office.",
      action:
        "Provide at least 24 hours' written notice before non-emergency entry, keep written records of maintenance and notices, and resolve eviction or repair disputes through the Residential Tenancies Office."
    }
  ];

  /* -------------------------------------------------------------------
     3. YUKON (YT) — Includes Dec 1, 2026 RTA Amendments
     ------------------------------------------------------------------- */
  window.YT_RENTING_LAWS = [
    {
      id: "yt-security-deposit-1-month-interest-15-day-return",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit Cap (Max 1 Month), 30-Day Payment, Interest & 15-Day Return",
      citation: "Yukon Residential Tenancies Act; Yukon.ca Security and Pet Deposits",
      keywords: [
        "security deposit", "damage deposit", "1 month", "weekly", "30 days",
        "15 days", "interest", "forwarding address", "e-transfer", "yukon", "yt"
      ],
      summary:
        "In Yukon, a security deposit can be up to one month's rent under the tenancy agreement (with exceptions for weekly tenancies), limited to one security deposit per tenancy agreement with no extra deposit when additional people move in, and must be paid within 30 days of when due. Landlords must calculate non-compounded statutory interest on the full deposit regardless of deductions and repay it with interest within 15 days of whichever is later: the tenancy end date or receipt of the tenant's forwarding address or e-transfer details in writing.",
      action:
        "Keep any security deposit within one month's rent (one per tenancy), pay within 30 days of due date, calculate non-compounded interest properly, and return within 15 days of move-out and written forwarding details."
    },
    {
      id: "yt-rent-increase-6-months-notice-annual-dec-2026-amendments",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Rent Increases: 6 Months' Notice, Once a Year, No AI Pricing & Dec 1, 2026 Rules",
      citation: "Yukon Residential Tenancies Act (Amendments effective December 1, 2026); Yukon.ca",
      keywords: [
        "rent increase", "raise rent", "rent hike", "6 months", "12 months", "once a year",
        "2.6%", "ai", "algorithmic", "december 1 2026", "sublet", "yukon", "yt"
      ],
      summary:
        "Under Yukon's Residential Tenancies Act amendments effective December 1, 2026, the former temporary rent cap is no longer in effect (notices served before December 1, 2026 had to follow the cap of up to 2.6%), and landlords cannot use algorithmic computer technology such as Artificial Intelligence (AI) to set rent. Rent cannot be increased for the first 12 months of a new tenancy agreement, can only increase once a year afterward, requires a written Notice of Rent Increase at least 6 months before taking effect, applies to sublets, and exempts income-geared housing agency tenancies.",
      action:
        "Respect the 12-month initial wait, once-per-year limit, and 6-month written Notice of Rent Increase, never use AI or algorithmic pricing tools to set rent, and verify current Yukon.ca guidance."
    },
    {
      id: "yt-evictions-responsibilities-and-rto-disputes",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Eviction Notices (Including 14-Day Deposit Rule), Responsibilities & RTO Disputes",
      citation: "Yukon Residential Tenancies Act; Yukon Residential Tenancies Office",
      keywords: [
        "eviction", "14-day", "14 days", "notice to end", "responsibilities",
        "dispute resolution", "residential tenancies office", "yukon", "yt"
      ],
      summary:
        "In Yukon, landlords and tenants have defined statutory responsibilities before, during, and after a tenancy, and unresolved disputes are handled through Yukon's Residential Tenancies Office. Notice rules include the ability to serve a 14-day notice to end tenancy for cause if a tenant fails to pay a required security deposit within 30 days of when it is due, alongside statutory termination notice and anti-lockout protections.",
      action:
        "Keep written records of agreements, payments, and notices, follow statutory notice timelines, and apply to Yukon's Residential Tenancies Office if a dispute arises."
    }
  ];

  /* Safe aliases so any jurisdiction lookup pattern resolves cleanly */
  window.NWT_RENTING_LAWS = window.NT_RENTING_LAWS;
  window.NUNAVUT_RENTING_LAWS = window.NU_RENTING_LAWS;
  window.YUKON_RENTING_LAWS = window.YT_RENTING_LAWS;
  window.TERRITORY_RENTING_LAWS = {
    NT: window.NT_RENTING_LAWS,
    NU: window.NU_RENTING_LAWS,
    YT: window.YT_RENTING_LAWS
  };

  /* Module load flags for diagnostics-watchdog.js */
  window.APP_CHUNKS.lawsNTNUYT = true;
  window.APP_CHUNKS.lawsDataNT = true;
  window.APP_CHUNKS.lawsDataNU = true;
  window.APP_CHUNKS.lawsDataYT = true;
})();
