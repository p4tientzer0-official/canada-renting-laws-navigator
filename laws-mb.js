/* =====================================================================
   MANITOBA RENTING LAWS DATABASE (laws-mb.js)
   Governing Law: The Residential Tenancies Act (C.C.S.M. c. R119)
   Authority: Residential Tenancies Branch (Manitoba)
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};
  window.MANITOBA_RENTING_LAWS = [
    {
      id: "mb-security-deposit-half-month-interest-14-day",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit (Max Half Month), 0.5% Interest & 14-Day / 28-Day Rule",
      citation: "Manitoba Residential Tenancies Act (C.C.S.M. c. R119) Part 3",
      keywords: ["security deposit", "half month", "50%", "14 days", "28 days", "interest", "wear and tear", "rtb"],
      summary:
        "A landlord in Manitoba cannot charge more than half of one month's rent as a security deposit, must give written acknowledgment of receipt, and must pay statutory interest (0.5% per year for 2026). After the tenancy ends, a landlord with no claim must return the deposit plus interest within 14 days, or send written notice of any proposed claim within 28 days for unpaid rent, unpaid tenant utilities, or damage beyond normal wear and tear.",
      action:
        "Provide written deposit receipt details, complete condition reports, and follow the 14-day return or 28-day written claim timeline under Manitoba RTA rules."
    },
    {
      id: "mb-pet-damage-deposit-and-service-animals",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Pet Damage Deposit (Up to 1 Month), Pet Rules & Service Animals",
      citation: "Manitoba RTA ss. 29.1–29.2; Manitoba Human Rights Code",
      keywords: ["pet", "pet deposit", "pet damage deposit", "no pets", "service animal", "1 month", "rtb"],
      summary:
        "Where pets are permitted, Manitoba allows a pet damage deposit of up to one rental payment period's rent (maximum one pet deposit per tenancy) and permits reasonable written no-pet rules in tenancy agreements. Certified service animals are protected and cannot be refused under a no-pet clause or charged a pet deposit.",
      action:
        "Check lease pet terms, never charge a pet deposit or apply a no-pet bar to a service animal, and document any pet-caused damage with condition records."
    },
    {
      id: "mb-tenant-services-deposit-and-48-hour-cooling-off",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Tenant Services Security Deposit & 48-Hour Cancellation Window",
      citation: "Manitoba RTA ss. 7.1, 29.3–29.4.1",
      keywords: ["tenant services", "services deposit", "laundry", "storage", "48 hours", "cancel"],
      summary:
        "Where a tenancy agreement includes tenant services (such as laundry, storage, or security/facility services), any tenant services security deposit is capped at half of the monthly charge for those services, and a tenant who signs an agreement with tenant services may generally cancel within 48 hours before taking possession.",
      action:
        "Put tenant services terms in writing, cap any services deposit at half the monthly service charge, and respect the 48-hour pre-possession cancellation rule."
    },
    {
      id: "mb-rent-increase-12-months-3-months-notice-guideline",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Rent Increases: Once Every 12 Months, 3 Months' Notice & $2,000 Threshold (2027)",
      citation: "Manitoba RTA; Manitoba Residential Tenancies Branch (RTB)",
      keywords: ["rent increase", "raise rent", "rent hike", "3 months", "12 months", "guideline", "2000", "1670", "rtb"],
      summary:
        "In Manitoba, rent can generally be increased only once every 12 months with at least 3 months' written notice on the RTB Notice of Rent Increase form, subject to annual rent-increase guidelines and statutory exemptions (with the monthly rent exemption threshold rising from $1,670 to $2,000 effective January 1, 2027).",
      action:
        "Check the 12-month rule, serve written notice at least 3 months ahead, and verify current RTB guideline and exemption thresholds before charging higher rent."
    },
    {
      id: "mb-written-agreement-and-reasonable-house-rules",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Written Tenancy Agreements & Reasonable Written House Rules",
      citation: "Manitoba RTA ss. 7, 11",
      keywords: ["written lease", "tenancy agreement", "house rules", "reasonable", "copy"],
      summary:
        "Tenancy agreements in Manitoba are governed by the RTA (with prescribed forms required where applicable, such as agreements involving tenant services), and any house rules established by a landlord must be in writing, made known to the tenant, and reasonable in all the circumstances.",
      action:
        "Use required written forms, provide signed copies of documents, and ensure any house rules are clear, fair, and reasonable."
    },
    {
      id: "mb-entry-notice-24-hours-and-showings",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Entry Notice Rules: At Least 24 Hours' Written Notice & Showing Rules",
      citation: "Manitoba RTA s. 33; Bill 13 (The Residential Tenancies Amendment Act, Oct 29, 2026)",
      keywords: ["entry", "enter", "24 hours", "two weeks", "showing", "inspection", "emergency", "rtb"],
      summary:
        "Except in a genuine emergency or with the tenant's consent, a Manitoba landlord must give at least 24 hours' and no more than two weeks' written notice stating the date, time, and reason for entry at reasonable hours (including 24 hours' written notice for prospective tenant showings under the October 29, 2026 RTA amendments).",
      action:
        "Serve written notice 24 hours to 2 weeks before entry with date, time, and reason, offer reasonable alternative times if needed, and contact the RTB if entry rules are breached."
    },
    {
      id: "mb-termination-and-eviction-notice-periods",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Termination & Eviction Notice Periods (Month-to-Month, Breach & Own Use)",
      citation: "Manitoba RTA Part 6; Residential Tenancies Branch (RTB)",
      keywords: ["notice to end", "termination", "eviction", "move out", "5 days", "3 months", "4 months", "5 months", "rtb"],
      summary:
        "For month-to-month tenancies, a tenant generally gives one full rental payment period's written notice to end the tenancy, or 5 days' notice if an unaddressed breach puts health or safety at risk. Landlords ending a tenancy for own/family occupancy, demolition, or major renovation must give 3, 4, or 5 months' written notice depending on the local vacancy rate, and must obtain an RTB Order of Possession rather than forcing a tenant out.",
      action:
        "Confirm the exact notice period for the tenancy type and ground, keep written proof of service, and apply to the RTB if an eviction notice is disputed or enforced."
    },
    {
      id: "mb-repairs-appearance-and-rtb-resolution",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Landlord Repair & Appearance Duties, Tenant Care & RTB Mediation/Orders",
      citation: "Manitoba RTA ss. 58–59.2; Residential Tenancies Branch",
      keywords: ["repairs", "maintenance", "appearance", "delay", "compensation", "withhold rent", "rtb", "dispute"],
      summary:
        "Landlords must maintain rental units and residential complexes in a proper state of repair and appearance and provide promised services, while tenants must keep the unit reasonably clean and report issues promptly. Tenants should not unilaterally withhold rent—instead, disputes over repairs or compensation go to the RTB for inspection, repair orders, or rent redirection.",
      action:
        "Document maintenance requests in writing, keep paying rent unless ordered otherwise, and ask the RTB to inspect and order repairs if delayed."
    },
    {
      id: "mb-anti-lockout-no-contracting-out-vital-services",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "No Contracting Out of the Act, Illegal Lockouts & Vital Services",
      citation: "Manitoba RTA ss. 3, 60–61; Residential Tenancies Commission",
      keywords: ["lockout", "locks", "vital services", "heat", "water", "contract out", "waiver", "illegal"],
      summary:
        "Any lease clause that attempts to waive or contract out of rights under Manitoba's Residential Tenancies Act is void. A landlord cannot lock a tenant out without an RTB Order of Possession, alter locks without consent, or deliberately cut off vital services such as heat, water, or electricity.",
      action:
        "Never sign away statutory RTA rights or change locks/shut off utilities; contact the RTB immediately for emergency orders if locked out."
    },
    {
      id: "mb-subletting-and-lease-assignment",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Subletting & Lease Assignment Rules",
      citation: "Manitoba RTA ss. 44–49; Residential Tenancies Branch",
      keywords: ["sublet", "sublease", "assign", "assignment", "consent", "break lease", "rtb"],
      summary:
        "A tenant in Manitoba may assign or sublet a rental unit with the landlord's written consent, and the landlord cannot unreasonably withhold consent or charge an unreasonable fee beyond actual administrative expenses.",
      action:
        "Request consent in writing with the prospective subtenant or assignee's details, and apply to the RTB if consent is unreasonably refused."
    }
  ];

  window.APP_CHUNKS.lawsDataMB = true;
})();
