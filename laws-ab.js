/* =====================================================================
   ALBERTA RENTING LAWS DATABASE (laws-ab.js — Complete 12-Rule Set)
   Governing Law: Alberta Residential Tenancies Act (RTA) & RTDRS
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};

  window.ALBERTA_RENTING_LAWS = [
    {
      id: "ab-security-deposit-cap-trust-interest",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit Cap (Max 1 Month's Rent), Trust Account & Interest",
      citation: "Alberta RTA; Security Deposit Interest Rate Regulation",
      keywords: ["security deposit", "deposit", "1 month", "interest", "trust account", "damage deposit"],
      summary:
        "A landlord may collect a security deposit of no more than one month's rent, must hold it in a financial institution trust account (including 'in trust' in the account name), cannot increase it during the tenancy, and must pay statutory interest (or any higher rate agreed in the lease).",
      action:
        "Specify the security deposit in the written tenancy agreement, hold it in a trust account, and calculate interest using Alberta's prescribed annual rates."
    },
    {
      id: "ab-security-deposit-10-day-return",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "10-Day Security Deposit Return, Itemized Statement & Wear-and-Tear Rules",
      citation: "Alberta RTA s. 46",
      keywords: ["10 days", "return deposit", "itemized", "wear and tear", "forwarding address", "rtdrs"],
      summary:
        "After the tenancy ends and the tenant provides a forwarding address, the landlord generally has 10 days to return the deposit plus accrued interest or provide a statement of account and any permitted deductions (such as unpaid rent, agreed charges, or damage beyond normal wear and tear).",
      action:
        "Provide a forwarding address in writing at move-out, document move-in/move-out condition, and itemize only lawful deductions with supporting details."
    },
    {
      id: "ab-rent-increase-365-days-notice",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Rent Increases: 365-Day Rule & Written Notice Periods",
      citation: "Alberta RTA",
      keywords: ["rent increase", "raise rent", "rent hike", "365 days", "3 months", "12 weeks", "90 days"],
      summary:
        "Rent generally cannot be increased until at least 365 days have passed since the start of the tenancy or the last rent increase (and not mid-term during a fixed-term agreement). Written notice signed and dated by the landlord is required—typically at least 3 full tenancy months for month-to-month, 12 full tenancy weeks for weekly, or 90 days for other periodic tenancies.",
      action:
        "Check the 365-day rule and fixed-term end date, serve written notice on each tenant with required details, and watch for any notice of objection if defective."
    },
    {
      id: "ab-fixed-term-vs-periodic-tenancy",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Fixed-Term End Dates vs. Periodic Tenancies",
      citation: "Alberta RTA",
      keywords: ["fixed term", "periodic", "month to month", "renewal", "end date", "lease end"],
      summary:
        "A fixed-term tenancy generally ends on the specified end date without notice unless both parties agree to extend, renew, or continue as a periodic tenancy. Periodic tenancies continue until proper written termination notice is given.",
      action:
        "Confirm whether the agreement is fixed-term or periodic and put any renewal or continuation terms in writing before the end date."
    },
    {
      id: "ab-termination-notice-periods-periodic",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Termination Notice Periods for Periodic Tenancies",
      citation: "Alberta RTA",
      keywords: ["notice to end", "termination", "month-to-month", "3 months", "1 month", "yearly", "move out"],
      summary:
        "For periodic tenancies without a breach, notice periods depend on the tenancy type and who gives notice: for month-to-month, tenants generally give 1 full tenancy month's written notice and landlords give 3 full tenancy months' written notice (for permitted statutory reasons); weekly is 1 week; yearly has specific 60-day (tenant) / 90-day (landlord) year-end rules.",
      action:
        "Serve signed written termination notice with the address and effective date on or before the start of the notice period, and verify landlord statutory grounds."
    },
    {
      id: "ab-breach-eviction-notices-14-day-48-hr-24-hr",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Breach & Severe Conduct Notices (14-Day, 48-Hour & 24-Hour)",
      citation: "Alberta RTA",
      keywords: ["14 days", "24 hours", "48 hours", "breach", "eviction", "assault", "damage", "objection"],
      summary:
        "Depending on the situation, Alberta's RTA provides specific written notices—such as at least 14 clear days for a substantial breach, 24 hours' notice for significant damage or physical assault/threat of physical assault, or specific notices for unauthorized occupants. A tenant who objects in writing to a non-payment 14-day notice before expiry can stop automatic termination unless the landlord obtains an RTDRS or court order.",
      action:
        "Put specific reasons, dates, and required times in writing, serve properly, and apply to RTDRS or court rather than using self-help."
    },
    {
      id: "ab-entry-notice-24-hours-8am-8pm",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "24-Hour Written Notice for Landlord Entry (8:00 a.m. – 8:00 p.m.)",
      citation: "Alberta RTA s. 23",
      keywords: ["entry", "enter", "24 hours", "8am", "8pm", "inspection", "repairs", "privacy"],
      summary:
        "Except in emergencies, with consent at the time of entry, or under specific statutory exceptions, a landlord must give at least 24 hours' written notice stating the reason, date, and time between 8:00 a.m. and 8:00 p.m. on a non-holiday.",
      action:
        "Give signed written notice with date, time, and permitted reason at least 24 hours in advance, and keep entry within 8:00 a.m. to 8:00 p.m."
    },
    {
      id: "ab-repairs-minimum-housing-standards-no-withholding",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Repairs, Minimum Housing Standards & Why Rent Cannot Just Be Withheld",
      citation: "Alberta RTA s. 16(c), s. 37; Public Health Act / Housing Regulation",
      keywords: ["repairs", "heat", "hot water", "habitable", "minimum housing", "withhold rent", "rtdrs"],
      summary:
        "Landlords must keep rental premises habitable and compliant with minimum housing and public health standards (including heat, hot water, utilities where included, and basic safety/weatherproofing). Tenants generally cannot simply withhold rent on their own; remedies for a landlord breach include applying to RTDRS or court for damages, rent abatement, or termination (or contacting public health for health-standard violations).",
      action:
        "Report maintenance issues in writing promptly, document conditions, and seek RTDRS/court or public health remedies rather than unilaterally withholding rent."
    },
    {
      id: "ab-locks-security-devices-no-self-help",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "Locks, Security Devices & Ban on Self-Help Evictions",
      citation: "Alberta RTA",
      keywords: ["locks", "keys", "lockout", "self-help", "bailiff", "civil enforcement", "security device"],
      summary:
        "Landlords cannot forcibly evict or lock out a tenant without a proper legal order and enforcement through a Civil Enforcement Bailiff. Locks generally cannot be changed or added without agreement/providing a key (except certain interior-only security devices a tenant may install and address at move-out).",
      action:
        "Use proper RTDRS/court orders and Civil Enforcement Bailiffs for possession enforcement; do not lock out tenants or change locks without authority."
    },
    {
      id: "ab-pets-occupants-sublet-assignment",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Pets, Roommates/Occupants & Subletting / Lease Assignment",
      citation: "Alberta RTA s. 22",
      keywords: ["pets", "roommate", "occupant", "sublet", "sublease", "assign", "assignment", "consent"],
      summary:
        "Assigning or subletting a residential tenancy agreement generally requires the landlord's written consent, which cannot be unreasonably withheld. Rules on pets and additional occupants depend on the written lease terms, co-tenant vs. occupant status, and whether occupancy breaches the agreement or causes damage/disturbance.",
      action:
        "Request sublet or assignment consent in writing, review lease terms on pets and occupants, and respond promptly with clear, reasonable grounds."
    },
    {
      id: "ab-abandoned-goods-30-day-storage",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Abandoned Property & Storage / Disposal Rules",
      citation: "Alberta RTA; Residential Tenancies Ministerial Regulation",
      keywords: ["abandoned", "belongings", "goods", "storage", "30 days", "left behind"],
      summary:
        "When a tenant abandons premises or leaves personal property behind after a tenancy ends, specific statutory rules govern whether items can be disposed of immediately (such as low-value items below the prescribed threshold or unsanitary/perishable goods) or must be stored and handled under retention and record-keeping rules.",
      action:
        "Follow Alberta's statutory abandonment and property-handling rules and keep required records of stored, returned, or disposed goods."
    },
    {
      id: "ab-rtdrs-dispute-resolution-limit",
      audience: "BOTH",
      status: "ENFORCEABLE",
      title: "Residential Tenancy Dispute Resolution Service (RTDRS) & Claim Limit",
      citation: "Alberta RTA; RTDRS Regulation",
      keywords: ["rtdrs", "dispute", "hearing", "100000", "claim limit", "court of king's bench"],
      summary:
        "Many landlord-tenant disputes under the RTA (such as unpaid rent/utilities, security deposits, damages, termination, or possession) can be brought to the Residential Tenancy Dispute Resolution Service (RTDRS) up to its $100,000 claim limit, or to the Court of King's Bench.",
      action:
        "Gather written notices, receipts, inspection photos, and tenancy records before filing an RTDRS application or attending a hearing."
    }
  ];

  window.APP_CHUNKS.lawsDataAB = true;
})();
