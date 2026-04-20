import type { Channel } from "@/lib/mock-ai";

export type ReplyIntent =
  | "interested"
  | "rate-curious"
  | "wrong-fit"
  | "needs-followup"
  | "pending";

export type Message = {
  id: string;
  from: "me" | "them";
  body: string;
  sentHoursAgo: number;
  channel: Channel;
};

export type Thread = {
  id: string;
  brandId: string;
  contactName: string;
  contactTitle: string;
  subject: string;
  gap: string;
  channel: Channel;
  intent: ReplyIntent;
  unread: boolean;
  lastActivityHours: number;
  cadenceDay: number; // 0 = today, 4 = day 4 follow up, etc
  nextAction?: {
    in: number; // hours until queued send
    kind: "value-add" | "soft-close" | "reschedule";
    preview: string;
  };
  messages: Message[];
};

export const THREADS: Thread[] = [
  {
    id: "th_001",
    brandId: "br_luma",
    contactName: "Priya Chen",
    contactTitle: "Head of Creator Partnerships",
    subject: "A hook Luma hasn't tested — forbidden-knowledge angle",
    gap: "Forbidden-knowledge hook",
    channel: "email",
    intent: "interested",
    unread: true,
    lastActivityHours: 2,
    cadenceDay: 3,
    messages: [
      {
        id: "m_001_1",
        from: "me",
        channel: "email",
        sentHoursAgo: 72,
        body: `Hi Priya — watched Luma's last 4 ads. Every one uses a relevance-trigger hook ("women over 35"). Never a forbidden-knowledge angle. I'd pitch: "My dermatologist won't say this out loud" — shot in my ex-PA derma POV. Rate $1.8–3K for 30s master + cutdowns.`,
      },
      {
        id: "m_001_2",
        from: "them",
        channel: "email",
        sentHoursAgo: 2,
        body: `Hi — really like the gap read. Can you share a treatment and your turnaround? Also curious if you'd license for paid usage beyond 90 days.`,
      },
    ],
  },
  {
    id: "th_002",
    brandId: "br_kenji",
    contactName: "Marco Yates",
    contactTitle: "Founder",
    subject: "Pattern-interrupt you haven't tested",
    gap: "Pattern-interrupt destruction open",
    channel: "instagram",
    intent: "rate-curious",
    unread: false,
    lastActivityHours: 18,
    cadenceDay: 2,
    messages: [
      {
        id: "m_002_1",
        from: "me",
        channel: "instagram",
        sentHoursAgo: 44,
        body: `Marco — Kenji creative is all slow cinematic method-reveal, which works. But your feed has no destruction-open pattern-interrupt. I'd shoot "throw your grinder in the trash" in deadpan then pivot to cold-drip. Thoughts?`,
      },
      {
        id: "m_002_2",
        from: "them",
        channel: "instagram",
        sentHoursAgo: 18,
        body: `this is actually really good. what's your rate, and can we see one of your past brand clips?`,
      },
    ],
    nextAction: {
      in: 24,
      kind: "soft-close",
      preview: `Sending rate card + linking to the grinder-teardown clip that's closest to this format. Auto-queued.`,
    },
  },
  {
    id: "th_003",
    brandId: "br_wren",
    contactName: "Jessica Park",
    contactTitle: "Director, Influencer Marketing",
    subject: "Proof-led angle for Wren — untested in 12 months",
    gap: "Proof-led testimonial angle",
    channel: "email",
    intent: "needs-followup",
    unread: false,
    lastActivityHours: 96,
    cadenceDay: 4,
    messages: [
      {
        id: "m_003_1",
        from: "me",
        channel: "email",
        sentHoursAgo: 96,
        body: `Hi Jessica — Wren's 5 most recent ads are all testimonial-voiceover but none carry a dated proof moment ("Day 1 vs Day 28"). I'd pitch exactly that, shot over 30 days with measurable anchor points. Rate $2.4–4.8K for 30s + 2 cutdowns + raw B-roll.`,
      },
    ],
    nextAction: {
      in: 6,
      kind: "value-add",
      preview: `Saw your new landing page copy shift toward dated testimonials — sending a one-line reaction plus the treatment preview. Auto-queued.`,
    },
  },
  {
    id: "th_004",
    brandId: "br_peach",
    contactName: "Zoe Kim",
    contactTitle: "Creator Manager",
    subject: "A linen drop angle",
    gap: "A founder-style experiment",
    channel: "tiktok",
    intent: "wrong-fit",
    unread: false,
    lastActivityHours: 120,
    cadenceDay: 5,
    messages: [
      {
        id: "m_004_1",
        from: "me",
        channel: "tiktok",
        sentHoursAgo: 168,
        body: `Zoe — Peach has only run try-on and haul creators. Never a 30-day-wear experiment. I'd pitch a "worn every day for 30 days, here's how the linen actually ages" angle.`,
      },
      {
        id: "m_004_2",
        from: "them",
        channel: "tiktok",
        sentHoursAgo: 120,
        body: `love the energy but we're not greenlighting experimental formats this quarter. try us again in Q3.`,
      },
    ],
  },
  {
    id: "th_005",
    brandId: "br_folio",
    contactName: "Alejandra Gomez",
    contactTitle: "Sr. Growth Marketing Lead",
    subject: "Whiteboard gap angle",
    gap: "Pattern-interrupt destruction open",
    channel: "email",
    intent: "pending",
    unread: false,
    lastActivityHours: 4,
    cadenceDay: 0,
    messages: [
      {
        id: "m_005_1",
        from: "me",
        channel: "email",
        sentHoursAgo: 4,
        body: `Hi Alejandra — ran Folio's last 6 through an audit. All demographic-callout hooks. Never a pattern-interrupt open. I'd pitch "stop funding your CPA" destruction-open, shot whiteboard. Rate $2.5–4.5K for 45s + 2 cutdowns.`,
      },
    ],
    nextAction: {
      in: 90,
      kind: "value-add",
      preview: `Day-4 follow-up queued: sharing one observation about their new landing page test.`,
    },
  },
  {
    id: "th_006",
    brandId: "br_ridge",
    contactName: "Henry Wade",
    contactTitle: "Founder, CMO",
    subject: "Founder-experiment collab for Ridge",
    gap: "Founder-style experiment",
    channel: "email",
    intent: "interested",
    unread: true,
    lastActivityHours: 8,
    cadenceDay: 1,
    messages: [
      {
        id: "m_006_1",
        from: "me",
        channel: "email",
        sentHoursAgo: 30,
        body: `Hi Henry — big fan of the treadmill desk marathon content. I'd pitch a parallel experiment: 30 consecutive days of 5am walk-meetings on the treadmill desk, with measurable posture + HRV data. Rate $2.4–4.8K.`,
      },
      {
        id: "m_006_2",
        from: "them",
        channel: "email",
        sentHoursAgo: 8,
        body: `Loved the marathon one ourselves. 30-day HRV angle is tempting — what hardware would you want us to spec you?`,
      },
    ],
  },
  // Multi-channel demo: Luma also reached on IG after initial email
  {
    id: "th_007",
    brandId: "br_luma",
    contactName: "Priya Chen",
    contactTitle: "Head of Creator Partnerships",
    subject: "Follow-up DM — same derma gap",
    gap: "Forbidden-knowledge hook",
    channel: "instagram",
    intent: "rate-curious",
    unread: false,
    lastActivityHours: 28,
    cadenceDay: 4,
    messages: [
      {
        id: "m_007_1",
        from: "me",
        channel: "instagram",
        sentHoursAgo: 52,
        body: `Hey Priya — DMing as a gentle ping on the email thread from earlier this week. Wanted to note: saw Luma's latest post today and the "derm-on-set" comment under it is exactly the frame I'd lean into for this pitch.`,
      },
      {
        id: "m_007_2",
        from: "them",
        channel: "instagram",
        sentHoursAgo: 28,
        body: `thanks for the nudge — answering on email in a bit. what's your rate ceiling btw?`,
      },
    ],
  },
  // Multi-channel demo: Kenji formal email follow-up to IG conversation
  {
    id: "th_008",
    brandId: "br_kenji",
    contactName: "Marco Yates",
    contactTitle: "Founder",
    subject: "Formal pitch — trash-the-grinder concept",
    gap: "Pattern-interrupt destruction open",
    channel: "email",
    intent: "pending",
    unread: false,
    lastActivityHours: 12,
    cadenceDay: 1,
    messages: [
      {
        id: "m_008_1",
        from: "me",
        channel: "email",
        sentHoursAgo: 12,
        body: `Hi Marco — as discussed on IG, here's a proper pitch with rate, treatment, and three hook variations. Attached my grinder-teardown clip for reference on the tone. Rate $900–1.8K for 30s + 2 cutdowns + raw B-roll.`,
      },
    ],
  },
];

export const INTENT_META: Record<
  ReplyIntent,
  { label: string; dot: string; tone: string }
> = {
  interested: {
    label: "Interested",
    dot: "bg-good",
    tone: "bg-good/10 border-good/40 text-good",
  },
  "rate-curious": {
    label: "Rate-curious",
    dot: "bg-accent",
    tone: "bg-accent-soft border-accent/40 text-accent",
  },
  "needs-followup": {
    label: "Needs follow-up",
    dot: "bg-warn",
    tone: "bg-warn/10 border-warn/40 text-warn",
  },
  "wrong-fit": {
    label: "Wrong fit",
    dot: "bg-hot",
    tone: "bg-hot/10 border-hot/40 text-hot",
  },
  pending: {
    label: "Awaiting reply",
    dot: "bg-smoke",
    tone: "bg-bone border-line-strong text-smoke",
  },
};
