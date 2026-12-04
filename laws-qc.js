/* =====================================================================
   QUEBEC RENTING LAWS DATABASE (laws-qc.js)
   Governing Law: Civil Code of Québec (C.c.Q. arts. 1851–2000)
   Authority: Tribunal administratif du logement (TAL)
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};
  window.QC_RENTING_LAWS = [
    {
      id: "qc-security-deposits-prohibited-ccq-1904",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "Security Deposits Prohibited (Civil Code Art. 1904) & First Period Rent Only",
      citation: "Civil Code of Québec (C.c.Q.) art. 1904; Tribunal administratif du logement (TAL)",
      keywords: ["security deposit", "deposit", "prohibited", "illegal", "1904", "key deposit", "first month", "tal"],
      summary:
        "Under Article 1904 of the Civil Code of Québec, a lessor cannot require a security deposit or any sum of money other than the rent for the first payment period (not exceeding one month), and cannot require key deposits, post-dated cheques, or extra advance months as a condition of renting. Any amount unlawfully required can be refused or claimed back through the TAL.",
      action:
        "Collect or pay only the permitted initial rent payment, never condition a lease on a prohibited deposit or post-dated cheques, and apply to the TAL if unlawful funds must be recovered."
    },
    {
      id: "qc-mandatory-tal-lease-section-g-10-day-copy",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Mandatory TAL Lease Form, 10-Day Copy, Section G & Section F Rules",
      citation: "C.c.Q. arts. 1895–1896, 1950, 1955; TAL Mandatory Lease Form",
      keywords: ["mandatory lease", "tal form", "10 days", "section g", "section f", "previous rent", "copy", "bail"],
      summary:
        "Residential leases in Quebec must use the mandatory Tribunal administratif du logement (TAL) lease form, the lessor must provide a copy of the lease within 10 days of conclusion, Section G must disclose the lowest rent paid in the preceding 12 months (allowing a new lessee to apply to the TAL to fix rent if omitted, false, or higher than allowed), and Section F addresses buildings built or converted within five years or less.",
      action:
        "Use the official TAL lease form, deliver a copy within 10 days, and complete Sections F and G accurately so rent-fixation and new-lease rules work properly."
    },
    {
      id: "qc-rent-increase-notice-windows-and-1-month-reply",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Rent Modification Notice Windows, 1-Month Reply & 2026–2027 TAL Rent-Fixing",
      citation: "C.c.Q. arts. 1942–1947; TAL Rent Increase Criteria (2026–2027)",
      keywords: ["rent increase", "modification", "1 month", "3 to 6 months", "1 to 2 months", "refuse", "accept", "3.1%", "tal"],
      summary:
        "To modify rent or lease conditions, the lessor must send written notice within statutory windows—3 to 6 months before the end of a lease of 12 months or more, or 1 to 2 months for leases under 12 months or indeterminate leases. The lessee has 1 month after receipt to reply in writing (accept, refuse and renew, or refuse and leave); silence counts as deemed acceptance, and if the lessee refuses while staying, the lessor has 1 month after refusal to apply to the TAL to fix rent (using the 3.1% base percentage for periods starting April 2, 2026 to April 1, 2027, plus municipal/school tax excess, insurance, and 5% of eligible major work).",
      action:
        "Send written modification notices inside the statutory window, reply in writing within 1 month of receipt, and file with the TAL within 1 month of a refusal if seeking rent fixation."
    },
    {
      id: "qc-right-to-maintain-occupancy-and-tenant-non-renewal",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Right to Maintain Occupancy (Automatic Renewal) & Tenant Non-Renewal Notice",
      citation: "C.c.Q. arts. 1936, 1941, 1946; TAL",
      keywords: ["renewal", "maintain occupancy", "non-renewal", "3 to 6 months", "1 to 2 months", "end of lease", "tal"],
      summary:
        "Lessees in Quebec have a statutory right to maintain occupancy, meaning a lease renews automatically on the same conditions unless the lessee gives written notice of non-renewal within the statutory window (3 to 6 months before the end of a lease of 12 months or more, or 1 to 2 months for shorter or indeterminate leases).",
      action:
        "Send written non-renewal notice within the 3-to-6-month (or 1-to-2-month) window with proof of receipt if leaving at lease end; otherwise the lease renews automatically."
    },
    {
      id: "qc-repossession-eviction-and-senior-protections",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Repossession, Eviction Notice Windows, Indemnities & Senior Protections (Art. 1959.1)",
      citation: "C.c.Q. arts. 1957–1968, 1959.1; TAL",
      keywords: ["repossession", "eviction", "6 months", "1 month", "indemnity", "senior", "65", "bad faith", "tal"],
      summary:
        "A lessor may repossess a dwelling for eligible family occupancy or evict to subdivide, demolish, or substantially enlarge/change use only by giving written notice at least 6 months before the end of a lease over 6 months (1 month if 6 months or less). Unlike rent notices, a lessee's silence after 1 month counts as a refusal, requiring the lessor to apply to the TAL within 1 month; statutory moving indemnities apply, and C.c.Q. art. 1959.1 protects qualifying low-income seniors aged 65+ with 10+ years of occupancy.",
      action:
        "Serve formal repossession/eviction notices with required statutory text at least 6 months ahead, apply to the TAL within 1 month if refused or unanswered, and check art. 1959.1 senior protections."
    },
    {
      id: "qc-subletting-and-lease-assignment",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Lease Assignment & Subletting Rules (15-Day Lessor Response)",
      citation: "C.c.Q. arts. 1870–1876, 1978.1–1978.4; TAL",
      keywords: ["sublet", "sublease", "assign", "assignment", "15 days", "consent", "serious reason", "tal"],
      summary:
        "A lessee in Quebec may sublet or assign their lease by sending written notice of the proposed sublessee's or assignee's name and address to the lessor, who has 15 days to respond (silence after 15 days counts as consent). A lessor cannot refuse without a serious reason, and if a lessor refuses a lease assignment for a non-serious reason, the lease is resiliated (terminated) on the proposed assignment date.",
      action:
        "Send written notice of assignment or subletting with proof of receipt, track the 15-day response deadline, and apply to the TAL if a refusal lacks a serious reason."
    },
    {
      id: "qc-repairs-urgent-work-and-rent-reduction",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Habitability, Repairs, Urgent Work & TAL Rent-Reduction Remedies",
      citation: "C.c.Q. arts. 1854, 1865–1868, 1910–1915; TAL",
      keywords: ["repairs", "urgent", "habitability", "rent reduction", "withhold rent", "unfit", "tal"],
      summary:
        "The lessor must deliver and maintain the dwelling in good habitable repair and make all necessary repairs other than minor maintenance or damage caused by the lessee's fault. Urgent and necessary repairs may be undertaken by the lessee after attempting to notify the lessor, and rent reductions or deposit-of-rent orders must be authorized by the TAL rather than withheld unilaterally.",
      action:
        "Put repair requests in writing promptly, document urgent repairs and receipts if the lessor cannot be reached, and apply to the TAL for repair orders or rent reductions."
    },
    {
      id: "qc-entry-access-notice-and-visit-hours",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Notice of Access / Entry (24 Hours) & Permitted Visit Hours (9 a.m. – 9 p.m.)",
      citation: "C.c.Q. arts. 1930–1933; TAL",
      keywords: ["entry", "access", "24 hours", "9am", "9pm", "visit", "showing", "inspection", "emergency"],
      summary:
        "Except in an emergency, a lessor in Quebec must give 24 hours' notice before entering a dwelling to inspect condition or carry out non-urgent work. Once a lessee gives notice of non-renewal or termination, the lessee must allow visits by prospective tenants or buyers between 9:00 a.m. and 9:00 p.m. (and must allow the lessor to accompany them).",
      action:
        "Give 24 hours' notice for inspections or non-urgent work, schedule prospective tenant/buyer visits between 9:00 a.m. and 9:00 p.m., and apply to the TAL if access rights are abused."
    },
    {
      id: "qc-anti-lockout-harassment-and-tal-remedies",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "Ban on Lock Changes, Harassment & Unlawful Eviction (Punitive Damages)",
      citation: "C.c.Q. arts. 1902, 1934; Tribunal administratif du logement (TAL)",
      keywords: ["lockout", "locks", "harassment", "punitive damages", "illegal eviction", "tal"],
      summary:
        "Under C.c.Q. arts. 1902 and 1934, neither the lessor nor the lessee may change the lock on an entry door without the other party's consent, and no lessor or third party may harass a lessee in a way that restricts the right to peaceable enjoyment or forces them to leave—violations expose the offender to actual and punitive damages at the TAL.",
      action:
        "Never change locks without mutual consent or pressure a lessee to vacate unlawfully; file an urgent application with the TAL if locked out or harassed."
    }
  ];

  window.APP_CHUNKS.lawsDataQC = true;
})();
