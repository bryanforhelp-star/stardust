import Link from "next/link";
import { notFound } from "next/navigation";
import { ADS, byId } from "@/lib/fixtures/ads";
import { CREATORS } from "@/lib/fixtures/creators";
import { Thumb } from "@/components/thumb";
import { StrengthBar } from "@/components/strength-bar";
import { NICHE_META } from "@/lib/fixtures/niches";
import {
  ArrowUpRight,
  Bookmark,
  Share2,
  Wand2,
  ArrowLeft,
} from "lucide-react";

export default async function AdDetailPage({
  params,
}: {
  params: Promise<{ adId: string }>;
}) {
  const { adId } = await params;
  const ad = byId(adId);
  if (!ad) notFound();

  const similar = ADS.filter(
    (a) => a.id !== ad.id && (a.niche === ad.niche || a.hookType === ad.hookType),
  ).slice(0, 4);

  const fitCreators = CREATORS.filter((c) => c.niches.includes(ad.niche)).slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <Link
        href="/intel"
        className="mono mb-6 inline-flex items-center gap-1.5 text-[11px] text-smoke hover:text-ink"
      >
        <ArrowLeft className="size-3" /> Intel
      </Link>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Visual */}
        <div className="lg:col-span-5">
          <Thumb
            tint={ad.thumbTint}
            frames={ad.frames}
            platform={ad.platform}
            ratio="9/16"
            className="w-full max-w-md"
          />
          <div className="mt-4 flex gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[12px] text-paper hover:bg-accent hover:text-accent-ink">
              <Bookmark className="size-3.5" /> Save to board
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2 text-[12px] hover:border-ink">
              <Share2 className="size-3.5" /> Share
            </button>
          </div>
        </div>

        {/* Core */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip chip-accent">{ad.hookType.replace("-", " ")}</span>
            <span className="chip">
              {NICHE_META[ad.niche].emoji} {NICHE_META[ad.niche].label}
            </span>
            <span className="chip">{ad.platform}</span>
            <span className="chip">{ad.format}</span>
            <span className="mono ml-auto text-[10px] text-smoke">
              {ad.brand}
            </span>
          </div>

          <h1 className="display mt-6 text-5xl leading-[0.95] md:text-6xl">
            &ldquo;{ad.hookCopy}&rdquo;
          </h1>

          <p className="mt-5 text-[17px] leading-relaxed text-ash">{ad.script}</p>

          {/* Scoreboard */}
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line-strong sm:grid-cols-4">
            {[
              { k: "Hook strength", v: ad.hookStrength.toString() },
              { k: "Believability", v: `${ad.believability}/10` },
              { k: "Days live", v: `${ad.daysLive}d` },
              {
                k: "Imp range",
                v: `${(ad.impressionsRange[0] / 1_000_000).toFixed(1)}–${(ad.impressionsRange[1] / 1_000_000).toFixed(1)}M`,
              },
            ].map(({ k, v }) => (
              <div key={k} className="flex flex-col gap-1 bg-paper p-4">
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  {k}
                </div>
                <div className="display text-3xl leading-none">{v}</div>
              </div>
            ))}
          </div>

          {ad.mechanism ? (
            <div className="mt-6 rounded-2xl border border-accent/40 bg-accent-soft/40 p-5">
              <div className="mono text-[10px] uppercase tracking-wider text-accent">
                Tangible mechanism
              </div>
              <div className="display mt-2 text-3xl italic">{ad.mechanism}</div>
            </div>
          ) : null}

          <Link
            href={`/brief/new?ref=${ad.id}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
          >
            <Wand2 className="size-4" /> Build brief from this ad
          </Link>
        </div>
      </div>

      {/* AIP breakdown */}
      <section className="mt-16">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          AIP framework breakdown
        </div>
        <h2 className="display mt-2 text-4xl md:text-5xl">Why it works.</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { k: "Attention", v: ad.aip.attention, c: "bg-accent" },
            { k: "Intensity", v: ad.aip.intensity, c: "bg-ink" },
            { k: "Possibility", v: ad.aip.possibility, c: "bg-good" },
          ].map(({ k, v, c }, i) => (
            <div
              key={k}
              className="relative overflow-hidden rounded-2xl border border-line-strong bg-paper p-6"
            >
              <div className={`absolute left-0 top-0 h-1 w-full ${c}`} />
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                {i + 1} · {k}
              </div>
              <div className="mt-3 text-[17px] font-medium leading-snug">{v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Copy blocks */}
      <section className="mt-16">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          Copy blocks
        </div>
        <h2 className="display mt-2 text-4xl md:text-5xl">Reverse-engineered.</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {(
            [
              ["pain", "Pain"],
              ["promise", "Promise"],
              ["curiosity", "Curiosity"],
              ["proof", "Proof"],
              ["constraints", "Constraints"],
            ] as const
          ).map(([k, label]) => {
            const v = ad.copyBlocks[k];
            return (
              <div
                key={k}
                className="rounded-2xl border border-line-strong bg-paper p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                    {label}
                  </div>
                  {v ? (
                    <span className="size-2 rounded-full bg-accent" />
                  ) : (
                    <span className="mono text-[10px] text-smoke">—</span>
                  )}
                </div>
                <div className="mt-3 min-h-[4.5rem] text-[14px]">
                  {v ?? (
                    <span className="text-smoke">
                      Not used — room to add.
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4">
          <StrengthBar
            value={Math.round(
              (Object.values(ad.copyBlocks).filter(Boolean).length / 5) * 100,
            )}
            label="Copy block coverage"
          />
        </div>
      </section>

      {/* Fit creators */}
      <section className="mt-16">
        <div className="flex items-end justify-between">
          <div>
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Best-fit creators
            </div>
            <h2 className="display mt-2 text-4xl md:text-5xl">
              Pitch this to them.
            </h2>
          </div>
          <Link
            href="/outreach"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[13px] hover:border-ink"
          >
            Draft outreach <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {fitCreators.map((c) => (
            <Link
              key={c.id}
              href={`/creators/${c.id}`}
              className="bump flex items-center gap-4 rounded-2xl border border-line-strong bg-paper p-4 hover:border-ink"
            >
              <div
                className="flex size-16 items-center justify-center rounded-xl"
                style={{ background: c.avatarTint }}
              >
                <span className="display text-2xl text-paper mix-blend-screen">
                  {c.avatar}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="font-medium">{c.handle}</div>
                <div className="mono text-[10px] text-smoke">
                  {(c.followers / 1000).toFixed(0)}K · {c.styleTags[0]}
                </div>
                <StrengthBar value={78 + ((c.id.charCodeAt(3) * 7) % 15)} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Similar ads */}
      <section className="mt-16">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          Similar ads
        </div>
        <h2 className="display mt-2 text-4xl md:text-5xl">Pattern matches.</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((s) => (
            <Link
              key={s.id}
              href={`/intel/${s.id}`}
              className="bump group flex flex-col gap-3 rounded-2xl border border-line-strong bg-paper p-3 hover:border-ink"
            >
              <Thumb
                tint={s.thumbTint}
                frames={s.frames}
                platform={s.platform}
                ratio="4/5"
              />
              <div className="mono text-[10px] text-smoke">{s.brand}</div>
              <div className="line-clamp-2 text-[13px] font-medium">
                &ldquo;{s.hookCopy}&rdquo;
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
