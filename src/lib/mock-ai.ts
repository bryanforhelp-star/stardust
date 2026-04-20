import type { Brand, Gap } from "@/lib/fixtures/brands";
import { analyzeBrand } from "@/lib/fixtures/brands";
import type { Creator } from "@/lib/types";

export type Channel = "email" | "instagram" | "tiktok";

// Translate framework terminology into plain-creator phrasing.
function plainHook(h: string): string {
  if (h.includes("information-gap")) return "insider-reveal";
  if (h.includes("pattern-interrupt")) return "big shock open";
  if (h.includes("relevance-trigger")) return "demo callout (like 'women over 35')";
  return h.replace("-", " ");
}

function plainBlock(b: string): string {
  const map: Record<string, string> = {
    pain: "pain point",
    promise: "big promise",
    curiosity: "curiosity tease",
    proof: "proof moment",
    constraints: "scarcity / urgency close",
  };
  return map[b] ?? b;
}

export function mockPitch({
  brand,
  gap,
  creator,
  channel,
}: {
  brand: Brand;
  gap: Gap;
  creator: Creator;
  channel: Channel;
}): string {
  const pattern = analyzeBrand(brand);
  const first = creator.name.split(" ")[0];
  const styleTag = creator.styleTags[0] ?? "my usual style";
  const contactFirst = brand.contacts[0].name.split(" ")[0] ?? "team";
  const lastAd = Math.max(4, Math.min(6, brand.bought.length + 3));

  if (channel === "email") {
    return `Subject: Idea for ${brand.name} — one angle you haven't tried

Hey ${contactFirst},

I've been watching ${brand.name}'s last ${lastAd} ads closely. Two things jumped out:

— They all open the same way (${plainHook(pattern.dominantHook)}).
— ${pattern.copyBlocksOveruse.length ? `Every one leans on a strong ${plainBlock(pattern.copyBlocksOveruse[0])} beat.` : "They're all playing in the same lane."}

Here's what I haven't seen you try: ${gap.title.toLowerCase()}. ${gap.concept}

I shoot in ${styleTag}. My ${creator.samples[0]?.title ? `"${creator.samples[0].title}"` : "latest video"} is the closest reference for the feel.

Rate: $${(creator.rateMin / 1000).toFixed(1)}–$${(creator.rateMax / 1000).toFixed(1)}K for a 30s master + 2 cutdowns + raw footage. Happy to send a full treatment if the idea lands.

If it's not the direction — no worries, no auto follow-ups.

${first}
${creator.handle}`;
  }

  if (channel === "instagram") {
    return `hey ${contactFirst.toLowerCase()} — ${first} here.

watched ${brand.name}'s last few. every one opens the same way (${plainHook(pattern.dominantHook)}), which works, but here's one i haven't seen you try:

${gap.title.toLowerCase()}. ${gap.concept}

i shoot ${styleTag}. would send a full treatment if interesting. no pressure.`;
  }

  return `${first} here — ${creator.handle}. ${creator.styleTags.slice(0, 2).join(", ")}.

quick pitch for ${brand.name}: i went through your last ${lastAd} ads. you've never tried ${gap.title.toLowerCase()}. i'd shoot it as ${gap.concept}

treatment ready if you want it. if not, all good.`;
}

export type PitchFit = {
  score: number; // 0-100
  reasons: { label: string; delta: number; good: boolean }[];
  verdict: "blocked" | "warning" | "green";
};

export function scorePitchFit({
  pitch,
  brand,
  gap,
  creator,
}: {
  pitch: string;
  brand: Brand;
  gap: Gap;
  creator: Creator;
}): PitchFit {
  let score = 50;
  const reasons: PitchFit["reasons"] = [];

  // cites specific gap
  if (pitch.toLowerCase().includes(gap.title.toLowerCase().slice(0, 16))) {
    score += 12;
    reasons.push({ label: "Cites the specific gap", delta: 12, good: true });
  } else {
    reasons.push({ label: "Missing the gap reference", delta: -8, good: false });
    score -= 8;
  }

  // mentions brand name
  if (pitch.includes(brand.name)) {
    score += 6;
    reasons.push({ label: `Uses ${brand.name} by name`, delta: 6, good: true });
  }

  // references creator style
  if (creator.styleTags.some((t) => pitch.toLowerCase().includes(t.toLowerCase()))) {
    score += 10;
    reasons.push({ label: "References your actual style", delta: 10, good: true });
  } else {
    reasons.push({ label: "No craft reference", delta: -6, good: false });
    score -= 6;
  }

  // not too generic
  const genericMarkers = ["love your brand", "hoping to collaborate", "huge fan"];
  if (genericMarkers.some((g) => pitch.toLowerCase().includes(g))) {
    score -= 20;
    reasons.push({
      label: "Contains a generic fan phrase",
      delta: -20,
      good: false,
    });
  }

  // has rate
  if (/\$[\d,.]+k/i.test(pitch) || /rate/i.test(pitch)) {
    score += 6;
    reasons.push({ label: "Rate anchored", delta: 6, good: true });
  }

  // shows homework — mentions hooks/creative/ads
  if (/hook|creative|ads?|last \d|campaign|audit/i.test(pitch)) {
    score += 10;
    reasons.push({ label: "Shows you watched the work", delta: 10, good: true });
  }

  // length sanity
  if (pitch.length < 140) {
    score -= 10;
    reasons.push({ label: "Too short to carry signal", delta: -10, good: false });
  }
  if (pitch.length > 1400) {
    score -= 8;
    reasons.push({ label: "Too long, bury the ask", delta: -8, good: false });
  }

  score = Math.max(0, Math.min(100, score));
  const verdict =
    score < 50 ? "blocked" : score < 72 ? "warning" : "green";
  return { score, reasons, verdict };
}
