import { ADS } from "@/lib/fixtures/ads";
import type { Ad, HookType, Niche } from "@/lib/types";

export type BudgetTier = "scrappy" | "mid" | "enterprise";

export type Contact = {
  name: string;
  title: string;
  email: string;
  source: "linkedin" | "domain-pattern" | "press-kit" | "public";
  confidence: number; // 0-100
};

export type Brand = {
  id: string;
  name: string;
  niche: Niche;
  logoTint: string;
  initials: string;
  domain: string;
  budgetTier: BudgetTier;
  rateRangeMin: number;
  rateRangeMax: number;
  contacts: Contact[];
  // pitch-relevant context, authored
  voice: string; // "data-heavy, straight-faced" etc
  bought: string[]; // creator archetypes they've recently booked
};

export const BRANDS: Brand[] = [
  {
    id: "br_luma",
    name: "Luma Skin",
    niche: "skincare",
    logoTint: "linear-gradient(145deg,#ffb199,#ff5b1f)",
    initials: "LS",
    domain: "lumaskin.co",
    budgetTier: "mid",
    rateRangeMin: 1200,
    rateRangeMax: 3500,
    contacts: [
      {
        name: "Priya Chen",
        title: "Head of Creator Partnerships",
        email: "priya@lumaskin.co",
        source: "linkedin",
        confidence: 94,
      },
      {
        name: "Partnerships team",
        title: "General inbox",
        email: "partnerships@lumaskin.co",
        source: "domain-pattern",
        confidence: 72,
      },
    ],
    voice: "Authority-forward, medical-adjacent, derm-coded",
    bought: ["ex-PA derma creators", "40s skin journey", "before/after testimonial"],
  },
  {
    id: "br_kenji",
    name: "Kenji Coffee",
    niche: "food",
    logoTint: "linear-gradient(145deg,#2a1a0a,#8a4b20)",
    initials: "KC",
    domain: "kenjicoffee.com",
    budgetTier: "scrappy",
    rateRangeMin: 600,
    rateRangeMax: 2400,
    contacts: [
      {
        name: "Marco Yates",
        title: "Founder",
        email: "marco@kenjicoffee.com",
        source: "public",
        confidence: 88,
      },
    ],
    voice: "Connoisseur, specific, slightly contrarian",
    bought: ["coffee obsessives", "kitchen-pov slow cinema", "method explainers"],
  },
  {
    id: "br_wren",
    name: "Wren Supplements",
    niche: "supplements",
    logoTint: "linear-gradient(145deg,#f3e7c6,#d9a400)",
    initials: "WR",
    domain: "wren-co.com",
    budgetTier: "enterprise",
    rateRangeMin: 2000,
    rateRangeMax: 7500,
    contacts: [
      {
        name: "Jessica Park",
        title: "Director, Influencer Marketing",
        email: "jessica.park@wren-co.com",
        source: "linkedin",
        confidence: 91,
      },
      {
        name: "Creator desk",
        title: "General inbox",
        email: "creators@wren-co.com",
        source: "domain-pattern",
        confidence: 68,
      },
    ],
    voice: "Emotionally heavy testimonial, 40s women, ritual-coded",
    bought: ["30-day result creators", "testimonial voiceover", "mom influencers"],
  },
  {
    id: "br_hollow",
    name: "Hollow Home",
    niche: "home",
    logoTint: "linear-gradient(145deg,#d9bba0,#6b4a2f)",
    initials: "HH",
    domain: "hollow-home.com",
    budgetTier: "scrappy",
    rateRangeMin: 500,
    rateRangeMax: 2000,
    contacts: [
      {
        name: "Ari Nomura",
        title: "Growth lead",
        email: "ari@hollow-home.com",
        source: "linkedin",
        confidence: 86,
      },
    ],
    voice: "Design-literate, renter-friendly, understated",
    bought: ["apartment DIY", "voiceover rentals", "quiet luxury aesthetic"],
  },
  {
    id: "br_peach",
    name: "Peach Studio",
    niche: "fashion",
    logoTint: "linear-gradient(145deg,#ffd8c2,#ff5b1f)",
    initials: "PS",
    domain: "peachstudio.co",
    budgetTier: "mid",
    rateRangeMin: 1800,
    rateRangeMax: 5500,
    contacts: [
      {
        name: "Zoe Kim",
        title: "Creator Manager",
        email: "zoe@peachstudio.co",
        source: "linkedin",
        confidence: 89,
      },
    ],
    voice: "Try-on, drop culture, urgent scarcity",
    bought: ["haul creators", "linen aesthetic", "try-on POV"],
  },
  {
    id: "br_rover",
    name: "Rover Snack Co",
    niche: "pet",
    logoTint: "linear-gradient(145deg,#f3d5a7,#b98742)",
    initials: "RS",
    domain: "roversnack.co",
    budgetTier: "mid",
    rateRangeMin: 1500,
    rateRangeMax: 5000,
    contacts: [
      {
        name: "Daniel Ruiz",
        title: "VP Marketing",
        email: "daniel@roversnack.co",
        source: "linkedin",
        confidence: 93,
      },
    ],
    voice: "Playful but clinical, problem-solution",
    bought: ["pet-POV creators", "owner voiceover", "mealtime moments"],
  },
  {
    id: "br_ridge",
    name: "Ridge Fitness",
    niche: "fitness",
    logoTint: "linear-gradient(145deg,#1e2b3a,#4a6ea8)",
    initials: "RF",
    domain: "ridgefit.com",
    budgetTier: "mid",
    rateRangeMin: 1600,
    rateRangeMax: 4800,
    contacts: [
      {
        name: "Henry Wade",
        title: "Founder, CMO",
        email: "henry@ridgefit.com",
        source: "press-kit",
        confidence: 90,
      },
    ],
    voice: "Founder-led, experiment-forward, nerdy",
    bought: ["long-form experiment creators", "founder Q&A", "benchmarks content"],
  },
  {
    id: "br_folio",
    name: "Folio Finance",
    niche: "finance",
    logoTint: "linear-gradient(145deg,#0e1a0e,#2f5a2f)",
    initials: "FF",
    domain: "tryfolio.com",
    budgetTier: "enterprise",
    rateRangeMin: 2500,
    rateRangeMax: 9000,
    contacts: [
      {
        name: "Alejandra Gomez",
        title: "Sr. Growth Marketing Lead",
        email: "alejandra@tryfolio.com",
        source: "linkedin",
        confidence: 95,
      },
    ],
    voice: "Clinical, explainer-coded, demographic-targeted",
    bought: ["CPA creators", "whiteboard explainer", "data-overlay"],
  },
  {
    id: "br_oak",
    name: "Little Oak",
    niche: "parenting",
    logoTint: "linear-gradient(145deg,#d8c8f0,#6a47a8)",
    initials: "LO",
    domain: "littleoak.baby",
    budgetTier: "mid",
    rateRangeMin: 1200,
    rateRangeMax: 3800,
    contacts: [
      {
        name: "Sam Weiss",
        title: "Brand Partnerships",
        email: "sam@littleoak.baby",
        source: "linkedin",
        confidence: 87,
      },
    ],
    voice: "Warm, script-forward, evidence-based parenting",
    bought: ["parent coaches", "toddler-POV voiceover", "script-reveal format"],
  },
  {
    id: "br_node",
    name: "Node Tech",
    niche: "tech",
    logoTint: "linear-gradient(145deg,#0a0a0a,#ff5b1f)",
    initials: "NT",
    domain: "node.sh",
    budgetTier: "mid",
    rateRangeMin: 2200,
    rateRangeMax: 6800,
    contacts: [
      {
        name: "Riley Hsu",
        title: "Head of DevRel",
        email: "riley@node.sh",
        source: "public",
        confidence: 92,
      },
    ],
    voice: "Engineer-to-engineer, benchmarks over marketing",
    bought: ["ex-Apple creators", "benchmark videos", "terminal-coded aesthetic"],
  },
  {
    id: "br_glow",
    name: "Glow Atlas",
    niche: "skincare",
    logoTint: "linear-gradient(145deg,#ffe6b8,#ff9340)",
    initials: "GA",
    domain: "glowatlas.co",
    budgetTier: "mid",
    rateRangeMin: 1400,
    rateRangeMax: 4200,
    contacts: [
      {
        name: "Iris Mahmoud",
        title: "Creator Lead",
        email: "iris@glowatlas.co",
        source: "linkedin",
        confidence: 88,
      },
    ],
    voice: "Category-takedown, contrarian, science-lite",
    bought: ["chemistry-explainer creators", "product-teardown format"],
  },
  {
    id: "br_otter",
    name: "Otter Home",
    niche: "home",
    logoTint: "linear-gradient(145deg,#e8d7b0,#8a6a3d)",
    initials: "OH",
    domain: "otterhome.co",
    budgetTier: "scrappy",
    rateRangeMin: 600,
    rateRangeMax: 2200,
    contacts: [
      {
        name: "Creative partnerships",
        title: "General inbox",
        email: "partners@otterhome.co",
        source: "domain-pattern",
        confidence: 64,
      },
    ],
    voice: "Renter-hack, insider-tip",
    bought: ["DIY rental creators", "voiceover tutorials"],
  },
];

