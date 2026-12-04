/* =====================================================================
   SASKATCHEWAN RENTING LAWS DATABASE (laws-sk.js)
   Governing Law: The Residential Tenancies Act, 2006 (S.S. 2006, c. R-22.0001)
   Authority: Office of Residential Tenancies (ORT / Saskatchewan.ca)
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};
  window.SASKATCHEWAN_RENTING_LAWS = [
    {
      id: "sk-security-deposit-1-month-split-7-business-days",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit Cap (Max 1 Month), Split Payment, No Pet Deposit & 7-Business-Day Return",
      citation: "Saskatchewan Residential Tenancies Act, 2006, ss. 24–32; Office of Residential Tenancies (ORT)",
      keywords: ["security deposit", "1 month", "50%", "two months", "7 business days", "60 days", "pet deposit", "interest", "ort"],
      summary:
        "In Saskatchewan, a security deposit cannot exceed one month's rent, no separate pet deposit is permitted, at least half is paid when entering the tenancy agreement and any balance within two months after taking possession, and funds must be held in trust. After move-out, the landlord generally has 7 business days to return the deposit (plus any accrued interest for tenancies over five years, accruing up to 30 days after tenancy end) or return the undisputed share and serve notice of a claim through the ORT portal, with tenants having 60 days from the tenancy end date to apply to the ORT to dispute a claim or seek return.",
      action:
        "Keep deposits within one month's rent with no separate pet deposit, collect at least 50% upfront and any balance within two months, hold funds in trust, and follow the 7-business-day return/claim and 60-day dispute rules."
    },
    {
      id: "sk-rent-increase-12-month-notice-18-month-wait-6-month-association",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Rent Increases: 12-Month Notice (18-Month First Wait) or 6-Month Association Rule",
      citation: "Saskatchewan Residential Tenancies Act, 2006, ss. 53–54; Office of Residential Tenancies (ORT)",
      keywords: ["rent increase", "12 months", "18 months", "6 months", "30 days", "fixed term", "cpi", "ort", "notice of rent increase"],
      summary:
        "Under Saskatchewan's existing Act, there is no fixed dollar or percentage cap on rent increases, but timing and notice rules apply: standard periodic tenancies generally require at least 12 months' written notice with no increase in the first 18 months and no more than once every 12 months, whereas landlords in good standing with a prescribed association (NPHPS or SKLA) may give 6 months' notice with no increase in the first 12 months and no more than once every 6 months. Fixed-term rent increases require terms agreed in the lease (with tenants having 30 days to accept new terms in writing or vacate by the end date), and proposed CPI-linked rent-control legislation was introduced in November 2026.",
      action:
        "Verify the waiting period, association standing, and required ORT Notice of Rent Increase form and lead time before raising or paying increased rent, and check current ORT / legislative status."
    },
    {
      id: "sk-tenancy-types-standard-conditions-and-disclosures",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Fixed-Term vs. Periodic Leases, Schedule 1 Standard Conditions & 20-Day Disclosure",
      citation: "Saskatchewan Residential Tenancies Act, 2006, ss. 19–22, Schedule 1; ORT",
      keywords: ["fixed term", "periodic", "written lease", "standard conditions", "schedule 1", "20 days", "ort"],
      summary:
        "Tenancies in Saskatchewan may be fixed-term or periodic, with tenants entitled to a copy of statutory standard conditions (Schedule 1) and the landlord's address for service and emergency contact details within 20 days of the start date. Fixed-term tenancies require the landlord to offer a new agreement or state non-renewal at least 2 months before the end date, and the tenant to respond at least 1 month before the end date.",
      action:
        "Provide Schedule 1 and contact details within 20 days, and observe the 2-month landlord offer and 1-month tenant response rules before a fixed-term lease ends."
    },
    {
      id: "sk-entry-notice-24-hours-4-hour-window-8am-8pm",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Entry Notice Rules: 24 Hours' Written Notice, 4-Hour Window & 8 a.m.–8 p.m.",
      citation: "Saskatchewan Residential Tenancies Act, 2006, s. 45; Residential Tenancies Regulations, 2007, s. 7",
      keywords: ["entry", "enter", "24 hours", "4 hours", "8am", "8pm", "sunday", "inspection", "showing", "emergency"],
      summary:
        "Unless the tenant consents or an emergency exists, a Saskatchewan landlord must give at least 24 hours' written Notice of Entry stating the purpose, date, and a maximum 4-hour entry window between 8:00 a.m. and 8:00 p.m., and cannot enter on a Sunday or the tenant's day of religious worship without consent.",
      action:
        "Serve written Notice of Entry at least 24 hours ahead specifying a maximum 4-hour window between 8:00 a.m. and 8:00 p.m. (not on Sunday/worship days), and apply to the ORT if entry rules are violated."
    },
    {
      id: "sk-eviction-and-termination-notice-periods",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Eviction & Termination Notice Timelines (15-Day Arrears, 1-Month Cause, 2-Month Own Use)",
      citation: "Saskatchewan Residential Tenancies Act, 2006, ss. 56–63; ORT",
      keywords: ["notice to end", "termination", "eviction", "15 days", "arrears", "1 month", "2 months", "own use", "ort"],
      summary:
        "In Saskatchewan, a landlord may serve an Immediate Notice to Vacate for non-payment once rent is 15 days or more in arrears, 1 full rental month's notice for cause (such as repeated late rent, disturbance, or breach), or 2 full rental months' notice on a periodic tenancy for landlord/purchaser own use or major renovations. Tenants ending a periodic tenancy give 1 full rental month's written notice.",
      action:
        "Use the prescribed ORT notice form for the exact statutory ground and period, serve a written notice of dispute if contesting an eviction notice, and apply through the ORT portal for an Order of Possession."
    },
    {
      id: "sk-repairs-habitability-and-no-rent-withholding",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Habitability, Landlord Maintenance Duties & ORT Repair Orders",
      citation: "Saskatchewan Residential Tenancies Act, 2006, s. 49, Schedule 1; ORT",
      keywords: ["repairs", "maintenance", "habitability", "withhold rent", "schedule 1", "ort"],
      summary:
        "Landlords in Saskatchewan must maintain residential premises and provided services/appliances in a good state of repair and fit for habitation complying with health, safety, and housing standards, while tenants must maintain ordinary cleanliness and repair negligent damage. Tenants should not unilaterally withhold rent—apply to the ORT for repair orders or rent abatement.",
      action:
        "Report needed repairs in writing with photos, continue paying rent unless ordered otherwise by the ORT, and file an ORT application if repairs are neglected."
    },
    {
      id: "sk-anti-lockout-locks-and-writ-of-possession",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "Lock Alteration Ban, No Self-Help Lockouts & Sheriff Writ of Possession",
      citation: "Saskatchewan Residential Tenancies Act, 2006, ss. 46, 70; ORT",
      keywords: ["lockout", "locks", "writ of possession", "sheriff", "vital services", "illegal eviction"],
      summary:
        "Under s. 46 of the Saskatchewan Residential Tenancies Act, 2006, neither a landlord nor a tenant may alter or add a lock to an entry door without mutual consent or an ORT order. A landlord cannot lock a tenant out, seize belongings, or cut off utilities—only a sheriff enforcing a Writ of Possession issued after an ORT order may legally remove a tenant.",
      action:
        "Never change locks or shut off utilities without authorization; contact the ORT immediately for emergency orders if an unlawful lockout occurs."
    },
    {
      id: "sk-subletting-and-lease-assignment",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Subletting & Lease Assignment Rules (Fixed-Term Tenancies)",
      citation: "Saskatchewan Residential Tenancies Act, 2006, s. 44; ORT",
      keywords: ["sublet", "sublease", "assign", "assignment", "consent", "fixed term", "ort"],
      summary:
        "Under s. 44 of the Act, a tenant in a fixed-term tenancy may assign or sublet the rental unit with the landlord's written consent, and the landlord cannot unreasonably withhold consent or charge an unreasonable fee beyond actual administrative expenses incurred.",
      action:
        "Request written consent to sublet or assign a fixed-term lease, and apply through the ORT portal if consent is unreasonably refused."
    },
    {
      id: "sk-ort-portal-hearings-and-appeals",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Office of Residential Tenancies (ORT) Portal Hearings & Court Appeals",
      citation: "Saskatchewan Residential Tenancies Act, 2006, ss. 70–72; ORT (Saskatchewan.ca)",
      keywords: ["ort", "portal", "hearing", "order", "appeal", "court of king's bench", "dispute"],
      summary:
        "Disputes over security deposits, rent increases, repairs, entry, and evictions in Saskatchewan are resolved through the Office of Residential Tenancies (ORT) online portal and telephone/in-person hearings, with ORT orders enforceable in court and subject to statutory appeal rules to the Court of King's Bench on questions of law or jurisdiction.",
      action:
        "Submit applications, evidence, and deposit claims through the ORT portal, keep proof of service for all documents, and follow the statutory appeal window on any ORT decision."
    }
  ];

  window.APP_CHUNKS.lawsDataSK = true;
})();
