"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BRANDS,
  anglesForBrand,
  adsForBrand,
  type Brand,
} from "@/lib/fixtures/brands";
import { ALL_NICHES, NICHE_META } from "@/lib/fixtures/niches";
import type { Niche, Ad } from "@/lib/types";
import { FilterGroup } from "@/components/filters";
import { Thumb } from "@/components/thumb";
import { Search, ArrowRight, Zap, TrendingUp } from "lucide-react";
import { cn } from "@/lib/cn";

type BudgetFilter = "all" | "scrappy" | "mid" | "enterprise";

export default function BrandsPage() {
  const [niche, setNiche] = useState<Niche | "all">("all");
  const [budget, setBudget] = useState<BudgetFilter>("all");
  const [sort, setSort] = useState<"ideas" | "budget" | "activity">("ideas");
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    let list = BRANDS.map((b) => {
      const angles = anglesForBrand(b);
      const ads = adsForBrand(b);
      return {
        brand: b,
        gapCount: angles.filter((a) => a.kind === "gap").length,
        ampCount: angles.filter((a) => a.kind === "amplifier").length,
        topAngle: angles[0]?.title ?? "",
        topKind: angles[0]?.kind ?? "gap",
        ads,
      };
    });

    list = list.filter(({ brand }) => {
      if (niche !== "all" && brand.niche !== niche) return false;
      if (budget !== "all" && brand.budgetTier !== budget) return false;
      if (
        q &&
        !`${brand.name} ${brand.voice} ${brand.bought.join(" ")}`
          .toLowerCase()
          .includes(q.toLowerCase())
      )
        return false;
      return true;
    });

    if (sort === "ideas")
      list = list.sort(
        (a, b) => b.gapCount + b.ampCount - (a.gapCount + a.ampCount),
      );
    if (sort === "budget")
      list = list.sort((a, b) => b.brand.rateRangeMax - a.brand.rateRangeMax);
    if (sort === "activity")
      list = list.sort((a, b) => b.ads.length - a.ads.length);

    return list;
  }, [niche, budget, sort, q]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="flex flex-col gap-4 pb-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[30px]">
            Brands
          </h1>
          <p className="max-w-3xl text-[14.5px] leading-relaxed text-ash">
            {BRANDS.length} brands pre-audited for you. Each one shows their
            recent ads, the hooks they repeat, and 2–4 pitch ideas we think you
            can win with. Click a card to open the full research, or jump
            straight into a pitch.
          </p>
        </div>
        <div className="mono flex items-center gap-4 text-[11px] text-smoke">
          <span>
            <span className="text-accent">●</span> Gap = angle they haven&rsquo;t
            tested
          </span>
          <span>
            <span className="text-good">●</span> Amplifier = double down on
            what&rsquo;s working
          </span>
        </div>
      </div>

      <div className="sticky top-14 z-30 -mx-6 border-y border-line bg-paper/90 px-6 py-4 backdrop-blur">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-wrap gap-6">
            <FilterGroup<Niche>
              label="Niche"
              options={ALL_NICHES}
              value={niche}
              onChange={setNiche}
              formatOption={(n) =>
                `${NICHE_META[n].emoji} ${NICHE_META[n].label}`
              }
            />
            <FilterGroup<"scrappy" | "mid" | "enterprise">
              label="Budget tier"
              options={["scrappy", "mid", "enterprise"]}
              value={budget === "all" ? "all" : budget}
              onChange={(v) => setBudget(v as BudgetFilter)}
              formatOption={(v) => v}
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-line-strong bg-paper px-3 py-1.5">
              <Search className="size-3.5 text-smoke" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search brands"
                className="bg-transparent text-[13px] outline-none placeholder:text-smoke"
              />
            </div>
            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as "ideas" | "budget" | "activity")
              }
              className="rounded-full border border-line-strong bg-paper px-3 py-1.5 text-[13px] outline-none"
            >
              <option value="ideas">Sort: most pitch ideas</option>
              <option value="budget">Sort: budget ceiling</option>
              <option value="activity">Sort: most active</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <BrandCard key={row.brand.id} {...row} />
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-20 text-center text-smoke">
          <div className="display text-4xl">No brands match.</div>
          <div className="text-[14px]">Loosen your filters.</div>
        </div>
      ) : null}
    </div>
  );
}