export function brandById(id: string) {
  return BRANDS.find((b) => b.id === id);
}

export function adsForBrand(brand: Brand): Ad[] {
  return ADS.filter((a) => a.brand === brand.name);
}

// --- pattern analysis (the wedge) ---

export type BrandPattern = {
  dominantHook: HookType;
  hookCounts: Record<HookType, number>;
  repeatedAngles: string[];
  untestedHooks: HookType[]; // the gap
  copyBlocksOveruse: string[]; // blocks used in every ad
  copyBlocksAbsent: string[]; // blocks used in none
  medianBelievability: number;
  avgDaysLive: number;
};

const ALL_HOOKS: HookType[] = [
  "information-gap",
  "pattern-interrupt",
  "relevance-trigger",
];

const ALL_BLOCKS = [
  "pain",
  "promise",
  "curiosity",
  "proof",
  "constraints",
] as const;

export function analyzeBrand(brand: Brand): BrandPattern {
  const ads = adsForBrand(brand);

  const hookCounts = ALL_HOOKS.reduce(
    (acc, h) => ({ ...acc, [h]: ads.filter((a) => a.hookType === h).length }),
    {} as Record<HookType, number>,
  );

  const dominantHook = (Object.entries(hookCounts) as [HookType, number][]).sort(
    (a, b) => b[1] - a[1],
  )[0][0];

  const untestedHooks = ALL_HOOKS.filter((h) => hookCounts[h] === 0);

  const repeatedAngles = ads
    .map((a) => a.angle.split(".")[0])
    .filter((a, i, arr) => arr.indexOf(a) !== i);

  const blockUsage = ALL_BLOCKS.map((b) => ({
    key: b,
    used: ads.filter((a) => a.copyBlocks[b]).length,
  }));
  const copyBlocksOveruse = blockUsage
    .filter((b) => b.used === ads.length && ads.length > 1)
    .map((b) => b.key);
  const copyBlocksAbsent = blockUsage
    .filter((b) => b.used === 0)
    .map((b) => b.key);

  const medianBelievability =
    ads.length > 0
      ? Math.round(
          [...ads.map((a) => a.believability)].sort((a, b) => a - b)[
            Math.floor(ads.length / 2)
          ],
        )
      : 0;
  const avgDaysLive =
    ads.length > 0
      ? Math.round(ads.reduce((a, b) => a + b.daysLive, 0) / ads.length)
      : 0;

  return {
    dominantHook,
    hookCounts,
    repeatedAngles,
    untestedHooks,
    copyBlocksOveruse,
    copyBlocksAbsent,
    medianBelievability,
    avgDaysLive,
  };
}

