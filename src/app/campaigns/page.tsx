"use client";

import { CAMPAIGNS } from "@/lib/fixtures/campaigns";
import { CREATORS, creatorById } from "@/lib/fixtures/creators";
import { ADS, byId } from "@/lib/fixtures/ads";
import type { Campaign } from "@/lib/types";
import { Thumb } from "@/components/thumb";
import { cn } from "@/lib/cn";
import { Plus } from "lucide-react";
import Link from "next/link";

const COLS: { id: Campaign["status"]; label: string; tint: string }[] = [
  { id: "drafted", label: "Drafted", tint: "bg-smoke/30" },
  { id: "sent", label: "Sent", tint: "bg-ink/60" },
  { id: "accepted", label: "Accepted", tint: "bg-warn/70" },
  { id: "production", label: "Production", tint: "bg-warn" },
  { id: "submitted", label: "Submitted", tint: "bg-accent/70" },
  { id: "approved", label: "Approved", tint: "bg-accent" },
  { id: "live", label: "Live", tint: "bg-good" },
];

export default function CampaignsPage() {
  const byStatus = Object.fromEntries(
    COLS.map((c) => [c.id, CAMPAIGNS.filter((cp) => cp.status === c.id)]),
  ) as Record<Campaign["status"], Campaign[]>;

  const totalBudget = CAMPAIGNS.reduce((a, b) => a + b.budget, 0);
  const live = byStatus.live.length;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="flex items-center gap-3">
        <span className="chip">Campaigns</span>
        <span className="mono text-[10px] text-smoke">
          {CAMPAIGNS.length} active · ${totalBudget.toLocaleString()} booked · {live} live
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="display text-5xl md:text-7xl">
          Every brief, <span className="italic">from draft to live.</span>
        </h1>
        <Link
          href="/brief/new"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
        >
          <Plus className="size-4" /> New brief
        </Link>
      </div>

      {/* stats */}
      <div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line-strong sm:grid-cols-4">
        <StatTile k="Total booked" v={`$${(totalBudget / 1000).toFixed(1)}K`} />
        <StatTile k="Creators engaged" v={String(new Set(CAMPAIGNS.map((c) => c.creatorId)).size)} />
        <StatTile k="In production" v={String(byStatus.production.length + byStatus.accepted.length)} />
        <StatTile k="Live right now" v={String(live)} accent />
      </div>

      {/* board */}
      <div className="mt-10 overflow-x-auto">
        <div className="scroll-thin flex min-w-max gap-3 pb-4">
          {COLS.map((col) => {
            const items = byStatus[col.id];
            const budget = items.reduce((a, b) => a + b.budget, 0);
            return (
              <div key={col.id} className="w-72 shrink-0">
                <div className="flex items-center justify-between px-1 pb-2">
                  <div className="flex items-center gap-2">
                    <span className={cn("size-2 rounded-full", col.tint)} />
                    <span className="mono text-[11px] uppercase tracking-wider">
                      {col.label}
                    </span>
                    <span className="mono text-[10px] text-smoke">
                      {items.length}
                    </span>
                  </div>
                  <span className="mono text-[10px] text-smoke">
                    ${(budget / 1000).toFixed(1)}K
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  {items.map((cp) => (
                    <CampaignCard key={cp.id} campaign={cp} />
                  ))}
                  {items.length === 0 ? (
                    <div className="mono rounded-xl border border-dashed border-line-strong p-4 text-[10px] uppercase tracking-wider text-smoke">
                      Empty
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatTile({
  k,
  v,
  accent,
}: {
  k: string;
  v: string;
  accent?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-2 p-5", accent ? "bg-accent text-accent-ink" : "bg-paper")}>
      <div
        className={cn(
          "mono text-[10px] uppercase tracking-wider",
          accent ? "text-accent-ink/70" : "text-smoke",
        )}
      >
        {k}
      </div>
      <div className="display text-4xl">{v}</div>
    </div>
  );
}

function CampaignCard({ campaign }: { campaign: Campaign }) {
  const creator = creatorById(campaign.creatorId) ?? CREATORS[0];
  const ad = byId(campaign.adRef) ?? ADS[0];
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line-strong bg-paper p-3">
      <div className="flex items-center gap-2">
        <Thumb
          tint={ad.thumbTint}
          frames={ad.frames}
          ratio="1/1"
          className="w-10 shrink-0"
        />
        <div className="min-w-0 flex-1 text-[12.5px] font-medium leading-snug">
          {campaign.brief}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex size-6 items-center justify-center rounded-full"
            style={{ background: creator.avatarTint }}
          >
            <span className="mono text-[9px] font-bold text-paper mix-blend-screen">
              {creator.avatar}
            </span>
          </div>
          <span className="mono text-[10px] text-smoke">{creator.handle}</span>
        </div>
        <span className="mono text-[10px] font-medium">
          ${(campaign.budget / 1000).toFixed(1)}K
        </span>
      </div>
      <div className="flex items-center justify-between text-[11px]">
        <span className="mono text-smoke">
          {campaign.sentDaysAgo === 0
            ? "today"
            : `${campaign.sentDaysAgo}d ago`}
        </span>
        <Link
          href={`/intel/${ad.id}`}
          className="mono text-smoke hover:text-ink"
        >
          ref →
        </Link>
      </div>
    </div>
  );
}
