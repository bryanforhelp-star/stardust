import type { Brand } from "@/lib/fixtures/brands";
import { CONTRACT_TEMPLATES } from "@/lib/fixtures/deals";

const BOILERPLATE = [
  {
    label: "Term & termination",
    body: "Either party may terminate this agreement with seven (7) days’ written notice prior to Creator’s delivery. After delivery, compensation earned to date is non-refundable. Post-termination, all usage rights already granted remain in effect through the agreed usage window.",
  },
  {
    label: "Confidentiality",
    body: "Each party agrees to keep confidential any non-public materials, briefs, or commercial terms shared during this engagement and will not disclose them to third parties without written consent.",
  },
  {
    label: "Warranties",
    body: "Creator warrants that all deliverables are original work, do not infringe the rights of any third party, and comply with applicable FTC disclosure rules (#ad / paid partnership tagging where required by placement).",
  },
  {
    label: "Governing law",
    body: "This agreement is governed by the laws of the State of California. Any disputes shall first be resolved through good-faith negotiation; failing that, through binding arbitration in San Francisco, California.",
  },
  {
    label: "Entire agreement",
    body: "This document constitutes the entire agreement between Creator and Brand with respect to the deliverables described in Section 1, superseding any prior discussions, emails, or verbal understandings.",
  },
];

export type ContractSection = {
  heading: string;
  body?: string;
  list?: string[];
};

type DraftLike = {
  brandId: string;
  title: string;
  amount: number;
  usage: string;
  deliverables: string[];
  template?: string;
};

export function composeContract(
  draft: DraftLike,
  brand: Brand | undefined,
  creatorName = "Creator",
): ContractSection[] {
  const template = draft.template
    ? CONTRACT_TEMPLATES.find((t) => t.id === draft.template)
    : undefined;

  const brandName = brand?.name ?? "Brand";
  const deliverables = draft.deliverables.filter((d) => d.trim().length > 0);

  const paymentTerm = template?.baseTerms.find((t) => /payment|fee|%/i.test(t));
  const revisionTerm = template?.baseTerms.find((t) => /revision/i.test(t));
  const ownershipTerm = template?.baseTerms.find((t) =>
    /(ownership|retains|raw footage)/i.test(t),
  );
  const deliveryTerm = template?.baseTerms.find((t) =>
    /(deliver|turnaround|hour|day)/i.test(t),
  );
  const exclusivityTerm = template?.baseTerms.find((t) =>
    /(exclusiv|compet)/i.test(t),
  );
  const bonusTerm = template?.baseTerms.find((t) => /bonus|performance/i.test(t));
  const otherTerms = (template?.baseTerms ?? []).filter(
    (t) =>
      ![paymentTerm, revisionTerm, ownershipTerm, deliveryTerm, exclusivityTerm, bonusTerm].includes(
        t,
      ),
  );

  const sections: ContractSection[] = [];

  sections.push({
    heading: "Parties",
    body: `This Creator Content Agreement ("Agreement") is entered into between ${creatorName} ("Creator") and ${brandName} ("Brand"), effective as of the date of last signature below.`,
  });

  sections.push({
    heading: "Scope of work",
    body: `Creator agrees to produce and deliver the following, titled: "${draft.title || "Untitled deal"}".`,
    list: deliverables.length > 0 ? deliverables : ["(No deliverables specified.)"],
  });

  const paymentLines: string[] = [
    `Total fee: $${draft.amount.toLocaleString()} USD.`,
  ];
  if (paymentTerm) paymentLines.push(paymentTerm);
  else paymentLines.push("Payment schedule: 50% on brief approval, 50% on final delivery. Net 30.");
  if (bonusTerm) paymentLines.push(bonusTerm);
  sections.push({
    heading: "Compensation",
    list: paymentLines,
  });

  sections.push({
    heading: "Usage & license",
    body: `Brand receives the following usage rights, limited strictly to the scope below: ${draft.usage}. Any expansion (additional markets, longer duration, whitelisted paid media above agreed caps) requires a written addendum and separate compensation.`,
  });

  const ownershipList: string[] = [];
  if (ownershipTerm) ownershipList.push(ownershipTerm);
  else ownershipList.push("Creator retains ownership of all raw footage and outtakes.");
  ownershipList.push(
    "Creator grants Brand a non-exclusive license to the delivered assets for the usage window defined in Section 4.",
  );
  sections.push({ heading: "Ownership & IP", list: ownershipList });

  sections.push({
    heading: "Revisions",
    body: revisionTerm ??
      "Up to two (2) rounds of revisions are included. Additional rounds are billed at $350 per round.",
  });

  sections.push({
    heading: "Delivery & timing",
    body: deliveryTerm ??
      "Initial draft delivered within fourteen (14) calendar days of brief approval. Final delivery within seven (7) calendar days of Brand feedback on the draft.",
  });

  sections.push({
    heading: "Exclusivity",
    body: exclusivityTerm ??
      "None. Creator is free to work with any brand in any category during and after this engagement, subject to the confidentiality clause below.",
  });

  if (otherTerms.length > 0) {
    sections.push({
      heading: "Additional terms",
      list: otherTerms,
    });
  }

  for (const b of BOILERPLATE) {
    sections.push({ heading: b.label, body: b.body });
  }

  return sections;
}