export type Gap = {
  title: string;
  why: string;
  concept: string;
};

// Gap angles that creators can pitch — derived from missing hooks + absent blocks
export function gapsForBrand(brand: Brand): Gap[] {
  const pattern = analyzeBrand(brand);
  const gaps: Gap[] = [];

  const HOOK_CONCEPTS: Record<HookType, Gap> = {
    "information-gap": {
      title: "A forbidden-knowledge hook",
      why: "They've never used an insider-reveal angle — every ad leads with pain or persona.",
      concept: `"${whatDermistSays(brand)}" — shot in POV, held on the reveal for 3 full beats.`,
    },
    "pattern-interrupt": {
      title: "A pattern-interrupt destruction open",
      why: "Their creative is calm, consistent, and plays it safe. A loud open would stand out in their own feed.",
      concept: `"Throw your ${brand.niche === "skincare" ? "retinol" : "subscription"} in the trash" — deadpan, then pivot into the actual method.`,
    },
    "relevance-trigger": {
      title: "A narrow-cast demo callout",
      why: `They've never tested a "if you are [X], this is for you" open — their existing ads talk to everyone.`,
      concept: `A specific age/stage/context callout that makes the viewer feel the ad was built for them alone.`,
    },
  };

  pattern.untestedHooks.forEach((h) => gaps.push(HOOK_CONCEPTS[h]));

  if (pattern.copyBlocksAbsent.includes("proof")) {
    gaps.push({
      title: "A proof-led testimonial angle",
      why: "Zero of their ads carry a concrete proof moment. Yours would.",
      concept: `Specific, time-stamped proof: "Day 1 vs Day 28, no filter, no edits."`,
    });
  }
  if (pattern.copyBlocksAbsent.includes("constraints")) {
    gaps.push({
      title: "A scarcity / constraint close",
      why: "None of their ads close with urgency. A time-boxed drop-style ending would lift CTR.",
      concept: `"Restock drops Thursday 9am" or "only 400 made this month" energy.`,
    });
  }

  // Always add an archetype mismatch angle
  if (!brand.bought.some((b) => b.includes("experiment"))) {
    gaps.push({
      title: "A founder-style experiment",
      why: `You haven't booked an experiment creator — the format prints in ${brand.niche}.`,
      concept: `"I used ${brand.name} for 30 days — here's what I actually measured."`,
    });
  }

  return gaps.slice(0, 4);
}

