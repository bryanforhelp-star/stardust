"use client";

import Link from "next/link";
import type { Ad } from "@/lib/types";
import { Thumb } from "@/components/thumb";
import { StrengthBar } from "@/components/strength-bar";
import { NICHE_META } from "@/lib/fixtures/niches";
import { Bookmark, Wand2 } from "lucide-react";

export function AdCard({ ad }: { ad: Ad }) {
  const [low, high] = ad.impressionsRange;
  const imp = `${((low + high) / 2 / 1_000_000).toFixed(1)}M`;
  return (
    <Link
      href={`/intel/${ad.id}`}
      className="bump group flex flex-col gap-3 rounded-2xl border border-line-strong bg-paper p-3 hover:border-ink"
    >
      <div className="relative">
        <Thumb
          tint={ad.thumbTint}
          frames={ad.frames}
          platform={ad.platform}
          ratio="4/5"
        />
        <div className="absolute right-2 top-2 flex flex-col gap-1">
          <button
            aria-label="Save"
            onClick={(e) => e.preventDefault()}
            className="flex size-7 items-center justify-center rounded-full bg-ink/70 text-paper backdrop-blur hover:bg-accent hover:text-accent-ink"
          >
            <Bookmark className="size-3.5" />
          </button>
        </div>
        <div className="absolute bottom-2 left-2 chip bg-ink/80 text-paper border-transparent">
          {NICHE_META[ad.niche].emoji} {ad.niche}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="mono text-[10px] text-smoke">{ad.brand}</div>
        <div className="mono text-[10px] text-smoke">{imp} imp</div>
      </div>

      <div className="line-clamp-3 min-h-[3.7rem] text-[14px] font-medium leading-snug">
        &ldquo;{ad.hookCopy}&rdquo;
      </div>

      <StrengthBar value={ad.hookStrength} label="Hook" />

      <div className="flex items-center justify-between text-[11px]">
        <span className="chip">{ad.hookType.replace("-", " ")}</span>
        <span className="mono text-smoke">{ad.daysLive}d live</span>
      </div>

      <div className="mt-auto flex items-center justify-between rounded-xl bg-bone p-2 text-[12px]">
        <span className="mono text-[10px] text-smoke">Build brief from this</span>
        <Wand2 className="size-3.5 text-accent" />
      </div>
    </Link>
  );
}
