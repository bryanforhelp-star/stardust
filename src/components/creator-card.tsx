"use client";

import Link from "next/link";
import type { Creator } from "@/lib/types";
import { NICHE_META } from "@/lib/fixtures/niches";
import { CheckCircle2 } from "lucide-react";
import { StrengthBar } from "@/components/strength-bar";

export function CreatorCard({ creator }: { creator: Creator }) {
  const sample = creator.samples[0];
  return (
    <Link
      href={`/creators/${creator.id}`}
      className="bump group flex flex-col gap-3 rounded-2xl border border-line-strong bg-paper p-3 hover:border-ink"
    >
      <div
        className="relative aspect-[9/11] overflow-hidden rounded-xl"
        style={{ background: sample.tint }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        />
        <div className="absolute left-3 top-3">
          <div
            className="flex size-10 items-center justify-center rounded-full text-paper"
            style={{ background: creator.avatarTint }}
          >
            <span className="text-[13px] font-semibold mix-blend-screen">
              {creator.avatar}
            </span>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1 text-paper">
          <div className="text-[14px] font-semibold">{creator.handle}</div>
          {creator.verified ? (
            <CheckCircle2 className="size-3.5 text-accent" />
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="mono text-[10px] text-smoke">
          {creator.location}
        </div>
        <div className="mono text-[10px] text-smoke">
          {creator.lastActiveDays === 0 ? "today" : `${creator.lastActiveDays}d ago`}
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
        {creator.niches.slice(0, 2).map((n) => (
          <span key={n} className="chip">
            {NICHE_META[n].emoji} {NICHE_META[n].label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 text-[11px]">
        <div className="rounded-lg bg-bone p-2">
          <div className="mono text-[9px] text-smoke">FOLLOWERS</div>
          <div className="font-semibold">
            {creator.followers >= 1_000_000
              ? `${(creator.followers / 1_000_000).toFixed(1)}M`
              : `${(creator.followers / 1000).toFixed(0)}K`}
          </div>
        </div>
        <div className="rounded-lg bg-bone p-2">
          <div className="mono text-[9px] text-smoke">AVG VIEWS</div>
          <div className="font-semibold">
            {creator.avgViews >= 1_000_000
              ? `${(creator.avgViews / 1_000_000).toFixed(1)}M`
              : `${(creator.avgViews / 1000).toFixed(0)}K`}
          </div>
        </div>
      </div>

      <StrengthBar value={creator.responseRate} label="Response rate" />

      <div className="flex items-center justify-between pt-1 text-[12px]">
        <span className="mono text-[10px] text-smoke">Rate</span>
        <span className="font-medium">
          ${creator.rateMin.toLocaleString()}–${creator.rateMax.toLocaleString()}
        </span>
      </div>
    </Link>
  );
}
