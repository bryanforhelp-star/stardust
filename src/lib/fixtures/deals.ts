export type ContractStatus =
  | "drafting"
  | "sent"
  | "countered"
  | "signed"
  | "expired";

export type RiskSeverity = "low" | "medium" | "high";

export type RiskFlag = {
  id: string;
  severity: RiskSeverity;
  label: string;
  quote: string; // excerpt from contract
  why: string; // plain-english reason it matters
  suggest: string; // counter-language creator can send back
};

export type Contract = {
  id: string;
  brandId: string;
  title: string;
  status: ContractStatus;
  sentDaysAgo: number;
  amount: number;
  usage: string; // "90d paid, 1 market"
  deliverables: string[];
  template?: string; // template id this was generated from
  flags: RiskFlag[];
};

export const CONTRACT_TEMPLATES: {
  id: string;
  name: string;
  description: string;
  usage: string;
  deliverables: string[];
  baseTerms: string[];
}[] = [
  {
    id: "tpl_ugc_std",
    name: "Standard UGC deliverable",
    description:
      "30s master + 2 cutdowns + raw B-roll. 90-day paid usage, single market. The default brand deal shape.",
    usage: "90 days paid, all placements, 1 market",
    deliverables: [
      "1 × 30s vertical master (9:16)",
      "2 × 15s cutdowns",
      "1 × static still",
      "Raw B-roll (full take)",
    ],
    baseTerms: [
      "Creator retains ownership of raw footage",
      "Usage: 90 days from first paid deployment",
      "2 rounds of revisions included",
      "Payment: 50% on brief approval, 50% on final delivery",
    ],
  },
  {
    id: "tpl_exclusivity_free",
    name: "Exclusivity-free",
    description:
      "Same deliverables as standard but explicitly no category exclusivity. Protect your future bookings.",
    usage: "90 days paid, all placements, 1 market, NO EXCLUSIVITY",
    deliverables: [
      "1 × 30s vertical master",
      "2 × 15s cutdowns",
      "1 × static still",
    ],
    baseTerms: [
      "Creator may work with any brand in any category during and after this engagement",
      "Usage: 90 days paid only",
      "Creator retains ownership of raw footage",
      "2 rounds of revisions included",
    ],
  },
  {
    id: "tpl_performance",
    name: "Performance-based",
    description:
      "Reduced upfront + bonus tied to a named metric (ROAS, CPA, CTR). Higher upside for you if the ad prints.",
    usage: "90 days paid + performance bonus tier",
    deliverables: ["1 × 30s master", "2 × 15s cutdowns"],
    baseTerms: [
      "Base fee: 60% of flat rate",
      "Bonus: 100% of base if ad hits agreed ROAS within 30 days",
      "Performance measured by brand's ad platform reporting, shared monthly",
    ],
  },
  {
    id: "tpl_rush",
    name: "Rush turnaround",
    description:
      "48–72hr delivery with a 25% rush premium baked in. For flash drops and urgent campaigns.",
    usage: "30 days paid, 1 placement, 1 market",
    deliverables: ["1 × 30s master", "1 × 15s cutdown"],
    baseTerms: [
      "Delivery within 72 hours of brief approval",
      "25% rush premium on standard rate",
      "1 round of revisions",
      "Usage: 30 days from first deployment",
    ],
  },
];

