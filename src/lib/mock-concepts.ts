import type { Brand } from "@/lib/fixtures/brands";
import type { Ad, Creator } from "@/lib/types";

export type Concept = {
  kind: "gap" | "amplifier";
  title: string;
  hook: string;
  hookAlts: string[];
  mechanism: string;
  shotList: { n: number; shot: string }[];
  scriptSnippet: string; // summarized beats
  fullScript: { timecode: string; line: string; direction?: string }[];
  why: string;
  fit: {
    brandVoice: number;
    brief: number;
    creatorStyle: number;
  };
};

export type BriefQuality = "full" | "partial" | "vague" | "open-ended";

export function classifyBrief(brief: string): BriefQuality {
  const text = brief.toLowerCase().trim();
  if (text.length < 40) return "vague";
  if (/give us (your |some )?(ideas|concepts|thoughts)|open to (ideas|anything)|surprise us|whatever you think/i.test(text))
    return "open-ended";
  const hasDeliverable = /\b(30s|15s|60s|cutdown|master|static|ugc|vertical|9:16|16:9)\b/i.test(text);
  const hasTimeline = /\b(days?|week|turnaround|delivery|deadline)\b/i.test(text);
  const hasUsage = /\b(usage|organic|paid|placement|market|days? paid)\b/i.test(text);
  const score = [hasDeliverable, hasTimeline, hasUsage].filter(Boolean).length;
  if (score >= 2) return "full";
  return "partial";
}

const rand = (seed: string, max: number) => {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h) % max;
};

