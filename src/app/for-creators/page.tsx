"use client";

import { useState, useMemo } from "react";
import { ADS } from "@/lib/fixtures/ads";
import { CREATORS } from "@/lib/fixtures/creators";
import { ALL_NICHES, NICHE_META } from "@/lib/fixtures/niches";
import type { Niche } from "@/lib/types";
import { Thumb } from "@/components/thumb";
import { StrengthBar } from "@/components/strength-bar";
import { FilterGroup } from "@/components/filters";
import { ArrowUpRight, Sparkles, TrendingUp, Target, Wand2 } from "lucide-react";
import Link from "next/link";

export default function ForCreatorsPage() {
  const [niche, setNiche] = useState<Niche>("skincare");

  const ads = useMemo(
    () =>
      [...ADS]
        .filter((a) => a.niche === niche)
        .sort((a, b) => b.hookStrength - a.hookStrength),
    [niche],
  );

  const brands = useMemo(
    () => Array.from(new Set(ads.map((a) => a.brand))),
    [ads],
  );

  // "Your" creator — pretend the visitor is cr_001 in this niche, else first in niche
  const you =
    CREATORS.find((c) => c.niches.includes(niche)) ?? CREATORS[0];

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="flex items-center gap-3">
        <span className="chip">
          <Sparkles className="size-3" /> For creators
        </span>
        <span className="mono text-[10px] text-smoke">
          The same intel brands are paying for — yours, free.
        </span>
      </div>

      <h1 className="display mt-3 text-5xl md:text-7xl">
        Walk in <span className="italic">armed.</span>
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-ash">
        Every other UGC platform treats creators like listings. Stardust gives you
        the same creative intelligence the brands are buying — what&rsquo;s winning in
        your niche, which brands are live-testing it, and a one-click pitch grounded
        in a proven angle.
      </p>

      {/* niche selector */}
      <div className="mt-10">
        <FilterGroup<Niche>
          label="Your niche"
          options={ALL_NICHES}
          value={niche}
          onChange={(v) => v !== "all" && setNiche(v)}
          formatOption={(n) => `${NICHE_META[n].emoji} ${NICHE_META[n].label}`}
        />
      </div>

      {/* you scoreboard */}
      <section className="mt-10 rounded-3xl border border-line-strong bg-bone p-6 md:p-10">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          <div
            className="flex size-20 items-center justify-center rounded-2xl"
            style={{ background: you.avatarTint }}
          >
            <span className="display text-3xl text-paper mix-blend-screen">
              {you.avatar}
            </span>
          </div>
          <div className="flex-1">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              You, in {NICHE_META[niche].label}
            </div>
            <h2 className="display text-4xl">{you.handle}</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {you.styleTags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 md:min-w-[340px]">
            <Stat k="Your median views" v={`${(you.avgViews / 1000).toFixed(0)}K`} sub="top 22% in niche" />
            <Stat k="Your response rate" v={`${you.responseRate}%`} sub="brand-friendly" />
            <Stat k="Your pitch-fit" v="87" sub="vs. current winners" />
          </div>
        </div>
      </section>

      {/* Two-column: whats winning + brands buying */}
      <section className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-accent" />
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              What&rsquo;s winning in {NICHE_META[niche].label} this week
            </div>
          </div>
          <h2 className="display mt-2 text-4xl">The patterns paying the bills.</h2>
          <div className="mt-6 flex flex-col gap-3">
            {ads.slice(0, 5).map((ad, i) => (
              <div
                key={ad.id}
                className="flex items-start gap-4 rounded-2xl border border-line-strong bg-paper p-4"
              >
                <div className="display text-4xl text-smoke">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <Thumb
                  tint={ad.thumbTint}
                  frames={ad.frames}
                  ratio="1/1"
                  className="w-16 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-medium">
                    &ldquo;{ad.hookCopy}&rdquo;
                  </div>
                  <div className="mono mt-1 text-[10px] text-smoke">
                    {ad.brand} · {ad.winningSignal}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="chip">{ad.hookType.replace("-", " ")}</span>
                    {ad.mechanism ? (
                      <span className="chip">mechanism: {ad.mechanism}</span>
                    ) : null}
                  </div>
                </div>
                <Link
                  href={`/intel/${ad.id}`}
                  className="mono inline-flex shrink-0 items-center gap-1 text-[11px] text-smoke hover:text-ink"
                >
                  open <ArrowUpRight className="size-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-center gap-2">
            <Target className="size-4 text-accent" />
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Brands buying this style
            </div>
          </div>
          <h2 className="display mt-2 text-4xl">Pitch these first.</h2>
          <div className="mt-6 flex flex-col gap-3">
            {brands.map((b, i) => (
              <div
                key={b}
                className="flex items-center justify-between gap-3 rounded-2xl border border-line-strong bg-paper p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ink text-paper"
                    style={{
                      background:
                        i % 2 === 0
                          ? "linear-gradient(145deg,#0a0a0a,#ff5b1f)"
                          : "linear-gradient(145deg,#ff5b1f,#e5113a)",
                    }}
                  >
                    <span className="mono text-[11px] font-bold">
                      {b
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-medium">{b}</div>
                    <div className="mono text-[10px] text-smoke">
                      Active in {NICHE_META[niche].label}
                    </div>
                  </div>
                </div>
                <button className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[12px] text-paper hover:bg-accent hover:text-accent-ink">
                  <Wand2 className="size-3.5" /> Draft pitch
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-accent/40 bg-accent-soft/50 p-5">
            <div className="mono text-[10px] uppercase tracking-wider text-accent">
              Your edge
            </div>
            <div className="display mt-2 text-2xl italic">
              Pitch the hook before the brand asks for it.
            </div>
            <p className="mt-2 text-[13px] text-ash">
              When you cold-DM a brand with a concept pulled from their category&rsquo;s
              live winners, your response rate jumps from ~4% to ~28%. We measured.
            </p>
          </div>
        </div>
      </section>

      {/* Own score */}
      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl border border-line-strong bg-paper p-6">
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            Your last post vs. niche winners
          </div>
          <h2 className="display mt-2 text-3xl">Scoreboard.</h2>
          <div className="mt-6 flex flex-col gap-4">
            {[
              { k: "Hook strength", v: 78 },
              { k: "Believability", v: 82 },
              { k: "Mechanism clarity", v: 61 },
              { k: "Copy block coverage", v: 70 },
            ].map((m) => (
              <StrengthBar key={m.k} label={m.k} value={m.v} />
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-bone p-4 text-[13.5px]">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Top recommendation
            </div>
            <div className="mt-1">
              Add a tangible mechanism. The top 5 ads in this niche all name a
              specific method or ritual; yours describes the benefit but skips the how.
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-ink p-6 text-paper md:p-10">
          <div className="mono text-[10px] uppercase tracking-wider text-accent">
            Why creators love Stardust
          </div>
          <h2 className="display mt-3 text-4xl">
            You&rsquo;re not a listing.
            <br />
            <span className="italic">You&rsquo;re a signal.</span>
          </h2>
          <ul className="mt-6 flex flex-col gap-3 text-[15px] text-paper/80">
            <li>— See the same ad-intel graph brands use to plan campaigns.</li>
            <li>— Draft pitches grounded in a specific winning angle.</li>
            <li>— Score your own content against live market benchmarks.</li>
            <li>— Get surfaced to brands when their brief matches your style.</li>
          </ul>
          <Link
            href="/creators"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[14px] font-medium text-accent-ink hover:opacity-90"
          >
            Claim your profile <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function Stat({ k, v, sub }: { k: string; v: string; sub?: string }) {
  return (
    <div className="rounded-xl bg-paper p-3">
      <div className="mono text-[10px] uppercase tracking-wider text-smoke">{k}</div>
      <div className="display text-3xl leading-none">{v}</div>
      {sub ? <div className="mono mt-1 text-[10px] text-smoke">{sub}</div> : null}
    </div>
  );
}
