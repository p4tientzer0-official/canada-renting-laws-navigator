/* =====================================================================
   NEWFOUNDLAND AND LABRADOR RENTING LAWS DATABASE (laws-nl.js)
   Governing Law: Residential Tenancies Act, 2018 (SNL 2018, c. R-14.2)
   Authority: Residential Tenancies — Digital Government and Service NL
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};
  window.NL_RENTING_LAWS = [
    {
      id: "nl-security-deposit-three-quarters-cap-records",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit Cap (Up to 3/4 Month's Rent), Records & Return/Claim Rules",
      citation: "Newfoundland and Labrador Residential Tenancies Act, 2018, ss. 14, 17; Service NL",
      keywords: ["security deposit", "deposit", "three quarters", "3/4", "75%", "two weeks", "service nl", "return", "claim"],
      summary:
        "A security deposit in Newfoundland and Labrador cannot exceed three-quarters of one month's rent (or two weeks' rent for a weekly tenancy). Landlords must keep complete records of rent and security deposits, provide receipts upon request, and follow statutory post-move-out rules to return the deposit or apply to Residential Tenancies rather than holding funds improperly.",
      action:
        "Keep any security deposit within the 3/4-month (or 2-week) statutory cap, maintain accurate deposit and rent records, provide receipts when requested, and follow Service NL deposit rules at move-out."
    },
    {
      id: "nl-no-last-month-prepayment-and-equal-instalments",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "Ban on Last-Week/Last-Month Prepayment & Equal Monthly Fixed-Term Instalments",
      citation: "Newfoundland and Labrador Residential Tenancies Act, 2018, ss. 12–13",
      keywords: ["last month", "last week", "prepayment", "fixed term", "instalments", "post-dated", "illegal"],
      summary:
        "Under s. 12 of the Residential Tenancies Act, 2018, a landlord cannot require or accept a prepayment of the last week's or last month's rent or require a single payment larger than a regular rental payment (though post-dated payment methods may be provided under a rental agreement), and fixed-term tenancies must provide for rent payment in equal monthly instalments.",
      action:
        "Do not require or pay a last-month/last-week rent prepayment, and structure fixed-term rent in equal monthly instalments."
    },
    {
      id: "nl-rent-increase-12-month-rule-written-notice",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Rent Increases: No Percentage Cap, 12-Month Interval & 6 Months' Written Notice",
      citation: "Newfoundland and Labrador Residential Tenancies Act, 2018, ss. 16, 34–35; Form RT-2018-00050",
      keywords: ["rent increase", "raise rent", "rent hike", "12 months", "6 months", "3 months", "written notice", "fixed term", "service"],
      summary:
        "Newfoundland and Labrador does not set a fixed percentage cap on a rent increase, but rent cannot be raised in the first 12 months, during a fixed-term agreement, or more than once in any 12-month period. Landlords must serve signed written notice (at least 6 months before the effective date for month-to-month or fixed-term tenancies under s. 16(1)(b), stating the effective date, increase amount, and new rent) under s. 35 service rules (with electronic service deemed served on the day sent if sent before 4:00 p.m., or the next non-weekend/non-holiday day if sent after 4:00 p.m., and registered/express mail or courier deemed served on the 5th day).",
      action:
        "Check the 12-month waiting rule and fixed-term restrictions, serve signed written notice with all required amounts and dates under s. 35, and confirm current Service NL guidance."
    },
    {
      id: "nl-entry-notice-24-hours-4-hours-showings",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Entry Notice Rules: 24 Hours' Written Notice (or 4 Hours for Showings After Notice)",
      citation: "Newfoundland and Labrador Residential Tenancies Act, 2018, s. 10 (Statutory Condition 5)",
      keywords: ["entry", "enter", "24 hours", "4 hours", "showing", "inspection", "emergency", "abandonment"],
      summary:
        "Except in an emergency, with tenant consent, or after abandonment under s. 31, a landlord in Newfoundland and Labrador may enter only at a reasonable time after giving written notice at least 24 hours in advance—or, once notice of termination has been given, after making a reasonable effort to give at least 4 hours' notice to show the premises to a prospective tenant or purchaser.",
      action:
        "Give at least 24 hours' written notice at a reasonable time (or at least 4 hours' reasonable-effort notice for showings after termination notice), and apply to Service NL if unlawful entry occurs."
    },
    {
      id: "nl-termination-notices-and-no-own-use-eviction",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Termination Notices, Service Rules & No Landlord Own-Use Eviction",
      citation: "Newfoundland and Labrador Residential Tenancies Act, 2018, ss. 18–23, 34–35",
      keywords: ["termination", "notice to end", "eviction", "vacate", "breach", "unpaid rent", "own use", "service"],
      summary:
        "Tenants ending a tenancy must give signed written notice of at least 7 days before the end of a rental period (weekly) or at least 1 month before the end of a rental period (month-to-month or fixed-term). Landlords can only terminate on specific statutory grounds (such as unpaid rent or breach of statutory conditions) with signed written notice served under s. 35—Newfoundland and Labrador does not allow a landlord to evict a compliant tenant solely so the landlord or a family member can move in.",
      action:
        "Verify the exact statutory ground and notice timeline, include required signatures and dates, serve properly under s. 35, and apply to Service NL if a notice is invalid."
    },
    {
      id: "nl-repairs-habitability-and-statutory-conditions",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Mandatory Statutory Conditions, Habitability & Repair Duties",
      citation: "Newfoundland and Labrador Residential Tenancies Act, 2018, ss. 7, 10 (Statutory Conditions 1–2)",
      keywords: ["statutory conditions", "repairs", "maintenance", "habitability", "written lease", "oral agreement", "10 days"],
      summary:
        "Statutory standard conditions under s. 10 apply to all residential tenancies and must be reproduced without variation in written agreements (with written terms of an oral/implied agreement and a copy of the Act provided within 10 days). Landlords must maintain the premises in a good state of repair and fit for habitation regardless of whether the tenant knew of defects before moving in, while tenants must keep the unit clean and repair negligent damage.",
      action:
        "Provide required copies and unmodified statutory conditions, report needed repairs in writing, and apply to Service NL Residential Tenancies rather than withholding rent unilaterally."
    },
    {
      id: "nl-anti-lockout-locks-and-utility-disconnection",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "Lock Alteration Ban, Quiet Enjoyment & Utility Disconnection Prohibition",
      citation: "Newfoundland and Labrador Residential Tenancies Act, 2018, s. 10 (Statutory Conditions 6–8)",
      keywords: ["lockout", "locks", "alter lock", "quiet enjoyment", "privacy", "heat", "water", "electricity", "disconnect"],
      summary:
        "Under Statutory Conditions 6, 7, and 8, neither a landlord nor a tenant may alter a lock on an entry door during occupancy without mutual consent, neither party may unreasonably interfere with reasonable privacy and peaceful enjoyment, and neither party may disconnect or cause the disconnection of heat, water, or electric power services without the other party's written consent.",
      action:
        "Never change entry door locks or disconnect heat, water, or electricity without written mutual consent; contact Service NL Residential Tenancies immediately if locked out or disconnected."
    },
    {
      id: "nl-subletting-assignment-and-mitigation",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Subletting, Lease Assignment & Duty to Mitigate on Abandonment",
      citation: "Newfoundland and Labrador Residential Tenancies Act, 2018, s. 10 (Statutory Conditions 3–4); Service NL",
      keywords: ["sublet", "sublease", "assign", "assignment", "consent", "abandonment", "mitigate", "service nl"],
      summary:
        "Under Statutory Condition 3, a tenant may assign or sublet the residential premises subject to the landlord's written consent, and the landlord cannot arbitrarily or unreasonably withhold consent or charge any fee exceeding actual expenses incurred. If a tenant abandons the unit, the landlord has a legal duty to mitigate damages.",
      action:
        "Request written consent to assign or sublet, keep any screening fee strictly limited to actual documented expenses, and apply to Service NL if consent is unreasonably withheld."
    }
  ];

  window.APP_CHUNKS.lawsDataNL = true;
})();