export function conceptsFromBrief({
  brand,
  brief,
  creator,
  brandAds,
  nicheWinners,
}: {
  brand: Brand;
  brief: string;
  creator: Creator;
  brandAds: Ad[];
  nicheWinners: Ad[];
}): Concept[] {
  const topBrandAd = [...brandAds].sort(
    (a, b) => b.hookStrength - a.hookStrength,
  )[0];
  const topNicheAd = [...nicheWinners].sort(
    (a, b) => b.hookStrength - a.hookStrength,
  )[0];
  const style = creator.styleTags[0] ?? "your style";

  const briefSeed = brief.slice(0, 80);

  const amplifierConcept: Concept = {
    kind: "amplifier",
    title: "Their working angle, your spin",
    hook: topBrandAd
      ? `"${topBrandAd.hookCopy}"`
      : `"The thing everyone in ${brand.niche} is doing wrong."`,
    hookAlts: [
      `"I tried ${brand.name} and here's what actually changed" — same beat, your voice`,
      `Open with the exact phrase from their top ad, then immediately flip it`,
    ],
    mechanism:
      topBrandAd?.mechanism ?? `The ${brand.name} routine, documented honestly`,
    shotList: [
      {
        n: 1,
        shot: `Direct-to-camera hook in ${style}. Hold eye contact — no cut for 3 seconds.`,
      },
      { n: 2, shot: "Cut to product in-hand. Close crop. One short line of voiceover." },
      { n: 3, shot: "Demo the mechanism (hold for 3 beats). This is the money shot." },
      { n: 4, shot: "Comparison or proof beat — before/after, on-screen numbers, or visible result." },
      {
        n: 5,
        shot: `Close on camera. Light CTA — "link in bio" or "I left a code below," nothing pushy.`,
      },
    ],
    scriptSnippet: `Hook: the same opener they're already winning with, in your voice.\nSetup: name the problem exactly how their audience thinks about it.\nMechanism reveal: this is where your style makes it yours.\nProof beat.\nLight CTA.`,
    fullScript: [
      {
        timecode: "0:00–0:03",
        line: topBrandAd
          ? topBrandAd.hookCopy
          : `I've been using ${brand.name} for 30 days. One thing changed that I didn't expect.`,
        direction: `Hook. Direct-to-camera, ${style}. No cut.`,
      },
      {
        timecode: "0:03–0:09",
        line: `For the last two years I thought ${brand.niche === "skincare" ? "my skin was just... what it was" : "this was just how it worked"}. I tried three other things before this.`,
        direction: "Setup, slightly faster pace. Build the tension.",
      },
      {
        timecode: "0:09–0:17",
        line: `Here's the part nobody told me: ${topBrandAd?.mechanism ?? "the method that actually moved the needle"}. I filmed it happening.`,
        direction: "Cut to product. Demo the mechanism. Hold for 3 beats on the reveal.",
      },
      {
        timecode: "0:17–0:24",
        line: "Day 1 vs. day 28. Same lighting, same camera, no filter.",
        direction: "Side-by-side proof cut. Let it breathe.",
      },
      {
        timecode: "0:24–0:30",
        line: `Not a miracle. Just the first thing that worked.${topBrandAd?.copyBlocks.constraints ? " Code in bio before it sells out." : " Link in bio."}`,
        direction: "Back to camera. Eye contact. Soft close.",
      },
    ],
    why: `${brand.name} has already proven this kind of hook converts for their audience (their top ad has been live ${Math.max(10, topBrandAd?.daysLive ?? 14)} days). Your version stays in the lane they trust but swaps in your voice and craft — low risk for them, high differentiation for you.`,
    fit: {
      brandVoice: 92 - rand(briefSeed, 8),
      brief: 84 + rand(briefSeed, 10),
      creatorStyle: 88 + rand(`${briefSeed}+style`, 10),
    },
  };

  const gapConcept: Concept = {
    kind: "gap",
    title: "The angle they've never tested",
    hook: `"${whatTheyveNeverSaid(brand)}"`,
    hookAlts: [
      `Narrow-cast demo callout they haven't run`,
      `${brand.niche === "skincare" ? "Proof-led" : "Founder-style"} cold open they haven't tried`,
    ],
    mechanism: "The contrarian frame — specific, believable, unique to you",
    shotList: [
      { n: 1, shot: `Cold open with the contrarian line. Hold.` },
      { n: 2, shot: "Reframe the problem — why everyone else is looking at it wrong." },
      { n: 3, shot: "Specific evidence for your claim. One number, one detail." },
      { n: 4, shot: "Counter-example or moment of tension — don't skip this." },
      { n: 5, shot: "Soft invitation to try it. No pressure language." },
    ],
    scriptSnippet:
      `Hook: contrarian claim.\nReframe: why the usual story is wrong.\nEvidence: one specific detail that lands.\nCounter or tension.\nSoft close.`,
    fullScript: [
      {
        timecode: "0:00–0:03",
        line: whatTheyveNeverSaid(brand),
        direction: "Deadpan delivery. The contrarian energy only works if you don't oversell it.",
      },
      {
        timecode: "0:03–0:10",
        line: `Everyone keeps telling you it's about ${genericReason(brand)}. It's not. Here's what it's actually about.`,
        direction: "Cut to a cleaner frame. The reframe needs visual space.",
      },
      {
        timecode: "0:10–0:18",
        line: `I tried ${brand.name} for the same reason everyone does. What I didn't expect is ${gapDetail(brand)}.`,
        direction: "Close on product or context shot. Keep the voiceover conversational.",
      },
      {
        timecode: "0:18–0:25",
        line: "Here's the before. Here's four weeks later. No filter.",
        direction: "Visual proof cut. Numbers on screen help.",
      },
      {
        timecode: "0:25–0:30",
        line: "Not for everyone. If this sounds like you — I'll link below.",
        direction: "Back to camera. Calm close. No hype.",
      },
    ],
    why: `None of ${brand.name}'s last ${brandAds.length || "few"} ads use this frame. The closest winner in the niche is "${topNicheAd?.hookCopy ?? "a high-performing variant"}" — this concept adapts that pattern but makes it unambiguously ${brand.name}.`,
    fit: {
      brandVoice: 76 + rand(briefSeed, 10),
      brief: 78 + rand(`${briefSeed}+gap`, 12),
      creatorStyle: 90 + rand(`${briefSeed}+craft`, 8),
    },
  };

  const proofConcept: Concept = {
    kind: "amplifier",
    title: "Their archetype, sharper proof",
    hook: `"I used ${brand.name} for 30 days — and filmed it every day."`,
    hookAlts: [
      `Time-stamped proof open with specific numbers`,
      `A ${style} take on the testimonial format they already buy`,
    ],
    mechanism: `A 30-day documented experiment — the proof version of their current testimonials`,
    shotList: [
      { n: 1, shot: "Day-1 baseline shot. Honest lighting, date stamp on screen." },
      { n: 2, shot: "Day-7, day-14, day-30 checkpoint cuts. Same framing each time." },
      { n: 3, shot: "Measurement moment — scale / mirror / camera / diagnostic." },
      { n: 4, shot: "Voiceover reflection over footage. No hype language." },
      { n: 5, shot: "Honest verdict. Soft CTA." },
    ],
    scriptSnippet:
      `Hook: 30-day experiment opener.\nCheckpoints at day 7, 14, 30 — one real data point each.\nMoment of truth reveal.\nHonest conclusion.`,
    fullScript: [
      {
        timecode: "0:00–0:03",
        line: `I used ${brand.name} for 30 days. Every single day. Here's what actually happened.`,
        direction: "Camera tight. Natural light. Date-stamp graphic.",
      },
      {
        timecode: "0:03–0:09",
        line: `Day 1: ${brand.niche === "skincare" ? "texture's rough, pores obvious, no filter" : "baseline, no prep, honest shot"}. I'm going to be annoying about the numbers.`,
        direction: "Checkpoint #1 cut. On-screen text: 'DAY 1'.",
      },
      {
        timecode: "0:09–0:15",
        line: "Day 7, day 14 — small changes. Not miraculous. Just real.",
        direction: "Montage of checkpoint shots. Same framing, same crop each time.",
      },
      {
        timecode: "0:15–0:22",
        line: "Day 30. Same light. Same camera. Here it is.",
        direction: "The reveal. Hold the shot. Let the visual do the talking.",
      },
      {
        timecode: "0:22–0:30",
        line: `Not going to say it changed my life. I'll say: I'm still using it. That's probably the best review I can give.`,
        direction: "Back to camera. Calm. Honest. Low CTA.",
      },
    ],
    why: `${brand.name} already books testimonial creators (${brand.bought.slice(0, 2).join(", ")}) but their existing testimonials skip dated proof beats. This concept executes the archetype they're buying at a sharper quality standard.`,
    fit: {
      brandVoice: 88 + rand(`${briefSeed}+c`, 8),
      brief: 91 + rand(`${briefSeed}+brief`, 6),
      creatorStyle: 82 + rand(`${briefSeed}+craft3`, 10),
    },
  };

  return [amplifierConcept, gapConcept, proofConcept];
}

