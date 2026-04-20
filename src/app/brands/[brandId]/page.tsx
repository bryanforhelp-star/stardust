import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BRANDS,
  brandById,
  analyzeBrand,
  adsForBrand,
  anglesForBrand,
} from "@/lib/fixtures/brands";
import { NICHE_META } from "@/lib/fixtures/niches";
import { Thumb } from "@/components/thumb";
import { StrengthBar } from "@/components/strength-bar";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Wand2,
  Zap,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { HookType } from "@/lib/types";

const ALL_HOOKS: HookType[] = [
  "information-gap",
  "pattern-interrupt",
  "relevance-trigger",
];

export function generateStaticParams() {
  return BRANDS.map((b) => ({ brandId: b.id }));
}

export default async function BrandIntelPage({
  params,
}: {
  params: Promise<{ brandId: string }>;
}) {
  const { brandId } = await params;
  const brand = brandById(brandId);
  if (!brand) notFound();

  const pattern = analyzeBrand(brand);
  const ads = adsForBrand(brand);
  const angles = anglesForBrand(brand);

  const maxCount = Math.max(...ALL_HOOKS.map((h) => pattern.hookCounts[h]));

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <Link
        href="/brands"
        className="mono mb-6 inline-flex items-center gap-1.5 text-[11px] text-smoke hover:text-ink"
      >
        <ArrowLeft className="size-3" /> Brands
      </Link>

      {/* Brand header */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-start gap-4">
            <div
              className="flex size-16 items-center justify-center rounded-2xl"
              style={{ background: brand.logoTint }}
            >
              <span className="text-[18px] font-semibold text-paper mix-blend-screen">
                {brand.initials}
              </span>
            </div>
            <div>
              <h1 className="text-[28px] font-semibold tracking-tight text-ink md:text-[32px]">
                {brand.name}
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="chip">
                  {NICHE_META[brand.niche].emoji}{" "}
                  {NICHE_META[brand.niche].label}
                </span>
                <span className="chip">{brand.budgetTier} budget</span>
                <span className="chip">{brand.domain}</span>
              </div>
              <p className="mt-3 max-w-xl text-[14px] text-ash">
                <span className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Their voice ·{" "}
                </span>
                {brand.voice}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="grid gap-px overflow-hidden rounded-2xl bg-line-strong sm:grid-cols-4">
            <Stat k="Ads tracked" v={ads.length.toString()} />
            <Stat
              k="Rate band"
              v={`$${(brand.rateRangeMin / 1000).toFixed(1)}–$${(brand.rateRangeMax / 1000).toFixed(1)}K`}
            />
            <Stat k="Avg days live" v={`${pattern.avgDaysLive}d`} />
            <Stat k="Pitch ideas" v={angles.length.toString()} accent />
          </div>
          <Link
            href={`/pitch/new?brand=${brand.id}`}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
          >
            <Wand2 className="size-4" /> Draft pitch from top idea
          </Link>
        </div>
      </div>

      {/* Pitch ideas — gaps + amplifiers */}
      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Pitch ideas for this brand
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight">
              Ready-made angles you can pitch today
            </h2>
            <p className="max-w-2xl text-[13.5px] text-ash">
              Each idea is grounded in their actual ads. Pick one → we&rsquo;ll
              draft the full pitch in their contact&rsquo;s tone + your voice.
            </p>
          </div>
        </div>
        <div className="mt-3 mono flex items-center gap-4 text-[11px] text-smoke">
          <span>
            <span className="text-accent">●</span> Gap = angle they haven&rsquo;t
            tested
          </span>
          <span>
            <span className="text-good">●</span> Amplifier = sharper take on
            what they&rsquo;re already buying
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {angles.map((a, i) => {
            const isGap = a.kind === "gap";
            return (
              <div
                key={i}
                className={`flex flex-col gap-3 rounded-2xl border p-5 ${
                  isGap
                    ? "border-accent/60 bg-accent-soft/30"
                    : "border-good/40 bg-good/5"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`mono inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                      isGap
                        ? "bg-accent text-accent-ink"
                        : "bg-good text-paper"
                    }`}
                  >
                    {isGap ? (
                      <Zap className="size-2.5" />
                    ) : (
                      <TrendingUp className="size-2.5" />
                    )}
                    {isGap ? "Gap" : "Amplifier"}
                  </span>
                  <span className="mono text-[10px] text-smoke">
                    {isGap
                      ? `untested by ${brand.name}`
                      : `double down · already working`}
                  </span>
                </div>
                <div className="display text-2xl leading-tight">{a.title}</div>
                <div className="text-[13.5px] text-ash">{a.why}</div>
                <div className="mt-auto rounded-xl bg-paper p-3 text-[13.5px]">
                  <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                    Your pitch angle
                  </div>
                  <div className="mt-1 italic">{a.concept}</div>
                </div>
                <Link
                  href={`/pitch/new?brand=${brand.id}&angle=${i}`}
                  className={`mt-1 inline-flex items-center gap-1.5 text-[13px] font-medium hover:underline ${
                    isGap ? "text-accent" : "text-good"
                  }`}
                >
                  Draft this pitch <ArrowRight className="size-3.5" />
                </Link>
              </div>
            );
          })}

          {angles.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-line-strong p-6 text-center text-smoke">
              Not enough data on this brand yet — check back once they run more
              ads.
            </div>
          ) : null}
        </div>
      </section>

      {/* Pattern analysis */}
      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-line-strong bg-paper p-6">
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            Hook distribution
          </div>
          <h2 className="display mt-1 text-3xl">What they over-index on.</h2>
          <div className="mt-5 flex flex-col gap-3">
            {ALL_HOOKS.map((h) => {
              const c = pattern.hookCounts[h];
              const pct = maxCount > 0 ? (c / maxCount) * 100 : 0;
              const dominant = h === pattern.dominantHook && c > 0;
              const untested = c === 0;
              return (
                <div key={h} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="flex items-center gap-2">
                      {h.replace("-", " ")}
                      {dominant ? (
                        <span className="chip chip-accent">DOMINANT</span>
                      ) : null}
                      {untested ? (
                        <span className="chip border-accent text-accent">
                          UNTESTED
                        </span>
                      ) : null}
                    </span>
                    <span className="mono text-smoke">
                      {c} / {ads.length}
                    </span>
                  </div>
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-line">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: untested
                          ? "transparent"
                          : dominant
                          ? "linear-gradient(90deg,#ff5b1f,#e5113a)"
                          : "var(--ink)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-line-strong bg-paper p-6">
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            Copy block signature
          </div>
          <h2 className="display mt-1 text-3xl">Which levers they pull.</h2>
          <div className="mt-5 grid gap-3">
            {(["pain", "promise", "curiosity", "proof", "constraints"] as const).map(
              (b) => {
                const used = ads.filter((a) => a.copyBlocks[b]).length;
                const pct = ads.length > 0 ? (used / ads.length) * 100 : 0;
                const absent = used === 0;
                const overused = ads.length > 1 && used === ads.length;
                return (
                  <div key={b} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <span className="flex items-center gap-2 capitalize">
                        {b}
                        {overused ? (
                          <span className="chip">overused</span>
                        ) : null}
                        {absent ? (
                          <span className="chip border-accent text-accent">
                            absent
                          </span>
                        ) : null}
                      </span>
                      <span className="mono text-smoke">
                        {used}/{ads.length}
                      </span>
                    </div>
                    <StrengthBar value={pct} />
                  </div>
                );
              },
            )}
          </div>

          <div className="mt-6 rounded-xl bg-bone p-4 text-[13px]">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Creators they&rsquo;ve booked
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {brand.bought.map((b) => (
                <span key={b} className="chip">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact enrichment */}
      <section className="mt-16">
        <div className="flex items-center gap-2">
          <Mail className="size-4 text-accent" />
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            The right contact
          </div>
        </div>
        <h2 className="display mt-2 text-4xl md:text-5xl">
          Pitch a <span className="italic">person</span>, not a form.
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {brand.contacts.map((c) => (
            <div
              key={c.email}
              className="flex items-start gap-4 rounded-2xl border border-line-strong bg-paper p-5"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-ink text-paper">
                <span className="mono text-[11px] font-bold">
                  {c.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="text-[14px] font-semibold">{c.name}</div>
                  {c.confidence > 85 ? (
                    <CheckCircle2 className="size-3.5 text-good" />
                  ) : (
                    <AlertCircle className="size-3.5 text-warn" />
                  )}
                </div>
                <div className="mono text-[11px] text-smoke">{c.title}</div>
                <div className="mono mt-2 break-all text-[12px]">{c.email}</div>
                <div className="mono mt-1 text-[10px] text-smoke">
                  source: {c.source.replace("-", " ")} · {c.confidence}% confidence
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ads timeline */}
      <section className="mt-16">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          Last 90 days · {ads.length} ads
        </div>
        <h2 className="display mt-2 text-4xl md:text-5xl">The homework.</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ads.map((ad) => (
            <Link
              key={ad.id}
              href={`/intel/${ad.id}`}
              className="bump flex flex-col gap-3 rounded-2xl border border-line-strong bg-paper p-3 hover:border-ink"
            >
              <Thumb
                tint={ad.thumbTint}
                frames={ad.frames}
                platform={ad.platform}
                ratio="4/5"
              />
              <div className="line-clamp-2 text-[13px] font-medium">
                &ldquo;{ad.hookCopy}&rdquo;
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="chip">{ad.hookType.replace("-", " ")}</span>
                <span className="mono text-smoke">{ad.daysLive}d live</span>
              </div>
            </Link>
          ))}
          {ads.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-line-strong p-8 text-center text-smoke">
              No ads tracked for this brand yet.
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

function Stat({
  k,
  v,
  accent,
}: {
  k: string;
  v: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-1.5 p-4 ${accent ? "bg-accent text-accent-ink" : "bg-paper"}`}
    >
      <div
        className={`mono text-[10px] uppercase tracking-wider ${accent ? "text-accent-ink/70" : "text-smoke"}`}
      >
        {k}
      </div>
      <div className="display text-3xl leading-none">{v}</div>
    </div>
  );
}
