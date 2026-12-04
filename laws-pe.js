/* =====================================================================
   PRINCE EDWARD ISLAND RENTING LAWS DATABASE (laws-pe.js)
   Governing Law: Residential Tenancy Act (RSPEI 1988, c. R-13.11)
   Authority: PEI Rental Office / Island Regulatory and Appeals Commission (IRAC)
   ===================================================================== */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};
  window.PEI_RENTING_LAWS = [
    {
      id: "pei-written-lease-10-day-copy-and-deposit-cap",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Written Lease (10-Day Copy & Prior Rent), Security Deposit Cap & 15-Day Return Rule",
      citation: "PEI Residential Tenancy Act (RSPEI 1988, c. R-13.11); PEI Rental Office",
      keywords: ["written lease", "10 days", "15 days", "security deposit", "1 month", "1 week", "interest", "2.75%", "prior rent", "irac"],
      summary:
        "Tenancy agreements in PEI must be in writing with required statutory details, a copy provided to the tenant within 10 days, and disclosure of the rent paid by the previous tenant. Security deposits cannot exceed one rental period's rent (one month's rent if paid monthly; one week's rent if paid weekly), accrue statutory interest (2.75% for 2026), cannot include automatic forfeiture clauses, and give the landlord 15 days after the tenancy ends to return the deposit with interest, get written tenant consent, or apply to the Rental Office.",
      action:
        "Provide a written tenancy agreement copy within 10 days with prior rent disclosures, keep any single security deposit within one rental period's rent, and return or apply with the Rental Office within 15 days of move-out."
    },
    {
      id: "pei-rent-increase-annual-cap-form-8-3-months",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Annual Rent Increase Cap (2.0% in 2026 / 2.1% in 2027), Form 8 & Form 9 Rules",
      citation: "PEI Residential Tenancy Act ss. 48–50; Form 8 / Form 9; PEI Rental Office",
      keywords: ["rent increase", "2%", "2.0%", "2.1%", "3%", "form 8", "form 9", "form 10", "3 months", "3 weeks", "12 months", "rental office"],
      summary:
        "In PEI, rent is tied to the unit (including between tenants) and can generally be increased only once every 12 months up to the Director's allowable annual increase—2.0% for 2026 and 2.1% for 2027 (never more than 3% by law)—with at least 3 months' written notice on Form 8 (3 weeks for weekly tenancies). Increases above the allowable amount require a Form 9 application and Rental Office Order before charging.",
      action:
        "Check the 12-month interval and annual allowable rate, serve Form 8 at least 3 months ahead (3 weeks for weekly), obtain an Order on Form 9 before charging above the allowable amount, and apply on Form 2A if overcharged."
    },
    {
      id: "pei-eviction-non-payment-form-4a-10-day-cure",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Non-Payment of Rent Eviction Notice (Form 4 / 4A) & 10-Day Pay/Dispute Window",
      citation: "PEI Residential Tenancy Act ss. 60–61; Form 4 / Form 4A; PEI Rental Office",
      keywords: ["eviction", "form 4", "form 4a", "10 days", "20 days", "unpaid rent", "arrears", "rental office"],
      summary:
        "In PEI, a landlord may serve a written eviction notice for unpaid rent (Form 4 / Form 4A) the day after rent is due, taking effect 20 days after service. Paying all overdue rent within 10 days of receiving the notice cancels it automatically, or the tenant may file an application with the Rental Office within 10 days to dispute the notice.",
      action:
        "Pay all arrears within 10 days of service to void a non-payment notice, or file a Rental Office dispute application within 10 days; landlords must obtain a Rental Office eviction order before enforcing removal."
    },
    {
      id: "pei-eviction-landlord-use-renovations-form-4b",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Eviction Notices for Cause, Landlord/Purchaser Own Use & Renovations (Form 4B)",
      citation: "PEI Residential Tenancy Act ss. 61–68; Form 4B; PEI Rental Office",
      keywords: ["form 4b", "own use", "purchaser", "renovation", "demolition", "bad faith", "right of first refusal", "eviction"],
      summary:
        "Ending a tenancy for cause, landlord or purchaser personal occupancy, demolition, or major renovations requiring vacant possession requires proper written notice on Form 4B meeting statutory notice periods and good-faith rules. Tenants evicted for major repairs/renovations have a statutory right of first refusal to re-occupy the unit once work is finished, and bad-faith notices carry statutory compensation remedies.",
      action:
        "Verify the statutory ground and notice period on Form 4B, exercise any right of first refusal in writing before vacating for renovations, and apply to the Rental Office to contest invalid or bad-faith notices."
    },
    {
      id: "pei-entry-notice-24-hours-9am-9pm",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Entry Notice Rules: At Least 24 Hours' Written Notice (9:00 a.m. – 9:00 p.m.)",
      citation: "PEI Residential Tenancy Act; PEI Rental Office Entry Guidelines",
      keywords: ["entry", "enter", "24 hours", "9am", "9pm", "inspection", "showing", "repairs", "emergency"],
      summary:
        "In Prince Edward Island, a landlord (or agent/contractor) may enter a rental unit only after giving at least 24 hours' written notice and entering between 9:00 a.m. and 9:00 p.m. for permitted reasons such as repairs, inspections, or showings. Notice is not required in an emergency to protect health, safety, or property, or if the tenant consents at the time or up to 10 days beforehand.",
      action:
        "Serve at least 24 hours' written notice for entry between 9:00 a.m. and 9:00 p.m. unless an emergency or valid tenant consent applies, and file Form 2A if unlawful entry occurs."
    },
    {
      id: "pei-repairs-habitability-and-emergency-repairs",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Habitability, Landlord Maintenance Duties & Emergency Repairs",
      citation: "PEI Residential Tenancy Act ss. 28–29; Form 2A; PEI Rental Office",
      keywords: ["repairs", "maintenance", "habitability", "emergency repairs", "withhold rent", "form 2a", "rental office"],
      summary:
        "Under ss. 28–29 of the PEI Residential Tenancy Act, landlords must provide and maintain residential premises in a state of repair that complies with health, safety, and housing standards and makes the unit suitable for occupation, while tenants must maintain ordinary cleanliness and repair negligent damage. Tenants should not unilaterally withhold rent—use Form 2A for repair orders or follow statutory emergency-repair rules.",
      action:
        "Notify the landlord in writing of needed repairs, follow s. 29 rules before paying for urgent emergency repairs, and apply to the Rental Office on Form 2A if repairs are ignored."
    },
    {
      id: "pei-anti-lockout-locks-and-retaliation",
      audience: "BOTH",
      status: "UNENFORCEABLE",
      title: "Ban on Illegal Lockouts, Unauthorized Lock Changes & Retaliation",
      citation: "PEI Residential Tenancy Act; PEI Rental Office",
      keywords: ["lockout", "locks", "retaliation", "vital services", "illegal eviction", "self-help"],
      summary:
        "A landlord in PEI cannot change the locks, bar a tenant from the unit, seize tenant property, or cut off essential services without a Rental Office order and lawful enforcement, nor retaliate against a tenant for exercising rights under the Residential Tenancy Act.",
      action:
        "Never perform self-help lockouts or lock changes; contact the PEI Rental Office immediately for urgent intervention if locked out or retaliated against."
    },
    {
      id: "pei-subletting-and-lease-assignment",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Subletting & Lease Assignment Rules",
      citation: "PEI Residential Tenancy Act s. 30; PEI Rental Office",
      keywords: ["sublet", "sublease", "assign", "assignment", "consent", "rental office"],
      summary:
        "Under s. 30 of the PEI Residential Tenancy Act, a tenant may sublet or assign a rental unit with the landlord's consent, and the landlord cannot arbitrarily or unreasonably withhold consent or charge a fee exceeding actual expenses incurred.",
      action:
        "Request the landlord's written consent with proposed subtenant/assignee details, and apply to the Rental Office on Form 2A if consent is unreasonably withheld."
    },
    {
      id: "pei-rental-office-and-irac-appeals",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "PEI Rental Office Applications (Form 2A) & Appeals to IRAC",
      citation: "PEI Residential Tenancy Act; Form 2A; Island Regulatory and Appeals Commission (IRAC)",
      keywords: ["rental office", "form 2a", "irac", "appeal", "hearing", "order", "dispute"],
      summary:
        "Disputes over deposits, rent overcharges, repairs, entry, or eviction notices in PEI are heard by the Director of Residential Tenancy at the PEI Rental Office (via Form 2A), and decisions of the Director may be appealed within the statutory appeal period to the Island Regulatory and Appeals Commission (IRAC).",
      action:
        "File Form 2A with supporting lease, receipt, and photo evidence at the PEI Rental Office, and note the strict deadline on any order if appealing to IRAC."
    }
  ];

  window.APP_CHUNKS.lawsDataPE = true;
})();
