/* =====================================================================
   CHUNK 3T: VERIFIED NORTHERN TERRITORIES RENTING LAWS DATABASE (NT-NU-YT)
   Covers Northwest Territories (NT), Nunavut (NU), and Yukon (YT).
   To update territorial rent rules, notice periods, or add clauses later,
   edit ONLY this file without touching index.html or matcher-engine.js.
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};

  window.TERRITORIES_NT_NU_YT_NOTICE =
    "About NT-NU-YT (Combined Territories — Northwest Territories, Nunavut & Yukon): This selection combines Canada's three northern territories—Northwest Territories (NT), Nunavut (NU), and Yukon (YT)—into one lookup view. Because each territory enforces its own Residential Tenancies Act (including different notice periods, deposit rules, and Yukon's December 1, 2026 amendments), every card labels which territory the rule applies to. Mention Northwest Territories, Nunavut, or Yukon in your scenario to narrow down your exact rules.";

  window["NT-NU-YT_RENTING_LAWS"] = [
    /* ================= NORTHWEST TERRITORIES (NT) ================= */
    {
      id: "nt-rent-increase-notice-frequency",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Northwest Territories — NT] Rent Increases & 3-Month Notice",
      citation: "NWT Residential Tenancies Act, R.S.N.W.T. 1988, c. R-5, s. 47",
      keywords: [
        "nt",
        "nwt",
        "northwest territories",
        "yellowknife",
        "rent increase",
        "raise rent",
        "3 months",
        "12 months",
        "no cap"
      ],
      summary:
        "Northwest Territories has no percentage cap on rent increases, but rent cannot be increased during the first 12 months of a tenancy or more than once in any 12-month period, and landlords must give at least three full months' written notice. A tenant who does not want to pay the increase may treat the notice as a notice to terminate the tenancy.",
      action:
        "Verify that at least 12 months have passed since move-in or the last increase and confirm three full months' written notice was served properly."
    },
    {
      id: "nt-security-and-pet-deposits",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Northwest Territories — NT] Security Deposit, Pet Deposit & 10-Day Return",
      citation: "NWT Residential Tenancies Act, s. 14–18",
      keywords: [
        "nt",
        "nwt",
        "northwest territories",
        "security deposit",
        "pet deposit",
        "damage deposit",
        "trust",
        "10 days",
        "interest"
      ],
      summary:
        "In Northwest Territories, a security deposit cannot exceed one month's rent (or one week's rent for weekly tenancies), and a separate pet damage deposit is permitted up to 50% of one month's rent. Deposits must be held in trust and returned with interest and an itemized statement within 10 days after move-out unless a claim is filed.",
      action:
        "Keep written deposit receipts and signed entry/exit inspection reports, and contact the NWT Rental Office if a deposit is withheld past 10 days without a proper notice or application."
    },
    {
      id: "nt-entry-repairs-and-eviction-orders",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Northwest Territories — NT] Repairs, 24-Hour Entry & Rental Officer Orders",
      citation: "NWT Residential Tenancies Act, s. 26–30, s. 54",
      keywords: [
        "nt",
        "nwt",
        "northwest territories",
        "entry",
        "24 hours",
        "repairs",
        "maintenance",
        "eviction",
        "locks",
        "rental officer"
      ],
      summary:
        "Landlords in Northwest Territories must keep rental premises in a good state of repair fit for habitation and give at least 24 hours' written notice before entering between 8:00 a.m. and 8:00 p.m. (except in emergencies). Self-help evictions (changing locks or seizing personal property) are illegal; all evictions require a formal order from the NWT Rental Officer.",
      action:
        "Document repair requests and entry notices in writing, and apply to the NWT Rental Office (1-867-767-9256) if disrepair, unlawful entry, or an eviction dispute arises."
    },

    /* ================= NUNAVUT (NU) ================= */
    {
      id: "nu-rent-increase-timing-and-notice",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Nunavut — NU] Rent Increases, 12-Month Interval & 3-Month Notice",
      citation: "Nunavut Residential Tenancies Act, R.S.N.W.T. 1988, c. R-5 (Nu.)",
      keywords: [
        "nu",
        "nunavut",
        "iqaluit",
        "rent increase",
        "raise rent",
        "3 months",
        "12 months",
        "no cap"
      ],
      summary:
        "Nunavut does not prescribe a fixed percentage cap on private-market rent increases, but landlords cannot raise rent during the first 12 months or more than once in a 12-month period and must give at least three months' written notice. Staff housing and public housing units follow separate housing rules.",
      action:
        "Confirm whether the unit is private, staff, or public housing, check the effective date on the written notice, and verify the 12-month interval and 3-month notice period."
    },
    {
      id: "nu-security-deposits-and-return",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Nunavut — NU] Security Deposit Cap & Move-Out Return Rules",
      citation: "Nunavut Residential Tenancies Act",
      keywords: [
        "nu",
        "nunavut",
        "iqaluit",
        "security deposit",
        "damage deposit",
        "deposit",
        "move out",
        "inspection"
      ],
      summary:
        "In Nunavut, security deposits are capped at one month's rent (or one week's rent for weekly tenancies), must be held in trust, and are subject to statutory inspection and post-tenancy return/accounting rules.",
      action:
        "Complete a signed move-in and move-out condition report and retain proof of deposit payment so any deductions can be verified."
    },
    {
      id: "nu-repairs-habitability-and-disputes",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Nunavut — NU] Repairs, Habitability & Nunavut Rental Office Appeals",
      citation: "Nunavut Residential Tenancies Act",
      keywords: [
        "nu",
        "nunavut",
        "iqaluit",
        "repairs",
        "habitability",
        "maintenance",
        "notice",
        "eviction",
        "rental office"
      ],
      summary:
        "Nunavut landlords must maintain rental units in a habitable state of repair and comply with statutory notice and Rental Officer order requirements before terminating a tenancy. A party affected by a Nunavut Rental Officer order may appeal to the Nunavut Court of Justice within 14 days.",
      action:
        "Keep copies of all written repair requests and notices, and contact the Nunavut Rental Office (Rentaloffice@gov.nu.ca) for dispute resolution."
    },

    /* ================= YUKON (YT) ================= */
    {
      id: "yt-rent-increase-dec-1-2026-amendments",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Yukon — YT] Rent Increases, 6-Month Notice & Dec 1, 2026 Cap Removal",
      citation: "Yukon Residential Tenancies Act (Dec 1, 2026 Amendments)",
      keywords: [
        "yt",
        "yukon",
        "whitehorse",
        "rent increase",
        "2.6%",
        "december 1 2026",
        "6 months",
        "six months",
        "12 months",
        "ai",
        "algorithmic"
      ],
      summary:
        "Under Yukon Residential Tenancies Act amendments effective December 1, 2026, the prior percentage rent cap (2.6% for notices served before December 1, 2026) is no longer in effect, and landlords must give at least 6 months' written notice before a rent increase takes effect. Rent still cannot be increased during the first 12 months of a tenancy or more than once per year, landlords cannot use AI/algorithmic software to set rent, and income-tied public/First Nation housing agencies remain exempt.",
      action:
        "Check the exact date the rent increase notice was served (notices served before Dec 1, 2026 remain capped at 2.6%, whereas notices served on or after Dec 1, 2026 require 6 months' written notice) and verify whether the unit is income-tied housing."
    },
    {
      id: "yt-security-deposit-and-interest",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Yukon — YT] Security Deposit Limit, 7-Business-Day Claim & Interest",
      citation: "Yukon Residential Tenancies Act",
      keywords: [
        "yt",
        "yukon",
        "whitehorse",
        "security deposit",
        "damage deposit",
        "interest",
        "7 business days",
        "move out"
      ],
      summary:
        "In Yukon, a security deposit cannot exceed one month's rent, accrues interest (set at 2% below the bank prime rate), and must be returned or accounted for within 7 business days after the tenancy ends unless a valid claim or written agreement applies.",
      action:
        "Keep written proof of your deposit payment and condition inspection reports, and check the 7-business-day return window after vacating."
    },
    {
      id: "yt-eviction-and-6-month-notice-rules",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "[Yukon — YT] Termination Notices & Dec 1, 2026 Six-Month Notice Rule",
      citation: "Yukon Residential Tenancies Act (Dec 1, 2026 Amendments)",
      keywords: [
        "yt",
        "yukon",
        "whitehorse",
        "eviction",
        "termination",
        "notice",
        "6 months",
        "six months",
        "no-cause",
        "december 1 2026"
      ],
      summary:
        "Yukon's December 1, 2026 Residential Tenancies Act updates allow landlords to serve a six-month notice to end a tenancy without a specified cause, alongside existing statutory notice rules for nonpayment or breach and dispute resolution through the Yukon Residential Tenancies Office.",
      action:
        "Confirm the exact notice form, service date, and effective date on any termination notice, and contact the Yukon Residential Tenancies Office if you need to dispute an improper notice."
    }
  ];

  window.LAWS_DATA = window.LAWS_DATA || {};
  window.LAWS_DATA["NT-NU-YT"] = window["NT-NU-YT_RENTING_LAWS"];
  window.APP_CHUNKS.lawsDataNTNUYT = true;
})();