function BrandCard({
  brand,
  gapCount,
  ampCount,
  topAngle,
  topKind,
  ads,
}: {
  brand: Brand;
  gapCount: number;
  ampCount: number;
  topAngle: string;
  topKind: "gap" | "amplifier";
  ads: Ad[];
}) {
  const budgetTone =
    brand.budgetTier === "enterprise"
      ? "bg-good text-paper"
      : brand.budgetTier === "mid"
      ? "bg-accent text-accent-ink"
      : "bg-smoke text-paper";

  return (
    <Link
      href={`/brands/${brand.id}`}
      className="bump group flex flex-col overflow-hidden rounded-2xl border border-line-strong bg-paper hover:border-ink"
    >
      {/* Ad library strip — leads with their actual ads */}
      <div className="relative bg-bone">
        <div className="grid grid-cols-3 gap-1.5 p-3">
          {ads.slice(0, 3).map((a) => (
            <Thumb
              key={a.id}
              tint={a.thumbTint}
              frames={a.frames}
              ratio="4/5"
            />
          ))}
          {ads.length === 0 ? (
            <div className="col-span-3 flex h-24 items-center justify-center text-[11px] text-smoke">
              No ads tracked yet
            </div>
          ) : null}
        </div>
        <div className="absolute bottom-2 right-3 mono rounded-full bg-ink/80 px-2 py-0.5 text-[10px] text-paper">
          {ads.length} ads live
        </div>
      </div>

      {/* Brand line */}
      <div className="flex items-center gap-3 p-4">
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-lg"
          style={{ background: brand.logoTint }}
        >
          <span className="mono text-[11px] font-bold text-paper mix-blend-screen">
            {brand.initials}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold">{brand.name}</div>
          <div className="mono text-[10px] text-smoke">
            {NICHE_META[brand.niche].emoji} {NICHE_META[brand.niche].label} ·{" "}
            {brand.domain}
          </div>
        </div>
        <span
          className={cn(
            "mono rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider",
            budgetTone,
          )}
        >
          {brand.budgetTier}
        </span>
      </div>

      {/* Top pitch idea */}
      {topAngle ? (
        <div
          className={cn(
            "mx-4 mb-4 flex items-start gap-2 rounded-xl border border-dashed p-3 text-[12.5px]",
            topKind === "gap"
              ? "border-accent/60 bg-accent-soft/30"
              : "border-good/40 bg-good/5",
          )}
        >
          {topKind === "gap" ? (
            <Zap className="mt-0.5 size-3.5 shrink-0 text-accent" />
          ) : (
            <TrendingUp className="mt-0.5 size-3.5 shrink-0 text-good" />
          )}
          <div className="flex-1">
            <div className="mono text-[9px] uppercase tracking-wider text-smoke">
              {topKind === "gap"
                ? "Top pitch idea · gap"
                : "Top pitch idea · amplifier"}
            </div>
            <div className="mt-0.5 font-medium">{topAngle}</div>
          </div>
        </div>
      ) : null}

      {/* Bottom meta */}
      <div className="mt-auto flex items-center justify-between border-t border-line px-4 py-3 text-[11.5px]">
        <div className="flex items-center gap-1.5">
          {gapCount > 0 ? (
            <span className="mono inline-flex items-center gap-1 text-accent">
              <Zap className="size-3" /> {gapCount} gap{gapCount > 1 ? "s" : ""}
            </span>
          ) : null}
          {ampCount > 0 ? (
            <span className="mono inline-flex items-center gap-1 text-good">
              <TrendingUp className="size-3" /> {ampCount} amp
              {ampCount > 1 ? "s" : ""}
            </span>
          ) : null}
        </div>
        <span className="inline-flex items-center gap-1 text-ink group-hover:text-accent">
          Open brand <ArrowRight className="size-3.5" />
        </span>
      </div>
    </Link>
  );
}
