import type { Brand } from "@/lib/fixtures/brands";
import type { Ad, Creator } from "@/lib/types";

export type Concept = {
  kind: "gap" | "amplifier";
  title: string;
  hook: string;
  hookAlts: string[];
  mechanism: string;
  shotList: { n: number; shot: string }[];
  scriptSnippet: string;
  why: string;
  fit: {
    brandVoice: number; // 0-100
    brief: number;
    creatorStyle: number;
  };
};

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

  const concepts: Concept[] = [
    {
      kind: "amplifier",
      title: "A. Their working angle, your spin",
      hook: topBrandAd
        ? `"${topBrandAd.hookCopy.split(" ").slice(0, 8).join(" ")}…"`
        : `"The thing everyone in ${brand.niche} is wrong about."`,
      hookAlts: [
        topBrandAd
          ? `Cold-open with the exact ${topBrandAd.hookType.replace("-", " ")} they used, reframed in ${style}`
          : `Match their dominant hook pattern in ${style}`,
        `Lean into their ${brand.voice.split(",")[0].toLowerCase()} tone`,
      ],
      mechanism: topBrandAd?.mechanism ?? `The existing ${brand.name} method, executed better`,
      shotList: [
        { n: 1, shot: `Hook, direct-to-camera, ${style} setting — same ${topBrandAd?.hookType.replace("-", " ") ?? "hook"} pattern as their winner` },
        { n: 2, shot: "B-roll: product in-hand, tight crop, your signature lighting" },
        { n: 3, shot: "Demo / proof moment, hold 3 beats" },
        { n: 4, shot: "Comparison beat (before/after or vs. alternative)" },
        { n: 5, shot: `CTA, matched to brand's scarcity tone` },
      ],
      scriptSnippet: `[0:00–0:02] Hook: ${topBrandAd?.hookCopy ?? "pattern match"}.\n[0:02–0:08] Setup — name the problem the way ${brand.name}'s audience already thinks about it.\n[0:08–0:18] Mechanism reveal. This is where the ${style} voice differentiates.\n[0:18–0:25] Proof beat.\n[0:25–0:30] Close with the CTA called out in the brief.`,
      why: `${brand.name} has proven the ${topBrandAd?.hookType.replace("-", " ") ?? "this"} hook converts for their audience. Your version lands in the working lane but with a fresh voice — low risk for them, high differentiation for you.`,
      fit: {
        brandVoice: 92 - rand(briefSeed, 8),
        brief: 84 + rand(briefSeed, 10),
        creatorStyle: 88 + rand(`${briefSeed}+style`, 10),
      },
    },
    {
      kind: "gap",
      title: "B. The angle they've never tested",
      hook: `"${whatTheyveNeverSaid(brand)}"`,
      hookAlts: [
        "A narrow-cast demo callout they've never run",
        `A ${brand.niche === "skincare" ? "proof-led" : "founder-style"} cold open they haven't tried`,
      ],
      mechanism: `The ${rand(briefSeed, 2) === 0 ? "reveal" : "teardown"} they haven't done yet`,
      shotList: [
        { n: 1, shot: `Hook, unexpected angle, ${style} setting` },
        { n: 2, shot: "Reframe beat: set up the contrarian premise" },
        { n: 3, shot: "Mechanism / proof — concrete + specific" },
        { n: 4, shot: "Counter-example or tension moment" },
        { n: 5, shot: "CTA, soft but confident" },
      ],
      scriptSnippet: `[0:00–0:02] Hook: ${whatTheyveNeverSaid(brand)}.\n[0:02–0:10] Reframe: the angle their current ads all miss.\n[0:10–0:20] The mechanism — why this matters, with a specific detail.\n[0:20–0:27] Proof or demo in your voice.\n[0:27–0:30] Close — invite, don't push.`,
      why: `None of ${brand.name}'s last ${brandAds.length} ads use this angle. The closest winner in the niche is "${topNicheAd?.hookCopy ?? "a high-performing variant"}" — this concept adapts that pattern to ${brand.name}'s voice.`,
      fit: {
        brandVoice: 76 + rand(briefSeed, 10),
        brief: 78 + rand(`${briefSeed}+gap`, 12),
        creatorStyle: 90 + rand(`${briefSeed}+craft`, 8),
      },
    },
    {
      kind: "amplifier",
      title: "C. Their archetype, sharper proof",
      hook: `"I used ${brand.name} for 30 days — here's what I measured."`,
      hookAlts: [
        "Time-stamped proof open with specific numbers",
        `A ${style} take on the brand's existing testimonial format`,
      ],
      mechanism: `Quantified, time-boxed experiment — the proof version of what they already buy`,
      shotList: [
        { n: 1, shot: `Day-1 baseline shot + on-screen numbers` },
        { n: 2, shot: "Day-7, day-14, day-30 checkpoint cuts" },
        { n: 3, shot: "Measurement moment (scale / camera / diagnostic)" },
        { n: 4, shot: "Voiceover reflection, no hype" },
        { n: 5, shot: "Honest verdict + soft CTA" },
      ],
      scriptSnippet: `[0:00–0:03] "I used ${brand.name} for 30 days, here's what the numbers say."\n[0:03–0:15] Time-stamped checkpoints, each with one real data point.\n[0:15–0:22] The moment of truth / measurement reveal.\n[0:22–0:30] Honest conclusion, no superlatives.`,
      why: `${brand.name} books testimonial creators (${brand.bought.slice(0, 2).join(", ")}) but their existing testimonials lack dated proof. This version executes their preferred archetype at a sharper standard.`,
      fit: {
        brandVoice: 88 + rand(`${briefSeed}+c`, 8),
        brief: 91 + rand(`${briefSeed}+brief`, 6),
        creatorStyle: 82 + rand(`${briefSeed}+craft3`, 10),
      },
    },
  ];

  return concepts;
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
