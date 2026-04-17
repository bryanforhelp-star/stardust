import Link from "next/link";
import { notFound } from "next/navigation";
import { CREATORS, creatorById } from "@/lib/fixtures/creators";
import { ADS } from "@/lib/fixtures/ads";
import { NICHE_META } from "@/lib/fixtures/niches";
import { Thumb } from "@/components/thumb";
import { StrengthBar } from "@/components/strength-bar";
import {
  ArrowLeft,
  CheckCircle2,
  MessageSquareText,
  Sparkles,
  Wand2,
} from "lucide-react";

export default async function CreatorDetailPage({
  params,
}: {
  params: Promise<{ creatorId: string }>;
}) {
  const { creatorId } = await params;
  const c = creatorById(creatorId);
  if (!c) notFound();

  const fitAds = ADS.filter((a) => c.niches.includes(a.niche)).slice(0, 4);
  const others = CREATORS.filter(
    (x) => x.id !== c.id && x.niches.some((n) => c.niches.includes(n)),
  ).slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <Link
        href="/creators"
        className="mono mb-6 inline-flex items-center gap-1.5 text-[11px] text-smoke hover:text-ink"
      >
        <ArrowLeft className="size-3" /> Creators
      </Link>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Profile */}
        <div className="lg:col-span-4">
          <div
            className="relative flex aspect-[4/5] flex-col justify-end rounded-3xl p-6"
            style={{ background: c.avatarTint }}
          >
            <div className="display text-[140px] leading-none text-paper/20">
              {c.avatar}
            </div>
            <div className="absolute left-5 top-5 flex items-center gap-2 text-paper">
              {c.verified ? (
                <CheckCircle2 className="size-4 text-accent" />
              ) : null}
              <span className="mono text-[10px] tracking-wider">
                {c.lastActiveDays === 0 ? "online today" : `active ${c.lastActiveDays}d ago`}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-1">
            <div className="text-[13px] text-smoke">{c.name}</div>
            <h1 className="display text-5xl">{c.handle}</h1>
            <div className="text-[14px] text-smoke">
              {c.location} · {c.language.join(", ")}
            </div>
          </div>

          <p className="mt-4 text-[15px] text-ash">{c.bio}</p>

          <div className="mt-5 flex gap-2">
            <Link
              href="/outreach"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
            >
              <MessageSquareText className="size-3.5" /> Draft outreach
            </Link>
            <Link
              href={`/brief/new?creator=${c.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[13px] hover:border-ink"
            >
              <Wand2 className="size-3.5" /> Build brief
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {c.styleTags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Stats + samples */}
        <div className="lg:col-span-8">
          <div className="grid gap-px overflow-hidden rounded-2xl bg-line-strong sm:grid-cols-4">
            {[
              {
                k: "Followers",
                v:
                  c.followers >= 1_000_000
                    ? `${(c.followers / 1_000_000).toFixed(1)}M`
                    : `${(c.followers / 1000).toFixed(0)}K`,
              },
              {
                k: "Avg views",
                v:
                  c.avgViews >= 1_000_000
                    ? `${(c.avgViews / 1_000_000).toFixed(1)}M`
                    : `${(c.avgViews / 1000).toFixed(0)}K`,
              },
              {
                k: "Rate",
                v: `$${(c.rateMin / 1000).toFixed(1)}–$${(c.rateMax / 1000).toFixed(1)}K`,
              },
              { k: "Response", v: `${c.responseRate}%` },
            ].map(({ k, v }) => (
              <div key={k} className="flex flex-col gap-2 bg-paper p-5">
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  {k}
                </div>
                <div className="display text-4xl">{v}</div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                Niches & platforms
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {c.niches.map((n) => (
                <span key={n} className="chip chip-accent">
                  {NICHE_META[n].emoji} {NICHE_META[n].label}
                </span>
              ))}
              {c.platforms.map((p) => (
                <span key={p} className="chip">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Recent work
                </div>
                <h2 className="display mt-1 text-3xl">Samples</h2>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {c.samples.map((s, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <Thumb tint={s.tint} ratio="9/16" platform="clip" />
                  <div className="text-[13px] font-medium">{s.title}</div>
                  <div className="mono text-[10px] text-smoke">{s.format}</div>
                </div>
              ))}
            </div>
          </div>

          {c.pastBrands.length ? (
            <div className="mt-10">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                Past brands
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {c.pastBrands.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[13px]"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Fit ads */}
      <section className="mt-16">
        <div className="flex items-end justify-between">
          <div>
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Winning ads this creator could make better
            </div>
            <h2 className="display mt-2 text-4xl md:text-5xl">
              <span className="italic">Pitch-fit</span> ads.
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fitAds.map((ad) => (
            <Link
              key={ad.id}
              href={`/intel/${ad.id}`}
              className="bump flex flex-col gap-3 rounded-2xl border border-line-strong bg-paper p-3 hover:border-ink"
            >
              <Thumb tint={ad.thumbTint} frames={ad.frames} ratio="4/5" />
              <div className="mono text-[10px] text-smoke">{ad.brand}</div>
              <div className="line-clamp-2 text-[13px] font-medium">
                &ldquo;{ad.hookCopy}&rdquo;
              </div>
              <StrengthBar value={82 + ((ad.id.charCodeAt(3) * 5) % 12)} label="Fit" />
            </Link>
          ))}
        </div>
      </section>

      {/* Similar creators */}
      <section className="mt-16">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-accent" />
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            Similar creators
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <Link
              key={o.id}
              href={`/creators/${o.id}`}
              className="bump flex items-center gap-3 rounded-2xl border border-line-strong bg-paper p-3 hover:border-ink"
            >
              <div
                className="flex size-12 items-center justify-center rounded-xl"
                style={{ background: o.avatarTint }}
              >
                <span className="display text-lg text-paper mix-blend-screen">
                  {o.avatar}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium">{o.handle}</div>
                <div className="mono text-[10px] text-smoke">
                  {o.styleTags.slice(0, 2).join(" · ")}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
