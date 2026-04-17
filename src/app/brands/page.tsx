"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BRANDS, analyzeBrand, gapsForBrand, adsForBrand, type Brand } from "@/lib/fixtures/brands";
import { ALL_NICHES, NICHE_META } from "@/lib/fixtures/niches";
import type { Niche } from "@/lib/types";
import { FilterGroup } from "@/components/filters";
import { Search, Target, ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/cn";

type BudgetFilter = "all" | "scrappy" | "mid" | "enterprise";

export default function BrandsPage() {
  const [niche, setNiche] = useState<Niche | "all">("all");
  const [budget, setBudget] = useState<BudgetFilter>("all");
  const [sort, setSort] = useState<"gap-count" | "budget" | "activity">(
    "gap-count",
  );
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    let list = BRANDS.map((b) => {
      const pattern = analyzeBrand(b);
      const gaps = gapsForBrand(b);
      const ads = adsForBrand(b);
      return { brand: b, pattern, gaps, adCount: ads.length };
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

    if (sort === "gap-count")
      list = list.sort((a, b) => b.gaps.length - a.gaps.length);
    if (sort === "budget")
      list = list.sort((a, b) => b.brand.rateRangeMax - a.brand.rateRangeMax);
    if (sort === "activity")
      list = list.sort((a, b) => b.adCount - a.adCount);

    return list;
  }, [niche, budget, sort, q]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="flex flex-col gap-5 pb-6">
        <div className="flex items-center gap-3">
          <span className="chip">
            <Target className="size-3" /> Brands to pitch
          </span>
          <span className="mono text-[10px] text-smoke">
            {BRANDS.length} brands · ranked by gap opportunity
          </span>
        </div>
        <h1 className="display text-5xl md:text-7xl">
          Pick who you&rsquo;re pitching. <span className="italic">We did the homework.</span>
        </h1>
        <p className="max-w-2xl text-lg text-ash">
          Every brand comes pre-audited: their dominant hooks, the angles they
          repeat, and the gaps they haven&rsquo;t tested. Pick one and we&rsquo;ll draft
          the pitch grounded in a specific gap.
        </p>
      </div>

      <div className="sticky top-14 z-30 -mx-6 border-y border-line bg-paper/90 px-6 py-4 backdrop-blur">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-wrap gap-6">
            <FilterGroup<Niche>
              label="Niche"
              options={ALL_NICHES}
              value={niche}
              onChange={setNiche}
              formatOption={(n) => `${NICHE_META[n].emoji} ${NICHE_META[n].label}`}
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
                placeholder="Search brands, voice, archetypes"
                className="bg-transparent text-[13px] outline-none placeholder:text-smoke"
              />
            </div>
            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as "gap-count" | "budget" | "activity")
              }
              className="rounded-full border border-line-strong bg-paper px-3 py-1.5 text-[13px] outline-none"
            >
              <option value="gap-count">Sort: gap opportunity</option>
              <option value="budget">Sort: budget ceiling</option>
              <option value="activity">Sort: recent activity</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ brand, pattern, gaps, adCount }) => (
          <BrandCard
            key={brand.id}
            brand={brand}
            gapCount={gaps.length}
            topGap={gaps[0]?.title ?? ""}
            dominantHook={pattern.dominantHook}
            adCount={adCount}
          />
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
  topGap,
  dominantHook,
  adCount,
}: {
  brand: Brand;
  gapCount: number;
  topGap: string;
  dominantHook: string;
  adCount: number;
}) {
  const budgetTone =
    brand.budgetTier === "enterprise"
      ? "bg-good"
      : brand.budgetTier === "mid"
      ? "bg-accent"
      : "bg-smoke";

  return (
    <Link
      href={`/brands/${brand.id}`}
      className="bump group flex flex-col gap-4 rounded-2xl border border-line-strong bg-paper p-5 hover:border-ink"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex size-12 items-center justify-center rounded-xl"
          style={{ background: brand.logoTint }}
        >
          <span className="mono text-[12px] font-bold text-paper mix-blend-screen">
            {brand.initials}
          </span>
        </div>
        <div
          className={cn(
            "mono rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider text-paper",
            budgetTone,
          )}
        >
          {brand.budgetTier}
        </div>
      </div>

      <div>
        <div className="text-[15px] font-semibold">{brand.name}</div>
        <div className="mono text-[10px] text-smoke">
          {NICHE_META[brand.niche].emoji} {NICHE_META[brand.niche].label} · {brand.domain}
        </div>
      </div>

      <p className="line-clamp-2 min-h-[2.6rem] text-[13px] text-ash">{brand.voice}</p>

      <div className="h-px w-full bg-line" />

      <div className="grid grid-cols-3 gap-2 text-[11px]">
        <div className="rounded-lg bg-bone p-2">
          <div className="mono text-[9px] text-smoke">ADS LIVE</div>
          <div className="font-semibold">{adCount}</div>
        </div>
        <div className="rounded-lg bg-bone p-2">
          <div className="mono text-[9px] text-smoke">DOMINANT HOOK</div>
          <div className="truncate font-semibold">
            {dominantHook.replace("-", " ")}
          </div>
        </div>
        <div className="rounded-lg bg-accent-soft/60 p-2">
          <div className="mono text-[9px] text-accent">GAPS</div>
          <div className="font-semibold text-accent">{gapCount}</div>
        </div>
      </div>

      {topGap ? (
        <div className="flex items-start gap-2 rounded-xl border border-dashed border-accent/60 bg-accent-soft/30 p-3 text-[12.5px]">
          <Zap className="mt-0.5 size-3.5 shrink-0 text-accent" />
          <div className="flex-1">
            <div className="mono text-[9px] uppercase tracking-wider text-accent">
              Top gap
            </div>
            <div className="mt-0.5 font-medium">{topGap}</div>
          </div>
        </div>
      ) : null}

      <div className="mt-auto flex items-center justify-between pt-1 text-[12px]">
        <span className="mono text-smoke">
          ${(brand.rateRangeMin / 1000).toFixed(1)}–${(brand.rateRangeMax / 1000).toFixed(1)}K
        </span>
        <span className="inline-flex items-center gap-1 text-accent group-hover:translate-x-0.5">
          Open intel <ArrowRight className="size-3.5" />
        </span>
      </div>
    </Link>
  );
}
