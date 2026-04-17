import type { Brand, Gap } from "@/lib/fixtures/brands";
import { analyzeBrand } from "@/lib/fixtures/brands";
import type { Creator } from "@/lib/types";

export type Channel = "email" | "instagram" | "tiktok";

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
  const styleTag = creator.styleTags[0] ?? "voice";

  if (channel === "email") {
    return `Subject: A hook ${brand.name} hasn't tested — ${gap.title.toLowerCase()}

Hey ${brand.contacts[0].name.split(" ")[0] ?? "team"} —

I've been watching ${brand.name}'s creative for the last few months and ran the last ${pattern.avgDaysLive > 0 ? Math.max(4, Math.round(pattern.avgDaysLive / 10)) : 4} campaigns through my own ad audit. Three quick observations:

— Every one leans on a ${pattern.dominantHook.replace("-", " ")} hook
— The ${pattern.copyBlocksOveruse.join(" and ") || "same copy blocks"} repeat across all of them
— ${gap.why}

Here's what I'd pitch: ${gap.concept}

I shoot in ${styleTag} — ${creator.samples[0]?.title ? `"${creator.samples[0].title}"` : "you can see the last three on my grid"} is the closest reference for the format I'd deliver. Rate sits in the $${(creator.rateMin / 1000).toFixed(1)}–$${(creator.rateMax / 1000).toFixed(1)}K band for a 30s master plus two cutdowns.

If this is interesting, I'll send a full treatment. If it's not the direction, I'll stop here — no follow-ups on autopilot.

${first} — ${creator.handle}`;
  }

  if (channel === "instagram") {
    return `Hey — ${first} here. Watched ${brand.name}'s last few. Every one leads with a ${pattern.dominantHook.replace("-", " ")} hook which is smart but I've got a pitch you haven't tested:

${gap.title}. ${gap.concept}

Shoot in ${styleTag}. Would send a full treatment if interesting — say the word.`;
  }

  return `${first} here. I run ${creator.handle} (${creator.styleTags.slice(0, 2).join(" · ")}).

Quick pitch: I audited ${brand.name}'s last 4 ads. You've never tested ${gap.title.toLowerCase()}. I'd shoot it as ${gap.concept}

Full treatment if this lands. If not — nothing lost, no autoplay follow-ups.`;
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
