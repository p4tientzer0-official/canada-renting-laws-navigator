/* =====================================================================
   NEW BRUNSWICK RENTING LAWS DATABASE (laws-nb.js)
   Governing Law: The Residential Tenancies Act (R.S.N.B. 1973, c. R-10.2)
   Authority: Tenant and Landlord Relations Office (TLRO / GNB.ca)
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};
  window.NB_RENTING_LAWS = [
    {
      id: "nb-security-deposit-1-month-tlro-held",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit Limit (Max 1 Month / 1 Week), TLRO Holding & 7-Day Claim Rule",
      citation: "New Brunswick Residential Tenancies Act s. 8; Tenant and Landlord Relations Office (TLRO)",
      keywords: ["security deposit", "deposit", "1 month", "1 week", "15 days", "7 days", "tlro", "move out", "claim", "return"],
      summary:
        "In New Brunswick, a security deposit cannot exceed one month's rent (or one week's rent for a weekly tenancy) and must be remitted by the landlord to the Tenant and Landlord Relations Office (TLRO) within 15 days rather than held personally. No interest is paid to tenants, and after the tenancy ends the landlord has 7 days to file a claim with the TLRO or the tenant applies to the TLRO for return.",
      action:
        "Keep deposits within one month's (or one week's) rent, ensure funds are remitted to the TLRO within 15 days, complete move-in/move-out condition reports, and file TLRO return/claim forms on time."
    },
    {
      id: "nb-rent-increase-3-percent-cap-6-months-notice",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "3% Annual Rent Cap (2026–2027), 12-Month Wait & 6 Months' Written Notice",
      citation: "New Brunswick Residential Tenancies Act ss. 11.1, 11.12; General Regulation 82-218; GNB.ca",
      keywords: ["rent increase", "3%", "3 percent", "6 months", "12 months", "60 days", "9%", "tlro", "retaliatory"],
      summary:
        "New Brunswick caps annual rent increases at 3% (maintained for 2027), bars rent increases in the first 12 months of a tenancy or more than once per 12-month period, and requires at least 6 months' written notice as a separate document containing required details. Landlords may apply to the TLRO for above-cap increases (up to 9%) for justified capital expenditures/renovations, and tenants have 60 days from receiving a notice to request a TLRO review (or can give 1 month's notice for monthly/fixed/yearly leases, or 1 week's notice for weekly leases, to move out before the increase starts).",
      action:
        "Verify the 12-month waiting rule, 6-month written notice, and 3% cap (or TLRO approval), and file a TLRO review request within 60 days if disputing."
    },
    {
      id: "nb-entry-notice-24-hours-7-days-8am-8pm",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Entry Notice Rules: 7 Days (Routine Repairs), 24 Hours (Inspections/Showings) & 8am–8pm",
      citation: "New Brunswick Residential Tenancies Act s. 16; GNB.ca / PLEIS-NB",
      keywords: ["entry", "enter", "24 hours", "7 days", "8am", "8pm", "inspection", "showing", "emergency", "tlro"],
      summary:
        "Except in emergencies, with consent, or under specific RTA exceptions (such as within 2 working days of a tenant's repair request or certain last-period showing terms), landlords in New Brunswick must give written notice—at least 7 days for routine maintenance/repairs and at least 24 hours for inspections, showings, or delayed repair requests—between 8:00 a.m. and 8:00 p.m., avoiding Sundays and holidays unless permitted.",
      action:
        "Serve written entry notice with required details at least 7 days (routine repairs) or 24 hours (inspections/showings) ahead within 8:00 a.m.–8:00 p.m., and send a Notice of Complaint / apply to TLRO if entry rules are breached."
    },
    {
      id: "nb-habitability-repairs-no-withholding-rent",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Habitability, Repair Duties & Why Tenants Should Not Unilaterally Withhold Rent",
      citation: "New Brunswick Residential Tenancies Act s. 3, s. 4, s. 19(1); TLRO",
      keywords: ["repairs", "habitability", "maintenance", "heat", "withhold rent", "notice of complaint", "tlro"],
      summary:
        "Under s. 3 of the Act, landlords must deliver and maintain residential premises and provided chattels in a good state of cleanliness and repair and fit for habitation in compliance with health, safety, housing, and building standards, while tenants must maintain ordinary cleanliness and repair negligent damage. Unilaterally withholding rent can expose a tenant to a Notice to Vacate for non-payment—instead, use the TLRO complaint and inspection process.",
      action:
        "Report repair issues in writing right away, do not withhold rent without authorization, and file an Application for Assistance with the TLRO if repairs stall."
    },
    {
      id: "nb-eviction-and-termination-notice-periods",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Eviction & Termination Notice Timelines (15-Day Non-Payment & 7-Day Cure)",
      citation: "New Brunswick Residential Tenancies Act ss. 19–25; TLRO",
      keywords: ["notice to end", "termination", "eviction", "notice to vacate", "15 days", "7 days", "1 month", "3 months", "tlro"],
      summary:
        "A Notice to Vacate in New Brunswick must use prescribed statutory forms and notice windows: 15 days for unpaid rent (which the tenant can cancel by paying all overdue rent within 7 days of service), 1 month (monthly) or 3 months (yearly) for landlord/purchaser own use or end of fixed term, and specific TLRO-ordered dates for damage or conduct breaches. A landlord cannot physically remove a tenant without applying to the TLRO for a hearing and formal eviction order.",
      action:
        "Check the form, stated ground, and notice deadline immediately, pay arrears within 7 days if contesting a non-payment notice, or file an Application for Assistance with the TLRO within 15 days."
    },
    {
      id: "nb-anti-lockout-and-vital-services-protection",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "Ban on Self-Help Lockouts, Lock Changes & Utility Shutoffs",
      citation: "New Brunswick Residential Tenancies Act s. 3.1, s. 15",
      keywords: ["lockout", "locks", "vital services", "heat", "water", "electricity", "shutoff", "illegal eviction"],
      summary:
        "Under s. 3.1 of the New Brunswick Residential Tenancies Act, a landlord or agent cannot deliberately interfere with the supply of heat, water, or electric power except in an emergency or necessary repair, nor deliberately render the premises unfit for habitation. Changing locks or removing a tenant's belongings without a formal TLRO eviction order is an illegal self-help eviction.",
      action:
        "Never change locks or cut heat, water, or electricity; contact the TLRO immediately for emergency intervention if an unlawful lockout or shutoff occurs."
    },
    {
      id: "nb-subletting-assignment-and-lease-terms",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Written Leases, Subletting & Lease Assignment Rules",
      citation: "New Brunswick Residential Tenancies Act ss. 6, 13; TLRO",
      keywords: ["written lease", "sublet", "sublease", "assign", "assignment", "consent", "no contracting out"],
      summary:
        "Parties cannot contract out of New Brunswick's Residential Tenancies Act, and landlords must provide a copy of any written tenancy agreement to the tenant. Where a lease requires landlord consent to assign or sublet, the landlord cannot arbitrarily or unreasonably withhold consent or charge more than reasonable expenses actually incurred.",
      action:
        "Keep a signed copy of the written lease, request written consent before subletting or assigning, and contact the TLRO if consent is unreasonably withheld."
    },
    {
      id: "nb-tlro-disputes-and-appeals",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "TLRO Applications for Assistance, Orders & Appeal Deadlines",
      citation: "New Brunswick Residential Tenancies Act ss. 26–27; TLRO (GNB.ca)",
      keywords: ["tlro", "dispute", "hearing", "order", "appeal", "application for assistance", "gnb"],
      summary:
        "Residential tenancy disputes in New Brunswick are resolved at first instance by Residential Tenancies Officers at the Tenant and Landlord Relations Office (TLRO) rather than the courts, with binding orders for repairs, deposit return, rent compliance, or eviction, subject to strict statutory appeal deadlines stated on the decision.",
      action:
        "Gather your lease, payment records, notices, and photos, file an Application for Assistance with the TLRO promptly, and observe the appeal window on any written decision."
    }
  ];

  window.APP_CHUNKS.lawsDataNB = true;
})();
