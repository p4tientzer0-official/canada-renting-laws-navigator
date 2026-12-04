/* Nova Scotia — Complete Renting Law Data (Expanded 9-Rule Set) */
(function () {
  "use strict";

  window.APP_CHUNKS = window.APP_CHUNKS || {};
  window.NS_RENTING_LAWS = [];

  window.NS_RENTING_LAWS.push(
    {
      id: "ns-standard-lease-form-p-and-10-day-act-copy",
      audience: "BOTH",
      status: "ENFORCEABLE",
      title: "Standard Form of Lease (Form P) & 10-Day Copy of the Act",
      citation: "Nova Scotia Residential Tenancies Act ss. 8, 9(2); Standard Form of Lease Regulations",
      keywords: ["standard lease", "form p", "written lease", "10 days", "copy of act", "void clause"],
      summary:
        "Nova Scotia publishes Form P (Standard Form of Lease), and the statutory conditions under the Act apply to every residential tenancy regardless of custom lease wording—any clause conflicting with the Act is unenforceable. Within 10 days of the start of the tenancy, the landlord must provide at least one named tenant with a paper copy, electronic copy, or link to the Residential Tenancies Act.",
      action:
        "Use Nova Scotia's Standard Form of Lease (Form P), provide a copy or link to the Act within 10 days, and ignore any custom lease term that tries to waive statutory rights."
    },
    {
      id: "ns-security-deposit-half-month-trust-no-top-up",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Security Deposit Cap (Max Half Month), Trust Account & No Rent-Increase Top-Ups",
      citation: "Nova Scotia Residential Tenancies Act s. 12; Residential Tenancies Regulations s. 5",
      keywords: ["security deposit", "half month", "50%", "pet deposit", "key deposit", "trust account", "top up", "0%"],
      summary:
        "A security deposit in Nova Scotia cannot exceed half of one month's rent and is the sole deposit allowed (no separate pet deposit, key deposit, or last-month prepayment). The landlord must place it in a trust account by the 3rd banking day after receipt, cannot demand an additional deposit top-up when rent increases later, and owes 0% statutory interest (the prescribed rate since January 1, 2013).",
      action:
        "Cap deposits at half of the initial monthly rent, deposit funds into a trust account within 3 banking days, and never request or pay extra pet, key, or top-up deposits."
    },
    {
      id: "ns-security-deposit-10-day-return-form-r-form-s",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "10-Day Security Deposit Return or Claim Rule (Form R / Form S)",
      citation: "Nova Scotia Residential Tenancies Act s. 12A; Residential Tenancies Program (Form R / Form S)",
      keywords: ["10 days", "return deposit", "form r", "form s", "wear and tear", "move out", "claim"],
      summary:
        "Within 10 days after the tenancy ends, the landlord must return the security deposit in full, obtain the tenant's written consent to retain part or all of it, or file a formal claim (Form R) with the Residential Tenancies Program for unpaid rent or damage beyond normal wear and tear. If the landlord neither returns the deposit nor files within 10 days, the tenant can apply (Form S) to recover it.",
      action:
        "Complete move-in and move-out inspections, and return the deposit or file Form R within 10 calendar days of lease termination (or file Form S if unreturned)."
    },
    {
      id: "ns-rent-increase-5-percent-cap-4-months-notice",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "5% Rent Cap (Through Dec 31, 2027), 12-Month Rule & 4 Months' Written Notice",
      citation: "Nova Scotia Residential Tenancies Act s. 11; Interim Residential Rental Increase Cap Act",
      keywords: ["rent increase", "5%", "5 percent", "rent cap", "2027", "4 months", "8 weeks", "12 months", "form m"],
      summary:
        "For existing tenants in the same unit (including renewing a fixed-term lease), Nova Scotia caps annual rent increases at 5% through December 31, 2027. Rent cannot be raised in the first 12 months or more than once every 12 months, and requires written notice stating the increase amount and effective date at least 4 months ahead for month-to-month or year-to-year leases (8 weeks for week-to-week; 7 months on Form M for land-lease communities).",
      action:
        "Verify the 12-month interval, 5% cap, and 4-month (or 8-week) written notice before raising rent, and apply to the Residential Tenancies Program if an unlawful increase is demanded."
    },
    {
      id: "ns-subletting-rent-cap-and-consent",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Subletting Rules & Prohibition on Charging Above Existing Rent",
      citation: "Nova Scotia Residential Tenancies Act s. 9(1) Statutory Condition 6; 2024 Amendments",
      keywords: ["sublet", "sublease", "assign", "assignment", "overcharge", "consent"],
      summary:
        "A tenant may assign or sublet a rental unit only with the landlord's consent, which the landlord cannot arbitrarily or unreasonably withhold (and may charge only actual administrative expenses incurred, up to statutory limits). Under Nova Scotia law, a tenant who sublets a unit cannot charge the subtenant more than the rent charged by the landlord.",
      action:
        "Request sublet or assignment consent in writing, keep sublet rent at or below the existing lease rent, and apply to the Director if consent is unreasonably refused."
    },
    {
      id: "ns-entry-notice-24-hours-and-lock-changes",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "24-Hour Written Entry Notice & Ban on Unilateral Lock Changes",
      citation: "Nova Scotia Residential Tenancies Act s. 9(1) Statutory Conditions 7, 7A, 8",
      keywords: ["entry", "enter", "24 hours", "30 days", "privacy", "locks", "change locks", "lockout", "text"],
      summary:
        "Except in an emergency to protect life or property, with tenant consent (given at entry or up to 30 days prior), or where the unit appears abandoned, a landlord must give written notice stating a reasonable purpose at least 24 hours (and not more than 30 days) before entry, delivered via s. 15(2) methods or by text to a number provided by the tenant for entry notices. Neither the landlord nor the tenant may alter door locks during occupancy without mutual consent.",
      action:
        "Give 24 hours' written notice with a reasonable purpose before non-emergency entry, and never change locks or lock out a tenant without mutual consent or an eviction order."
    },
    {
      id: "ns-repairs-habitability-and-tenant-cleanliness",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Landlord Repair & Habitability Duties vs. Tenant Cleanliness",
      citation: "Nova Scotia Residential Tenancies Act s. 9(1) Statutory Conditions 1, 4",
      keywords: ["repairs", "maintenance", "habitable", "heat", "plumbing", "cleanliness", "damage", "form j"],
      summary:
        "Landlords must keep the premises in a good state of repair and fit for habitation throughout the tenancy and comply with all health, safety, and housing standards. Tenants are responsible for ordinary interior cleanliness and repairing damage caused by wilful or negligent acts of the tenant or their guests—and should seek a Residential Tenancies order (Form J) rather than withholding rent unilaterally.",
      action:
        "Report repair issues in writing with dates and photos, maintain ordinary cleanliness, and file Form J with the Residential Tenancies Program if essential repairs are ignored."
    },
    {
      id: "ns-fixed-term-end-vs-month-to-month-form-c",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Fixed-Term Lease Auto-End vs. Month-to-Month Notice to Quit (Form C)",
      citation: "Nova Scotia Residential Tenancies Act ss. 10, 10A; Form C",
      keywords: ["fixed term", "month to month", "notice to quit", "form c", "end of lease", "move out", "1 month"],
      summary:
        "In Nova Scotia, a fixed-term lease ends automatically on the end date stated in the lease and does not renew on its own unless the parties sign a new agreement or the tenant stays on with the landlord's consent (converting to month-to-month). To end a month-to-month tenancy, a tenant must give at least one full rental month's written notice on Form C before the day rent is due.",
      action:
        "Check whether your lease is fixed-term (ends on the stated date without notice) or month-to-month (serve signed Form C before the rent due date preceding your final full month)."
    },
    {
      id: "ns-non-payment-3-days-and-additional-eviction-notices",
      audience: "BOTH",
      status: "CONDITIONAL",
      title: "Non-Payment Eviction Notice (After 3 Grace Days) & Additional Grounds (Form F / Form J)",
      citation: "Nova Scotia Residential Tenancies Act s. 10; Form D / Form E / Form F / Form J",
      keywords: ["non-payment", "unpaid rent", "3 days", "10 days", "form f", "form j", "eviction", "notice to quit"],
      summary:
        "If rent is unpaid 3 calendar days after the due date, a landlord may serve a Notice to Quit for non-payment effective no earlier than the 10th day after service; the tenant voids the notice by paying all arrears within 10 days or may apply (Form J) within 10 days to dispute it. For special circumstances—such as week-to-week rent over 7 days late, uninhabitable premises after fire/flood, foreclosure, or loss of employment-tied housing—landlords use Form F (at least 7 days' notice) and apply via Form J if contested.",
      action:
        "Track calendar-day deadlines strictly, pay arrears or file Form J within 10 days to contest a non-payment notice, and never enforce an eviction without a Residential Tenancies order."
    }
  );

  window.APP_CHUNKS.lawsDataNS = true;
})();