function whatDermistSays(brand: Brand) {
  if (brand.niche === "skincare")
    return "my dermatologist won't say this out loud";
  if (brand.niche === "supplements")
    return "your doctor won't mention this — here's why";
  if (brand.niche === "finance") return "your CPA isn't allowed to tell you this";
  return "the thing the industry doesn't want you to know";
}

// --- Amplifiers — double down on what IS working ---

export type Amplifier = {
  title: string;
  why: string;
  concept: string;
};

export function amplifiersForBrand(brand: Brand): Amplifier[] {
  const pattern = analyzeBrand(brand);
  const ads = adsForBrand(brand);
  const amps: Amplifier[] = [];

  // Amplify the dominant hook with a creator spin
  const dominant = pattern.dominantHook;
  if (pattern.hookCounts[dominant] > 0) {
    const bestAd = [...ads]
      .filter((a) => a.hookType === dominant)
      .sort((a, b) => b.hookStrength - a.hookStrength)[0];
    amps.push({
      title: `Double down on ${dominant.replace("-", " ")} — your spin`,
      why: `Their ${dominant.replace("-", " ")} hooks are their top performers (longest days live). You can execute the same pattern in a new voice and land in their working lane.`,
      concept: bestAd
        ? `Same ${dominant.replace("-", " ")} structure as "${bestAd.hookCopy}" — but delivered in your style with a fresh mechanism.`
        : `A ${dominant.replace("-", " ")} hook delivered in your voice, matching the format they already trust.`,
    });
  }

  // Amplify an overused block — show you "get" their lever
  if (pattern.copyBlocksOveruse.length > 0) {
    const block = pattern.copyBlocksOveruse[0];
    amps.push({
      title: `Lean into their ${block} lever`,
      why: `Every ad they've shipped uses a strong ${block} beat — it's their muscle. A pitch that executes ${block} sharper than their last one is an easy yes.`,
      concept: `Pitch a concept that delivers a more ${block === "proof" ? "specific, time-stamped" : "vivid, visual"} ${block} moment than their most-recent ad.`,
    });
  }

  // Amplify against an archetype they've booked
  if (brand.bought.length > 0) {
    amps.push({
      title: `Match an archetype they've already paid for`,
      why: `They've booked ${brand.bought.slice(0, 2).join(" and ")}. You fit that lane naturally — it's a short leap from "we loved X" to "let's try you."`,
      concept: `Reference a specific past creator archetype and propose a fresh variation — same lane, your craft.`,
    });
  }

  return amps.slice(0, 3);
}

// Unified pitch angles = gaps + amplifiers (labeled by kind)
export type PitchAngle =
  | (Gap & { kind: "gap" })
  | (Amplifier & { kind: "amplifier" });

// deterministic hash so each brand rotates to a different first-shown angle
function brandSeed(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h << 5) - h + id.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function anglesForBrand(brand: Brand): PitchAngle[] {
  const gaps = gapsForBrand(brand).map((g) => ({ ...g, kind: "gap" as const }));
  const amps = amplifiersForBrand(brand).map((a) => ({
    ...a,
    kind: "amplifier" as const,
  }));
  // interleave so creators see both kinds
  const interleaved: PitchAngle[] = [];
  const max = Math.max(gaps.length, amps.length);
  for (let i = 0; i < max; i++) {
    if (gaps[i]) interleaved.push(gaps[i]);
    if (amps[i]) interleaved.push(amps[i]);
  }
  // rotate deterministically per brand so the top-shown idea varies across
  // the list — no two adjacent brands share the same first angle
  if (interleaved.length === 0) return interleaved;
  const offset = brandSeed(brand.id) % interleaved.length;
  return [...interleaved.slice(offset), ...interleaved.slice(0, offset)];
}
