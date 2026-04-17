"use client";

import { useMemo, useState } from "react";
import { ADS } from "@/lib/fixtures/ads";
import { ALL_NICHES, NICHE_META } from "@/lib/fixtures/niches";
import type { HookType, Niche, Platform } from "@/lib/types";
import { AdCard } from "@/components/ad-card";
import { FilterGroup } from "@/components/filters";
import { Search } from "lucide-react";

const HOOK_TYPES: HookType[] = [
  "information-gap",
  "pattern-interrupt",
  "relevance-trigger",
];
const PLATFORMS: Platform[] = ["meta", "tiktok", "youtube", "snap"];

type Sort = "strength" | "recent" | "long-live";

export default function IntelPage() {
  const [niche, setNiche] = useState<Niche | "all">("all");
  const [hook, setHook] = useState<HookType | "all">("all");
  const [platform, setPlatform] = useState<Platform | "all">("all");
  const [sort, setSort] = useState<Sort>("strength");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    let list = ADS.filter((a) => {
      if (niche !== "all" && a.niche !== niche) return false;
      if (hook !== "all" && a.hookType !== hook) return false;
      if (platform !== "all" && a.platform !== platform) return false;
      if (q && !`${a.brand} ${a.hookCopy} ${a.angle}`.toLowerCase().includes(q.toLowerCase()))
        return false;
      return true;
    });
    if (sort === "strength") list = list.sort((a, b) => b.hookStrength - a.hookStrength);
    if (sort === "recent") list = list.sort((a, b) => a.createdDaysAgo - b.createdDaysAgo);
    if (sort === "long-live") list = list.sort((a, b) => b.daysLive - a.daysLive);
    return list;
  }, [niche, hook, platform, sort, q]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      {/* header */}
      <div className="flex flex-col gap-5 pb-6">
        <div className="flex items-center gap-3">
          <span className="chip">
            <span className="size-1.5 rounded-full bg-accent" />
            Ad intelligence
          </span>
          <span className="mono text-[10px] text-smoke">
            {ADS.length} winning ads · auto-tagged · refreshed 3m ago
          </span>
        </div>
        <h1 className="display text-5xl md:text-7xl">
          What&rsquo;s working <span className="italic">right now.</span>
        </h1>
      </div>

      {/* controls */}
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
            <FilterGroup<HookType>
              label="Hook type"
              options={HOOK_TYPES}
              value={hook}
              onChange={setHook}
              formatOption={(h) => h.replace("-", " ")}
            />
            <FilterGroup<Platform>
              label="Platform"
              options={PLATFORMS}
              value={platform}
              onChange={setPlatform}
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-line-strong bg-paper px-3 py-1.5">
              <Search className="size-3.5 text-smoke" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search brands, hooks, angles"
                className="bg-transparent text-[13px] outline-none placeholder:text-smoke"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-line-strong bg-paper px-3 py-1.5 text-[13px] outline-none"
            >
              <option value="strength">Sort: hook strength</option>
              <option value="recent">Sort: most recent</option>
              <option value="long-live">Sort: longest running</option>
            </select>
          </div>
        </div>
      </div>

      {/* stats strip */}
      <div className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-line-strong sm:grid-cols-4">
        {[
          { k: "Ads tracked", v: filtered.length.toString() },
          {
            k: "Median hook strength",
            v: `${Math.round(
              filtered.reduce((a, b) => a + b.hookStrength, 0) / (filtered.length || 1),
            )}`,
          },
          {
            k: "Avg days live",
            v: `${Math.round(
              filtered.reduce((a, b) => a + b.daysLive, 0) / (filtered.length || 1),
            )}d`,
          },
          {
            k: "Top niche",
            v:
              NICHE_META[
                ([...filtered].sort(
                  (a, b) =>
                    filtered.filter((x) => x.niche === b.niche).length -
                    filtered.filter((x) => x.niche === a.niche).length,
                )[0]?.niche ?? "skincare")
              ].label,
          },
        ].map(({ k, v }) => (
          <div key={k} className="flex flex-col gap-2 bg-paper p-5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              {k}
            </div>
            <div className="display text-4xl">{v}</div>
          </div>
        ))}
      </div>

      {/* grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((ad) => (
          <AdCard key={ad.id} ad={ad} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-20 text-center text-smoke">
          <div className="display text-4xl">Nothing here yet.</div>
          <div className="text-[14px]">Loosen your filters.</div>
        </div>
      ) : null}
    </div>
  );
}