function genericReason(brand: Brand): string {
  if (brand.niche === "skincare") return "what you put on your face";
  if (brand.niche === "supplements") return "how many pills you take";
  if (brand.niche === "fitness") return "how hard you're training";
  if (brand.niche === "food") return "the recipe";
  if (brand.niche === "finance") return "working harder";
  if (brand.niche === "tech") return "the specs on paper";
  return "doing more of the same thing";
}

function gapDetail(brand: Brand): string {
  if (brand.niche === "skincare") return "the order you layer things in, not the products themselves";
  if (brand.niche === "supplements") return "timing — the when turned out to matter more than the what";
  if (brand.niche === "fitness") return "the recovery half, not the training half";
  if (brand.niche === "food") return "the water temperature, which I'd been getting wrong for years";
  if (brand.niche === "finance") return "one box I didn't know I was supposed to check";
  return "the detail nobody else is pointing at";
}

function whatTheyveNeverSaid(brand: Brand): string {
  if (brand.niche === "skincare")
    return "my dermatologist won't say this out loud";
  if (brand.niche === "supplements")
    return "your doctor won't mention this — here's why";
  if (brand.niche === "fitness")
    return "the one metric everyone skips for 3 months";
  if (brand.niche === "finance")
    return "your CPA isn't allowed to tell you this";
  if (brand.niche === "food")
    return "throw the one you already own in the trash";
  if (brand.niche === "home")
    return "your landlord won't tell you this — but you can";
  if (brand.niche === "tech")
    return "Apple killed this feature in 2019. We brought it back.";
  if (brand.niche === "pet")
    return "if your dog does this, they're not being picky";
  if (brand.niche === "parenting")
    return "tell your toddler 'no' less. here's the replacement.";
  if (brand.niche === "fashion")
    return "the $38 piece that keeps selling out — here's why";
  return "the thing the industry doesn't want you to know";
}
