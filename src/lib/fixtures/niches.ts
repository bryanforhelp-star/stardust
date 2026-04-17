import type { Niche } from "@/lib/types";

export const NICHE_META: Record<
  Niche,
  { label: string; emoji: string; direction: "towards" | "away" }
> = {
  skincare: { label: "Skincare", emoji: "✿", direction: "towards" },
  supplements: { label: "Supplements", emoji: "◉", direction: "away" },
  fitness: { label: "Fitness", emoji: "△", direction: "towards" },
  home: { label: "Home", emoji: "▢", direction: "towards" },
  pet: { label: "Pet", emoji: "◐", direction: "towards" },
  finance: { label: "Finance", emoji: "$", direction: "towards" },
  fashion: { label: "Fashion", emoji: "✦", direction: "towards" },
  food: { label: "Food & bev", emoji: "◇", direction: "towards" },
  parenting: { label: "Parenting", emoji: "❋", direction: "away" },
  tech: { label: "Tech", emoji: "◼", direction: "towards" },
};

export const ALL_NICHES = Object.keys(NICHE_META) as Niche[];