export const CONTRACTS: Contract[] = [
  {
    id: "ct_001",
    brandId: "br_luma",
    title: "Luma Skin — Derm gatekeeper angle",
    status: "countered",
    sentDaysAgo: 3,
    amount: 2400,
    usage: "12 months paid, all placements, global",
    template: "tpl_ugc_std",
    deliverables: [
      "1 × 30s vertical master",
      "2 × 15s cutdowns",
      "Raw B-roll (full take)",
      "Rights for whitelisted spend up to $25k",
    ],
    flags: [
      {
        id: "fl_001_a",
        severity: "high",
        label: "Usage term 4x industry standard",
        quote: "Brand retains unrestricted usage rights for twelve (12) months globally across all placements.",
        why: "Industry standard for UGC is 90 days, one market. 12 months global means they can run your face for a year everywhere without renewal fees. Typical uplift: 3–4x base rate.",
        suggest: "Counter: 'Usage term to 90 days, one market. Extensions at $X per 90 days or 150% of base rate for a 12-month global renewal.'",
      },
      {
        id: "fl_001_b",
        severity: "high",
        label: "Unlimited whitelisted spend without kicker",
        quote: "Brand may whitelist content on Creator's handle(s) with no cap on spend or duration.",
        why: "Whitelisting lets them run paid ads *from your account* using your social proof. Uncapped spend means they could put $500k behind it with no additional compensation to you.",
        suggest: "Counter: cap at $25k spend, 60-day window, whitelist fee = 20% of spend above $25k. Or remove whitelisting entirely.",
      },
      {
        id: "fl_001_c",
        severity: "medium",
        label: "Category exclusivity clause buried in section 8",
        quote: "Creator agrees not to promote competing skincare products for a period of six (6) months post-delivery.",
        why: "Six-month skincare exclusivity on a $2.4k deal means you can't work with Glossier, Rhode, Glow Atlas, etc. for half a year. The math rarely works.",
        suggest: "Counter: remove entirely, or narrow to direct competitors (name them explicitly) and reduce to 60 days.",
      },
      {
        id: "fl_001_d",
        severity: "low",
        label: "Revisions not capped",
        quote: "Creator agrees to provide revisions until Brand is satisfied with deliverables.",
        why: "Unlimited revisions = scope creep. You could spend 3 weeks on a $2.4k deal.",
        suggest: "Counter: 'Up to 2 rounds of revisions included. Additional rounds at $350 each.'",
      },
    ],
  },
  {
    id: "ct_002",
    brandId: "br_kenji",
    title: "Kenji Coffee — Trash-the-grinder",
    status: "signed",
    sentDaysAgo: 8,
    amount: 1400,
    usage: "90 days paid, all placements, 1 market",
    template: "tpl_ugc_std",
    deliverables: [
      "1 × 30s vertical master",
      "2 × 15s cutdowns",
      "Raw B-roll",
    ],
    flags: [],
  },
  {
    id: "ct_003",
    brandId: "br_ridge",
    title: "Ridge Fitness — HRV 30-day experiment",
    status: "drafting",
    sentDaysAgo: 0,
    amount: 3600,
    usage: "90 days paid, all placements, 1 market",
    template: "tpl_performance",
    deliverables: [
      "1 × 60s long-form (16:9 + 9:16 cut)",
      "2 × 30s cutdowns",
      "1 × 15s cutdown",
      "Raw B-roll of all 30 days",
    ],
    flags: [],
  },
  {
    id: "ct_004",
    brandId: "br_wren",
    title: "Wren — 30 day ritual testimonial",
    status: "sent",
    sentDaysAgo: 2,
    amount: 1800,
    usage: "90 days paid, all placements, 1 market",
    template: "tpl_ugc_std",
    deliverables: [
      "1 × 30s vertical master",
      "2 × 15s cutdowns",
      "1 × static still",
    ],
    flags: [
      {
        id: "fl_004_a",
        severity: "medium",
        label: "Health-claim approval clause is vague",
        quote: "Creator shall submit all references to health outcomes for Brand approval prior to posting.",
        why: "Supplement brands are FTC-sensitive. This clause is fair in principle, but without a turnaround SLA they can sit on approval and block your delivery timeline.",
        suggest: "Counter: 'Brand to return approval or change requests within 3 business days; silence = approval.'",
      },
    ],
  },
  {
    id: "ct_005",
    brandId: "br_folio",
    title: "Folio Finance — Whiteboard explainer",
    status: "drafting",
    sentDaysAgo: 0,
    amount: 2800,
    usage: "90 days paid, all placements, US only",
    template: "tpl_ugc_std",
    deliverables: ["1 × 45s master", "2 × 20s cutdowns", "Raw B-roll"],
    flags: [],
  },
];

// --- Invoices ---

export type InvoiceStatus =
  | "draft"
  | "sent"
  | "viewed"
  | "paid"
  | "overdue";

export type Invoice = {
  id: string;
  number: string;
  brandId: string;
  contractId?: string;
  amount: number;
  issuedDaysAgo: number;
  dueDaysAgo: number; // negative = due in future, positive = overdue by
  status: InvoiceStatus;
  lineItems: { label: string; amount: number }[];
};

export const INVOICES: Invoice[] = [
  {
    id: "inv_001",
    number: "STR-00112",
    brandId: "br_kenji",
    contractId: "ct_002",
    amount: 700,
    issuedDaysAgo: 10,
    dueDaysAgo: -20,
    status: "viewed",
    lineItems: [
      { label: "Deposit — 50% of $1,400", amount: 700 },
    ],
  },
  {
    id: "inv_002",
    number: "STR-00113",
    brandId: "br_kenji",
    contractId: "ct_002",
    amount: 700,
    issuedDaysAgo: 1,
    dueDaysAgo: -29,
    status: "sent",
    lineItems: [
      { label: "Final — 50% of $1,400 on delivery", amount: 700 },
    ],
  },
  {
    id: "inv_003",
    number: "STR-00109",
    brandId: "br_ridge",
    amount: 1800,
    issuedDaysAgo: 45,
    dueDaysAgo: 15,
    status: "overdue",
    lineItems: [
      { label: "Treadmill desk marathon deliverables", amount: 1800 },
    ],
  },
  {
    id: "inv_004",
    number: "STR-00108",
    brandId: "br_luma",
    amount: 1500,
    issuedDaysAgo: 60,
    dueDaysAgo: -30,
    status: "paid",
    lineItems: [
      { label: "Niacinamide myth explainer — 1x 30s master + 2 cutdowns", amount: 1500 },
    ],
  },
  {
    id: "inv_005",
    number: "STR-00107",
    brandId: "br_hollow",
    amount: 900,
    issuedDaysAgo: 52,
    dueDaysAgo: -22,
    status: "paid",
    lineItems: [
      { label: "2700K lighting swap — 30s vertical + cutdown", amount: 900 },
    ],
  },
  {
    id: "inv_006",
    number: "STR-00106",
    brandId: "br_oak",
    amount: 1800,
    issuedDaysAgo: 80,
    dueDaysAgo: -50,
    status: "paid",
    lineItems: [
      { label: "Toddler meltdown script — 45s master + cutdowns", amount: 1800 },
    ],
  },
];
