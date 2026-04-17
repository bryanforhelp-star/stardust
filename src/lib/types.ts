export type Niche =
  | "skincare"
  | "supplements"
  | "fitness"
  | "home"
  | "pet"
  | "finance"
  | "fashion"
  | "food"
  | "parenting"
  | "tech";

export type Platform = "meta" | "tiktok" | "youtube" | "snap";

export type HookType =
  | "information-gap"
  | "pattern-interrupt"
  | "relevance-trigger";

export type Format = "ugc" | "static" | "mixed" | "testimonial" | "founder";

export type Ad = {
  id: string;
  brand: string;
  brandLogo?: string;
  niche: Niche;
  platform: Platform;
  format: Format;
  hookType: HookType;
  hookCopy: string; // first 5-9 words, the scroll-stopper
  angle: string; // strategic angle in one line
  script: string; // short script / caption
  believability: number; // 1-10, target 6-8
  hookStrength: number; // 0-100
  impressionsRange: [number, number];
  spendRange: [number, number]; // usd per day
  daysLive: number;
  countries: string[];
  frames: string[]; // emoji-based mock storyboard
  copyBlocks: {
    pain?: string;
    promise?: string;
    curiosity?: string;
    proof?: string;
    constraints?: string;
  };
  aip: { attention: string; intensity: string; possibility: string };
  mechanism?: string; // tangible mechanism
  winningSignal: string; // why this is "winning" — e.g. "live 34 days, 2M+ imp"
  thumbTint: string; // css color for thumbnail gradient
  createdDaysAgo: number;
};

export type Creator = {
  id: string;
  handle: string;
  name: string;
  avatar: string; // initial-based avatar fallback
  avatarTint: string;
  niches: Niche[];
  platforms: Platform[];
  styleTags: string[]; // "kitchen-pov", "unboxing", "deadpan humor"
  location: string;
  language: string[];
  followers: number;
  avgViews: number;
  rateMin: number;
  rateMax: number;
  responseRate: number; // 0-100
  pastBrands: string[];
  samples: { title: string; format: Format; tint: string }[];
  bio: string;
  verified: boolean;
  lastActiveDays: number;
};

export type Campaign = {
  id: string;
  brief: string;
  creatorId: string;
  adRef: string; // ad id used as reference
  status:
    | "drafted"
    | "sent"
    | "accepted"
    | "production"
    | "submitted"
    | "approved"
    | "live";
  sentDaysAgo: number;
  budget: number;
};
