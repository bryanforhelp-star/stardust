"use client";

import { useMemo, useState } from "react";
import { CREATORS } from "@/lib/fixtures/creators";
import { ALL_NICHES, NICHE_META } from "@/lib/fixtures/niches";
import type { Niche, Platform } from "@/lib/types";
import { CreatorCard } from "@/components/creator-card";
import { FilterGroup } from "@/components/filters";
import { Search } from "lucide-react";

const PLATFORMS: Platform[] = ["meta", "tiktok", "youtube", "snap"];

export default function CreatorsPage() {
  const [niche, setNiche] = useState<Niche | "all">("all");
  const [platform, setPlatform] = useState<Platform | "all">("all");
  const [q, setQ] = useState("");
  const [minFollowers, setMinFollowers] = useState(0);

  const filtered = useMemo(() => {
    return CREATORS.filter((c) => {
      if (niche !== "all" && !c.niches.includes(niche)) return false;
      if (platform !== "all" && !c.platforms.includes(platform)) return false;
      if (c.followers < minFollowers) return false;
      if (
        q &&
        !`${c.handle} ${c.name} ${c.styleTags.join(" ")} ${c.bio}`
          .toLowerCase()
          .includes(q.toLowerCase())
      )
        return false;
      return true;
    });
  }, [niche, platform, q, minFollowers]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="flex flex-col gap-5 pb-6">
        <div className="flex items-center gap-3">
          <span className="chip">Roster</span>
          <span className="mono text-[10px] text-smoke">
            {CREATORS.length} verified creators · {ALL_NICHES.length} niches
          </span>
        </div>
        <h1 className="display text-5xl md:text-7xl">
          Creators, <span className="italic">with real signal.</span>
        </h1>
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
            <FilterGroup<Platform>
              label="Platform"
              options={PLATFORMS}
              value={platform}
              onChange={setPlatform}
            />
            <div className="flex flex-col gap-2">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                Min followers
              </div>
              <input
                type="range"
                min={0}
                max={1_000_000}
                step={25_000}
                value={minFollowers}
                onChange={(e) => setMinFollowers(Number(e.target.value))}
                className="w-48 accent-accent"
              />
              <div className="mono text-[10px] text-smoke">
                {minFollowers === 0
                  ? "Any"
                  : `${(minFollowers / 1000).toFixed(0)}K+`}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-line-strong bg-paper px-3 py-1.5">
            <Search className="size-3.5 text-smoke" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search handles, styles, bios"
              className="bg-transparent text-[13px] outline-none placeholder:text-smoke"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filtered.map((c) => (
          <CreatorCard key={c.id} creator={c} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-20 text-center text-smoke">
          <div className="display text-4xl">No creators match.</div>
          <div className="text-[14px]">Loosen your filters.</div>
        </div>
      ) : null}
    </div>
  );
}
