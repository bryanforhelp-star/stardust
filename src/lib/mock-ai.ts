import type { Ad, Creator } from "@/lib/types";

export type BriefDraft = {
  title: string;
  angle: string;
  hookOptions: string[];
  scriptDirection: string;
  shotList: { n: number; shot: string }[];
  deliverables: string[];
  cta: string;
};

export function mockBrief(ad: Ad, creator: Creator, product: string): BriefDraft {
  const firstName = creator.name.split(" ")[0];
  return {
    title: `${ad.brand.split(" ")[0]} × ${creator.handle} — ${ad.hookType.replace(
      "-",
      " ",
    )} brief`,
    angle: `${ad.angle} Rewritten in ${creator.styleTags[0] ?? creator.styleTags[0]} voice so ${firstName} can deliver it without breaking character.`,
    hookOptions: [
      `"${ad.hookCopy}" — delivered deadpan to camera`,
      `"${product} is the only thing that ${ad.mechanism ?? "did what it said"}. Here's proof."`,
      `"If you're ${ad.niche === "skincare" ? "over 30 and your skincare isn't working" : "skeptical, watch this"} — this is for you."`,
    ],
    scriptDirection: `Open on ${firstName} mid-${creator.styleTags[0] ?? "routine"}, direct-to-camera. Deliver the hook in the first 2 seconds before any cut. At 0:05, reveal the mechanism (${ad.mechanism ?? "the unexpected method"}). Hold proof shot for 3+ beats. Close with a ${ad.copyBlocks.constraints ? "time-bound" : "soft"} CTA.`,
    shotList: [
      { n: 1, shot: `Hook, direct-to-camera, ${creator.styleTags[0] ?? "natural"} setting` },
      { n: 2, shot: "B-roll: product in-hand, tight crop" },
      { n: 3, shot: "Mechanism reveal or demo (hold 3s+)" },
      { n: 4, shot: "Proof moment — before/after, data, or visible result" },
      { n: 5, shot: `CTA close, eye contact, ${ad.platform} aspect ratio` },
    ],
    deliverables: [
      "1 × 30s vertical master (9:16)",
      "2 × 15s cutdowns, same footage",
      "1 × static still for retargeting",
      "Raw B-roll (full take)",
      "Usage: 90d paid, all placements, 1 market",
    ],
    cta: ad.copyBlocks.constraints
      ? `Close with scarcity — "${ad.copyBlocks.constraints}"`
      : `Close with invitation — "Link in bio, see for yourself."`,
  };
}

export function mockOutreach(ad: Ad, creator: Creator): string {
  const firstName = creator.name.split(" ")[0];
  const lastSample = creator.samples[0]?.title ?? "your latest post";
  const styleTag = creator.styleTags[0] ?? "your style";
  return `Hey ${firstName} —

${randomIce(creator, lastSample)}

${ad.brand.split(" ")[0]} is shipping a campaign around "${ad.hookCopy}" and it reads exactly like something you'd deliver in your ${styleTag} voice. The angle: ${ad.angle.toLowerCase()} — and the mechanism we'd lean into is ${ad.mechanism ?? "the reveal in the script"}, which I think lands harder when you hold it for a beat the way you did in "${lastSample}."

Budget range $${(creator.rateMin / 1000).toFixed(1)}–$${(creator.rateMax / 1000).toFixed(1)}K for a 30s master + two cutdowns. Happy to send the full brief if this is a direction you'd take.

— Stardust, on behalf of ${ad.brand}`;
}

function randomIce(c: Creator, sample: string) {
  const opts = [
    `I just watched "${sample}" — the way you held the ${c.styleTags[1] ?? "shot"} instead of cutting is exactly the move we need.`,
    `Saw your ${sample} — specifically the part where you ${c.styleTags[2] ?? c.styleTags[0] ?? "delivered the line deadpan"}. It's the reason I'm writing you and not sending a form email.`,
    `We built a shortlist by watching, not filtering — your ${sample} was the reason you made the top five.`,
  ];
  return opts[c.id.charCodeAt(3) % opts.length];
}
