import Link from "next/link";
import { StrengthBar } from "@/components/strength-bar";
import { THREADS, INTENT_META } from "@/lib/fixtures/inbox";
import { brandById } from "@/lib/fixtures/brands";
import { NICHE_META } from "@/lib/fixtures/niches";
import { cn } from "@/lib/cn";
import { TrendingUp, Zap, Sparkles, ArrowRight } from "lucide-react";

export default function PerformancePage() {
  const totalSent = THREADS.length;
  const replied = THREADS.filter(
    (t) => t.intent !== "pending",
  ).length;
  const interested = THREADS.filter(
    (t) => t.intent === "interested" || t.intent === "rate-curious",
  ).length;
  const replyRate = Math.round((replied / totalSent) * 100);
  const warmRate = Math.round((interested / totalSent) * 100);

  const byGap = groupBy(THREADS, (t) => t.gap);
  const byChannel = groupBy(THREADS, (t) => t.channel);
  const byIntent = groupBy(THREADS, (t) => t.intent);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="flex items-center gap-3">
        <span className="chip">
          <TrendingUp className="size-3" /> Performance
        </span>
        <span className="mono text-[10px] text-smoke">
          Your sends, learning over time
        </span>
      </div>
      <h1 className="display mt-2 text-5xl md:text-6xl leading-[0.95]">
        Your 50th pitch will be <span className="italic">better</span> than your first.
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-ash">
        Every send feeds a personal model of what works for you — which hook
        gaps, which channels, which brand archetypes reply. No other outreach
        tool does this.
      </p>

      {/* Top strip */}
      <div className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line-strong sm:grid-cols-4">
        <Stat k="Pitches sent" v={totalSent.toString()} />
        <Stat k="Reply rate" v={`${replyRate}%`} sub="vs. category avg 8%" />
        <Stat k="Warm rate" v={`${warmRate}%`} sub="interested + rate-curious" accent />
        <Stat k="Avg time to reply" v="37h" sub="last 30 days" />
      </div>

      {/* Two column — by gap + by channel */}
      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <Panel
          kicker="What's working for you"
          title="Gaps that replied."
          note="Across your sends — which angle types earned a response."
        >
          <div className="flex flex-col gap-3">
            {Object.entries(byGap)
              .sort(
                (a, b) =>
                  warmCount(b[1]) / b[1].length - warmCount(a[1]) / a[1].length,
              )
              .map(([gap, threads]) => {
                const rate = Math.round(
                  (warmCount(threads) / threads.length) * 100,
                );
                return (
                  <div key={gap} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-medium">{gap}</span>
                      <span className="mono text-[10.5px] text-smoke">
                        {warmCount(threads)} warm / {threads.length} sent
                      </span>
                    </div>
                    <StrengthBar value={rate} />
                  </div>
                );
              })}
          </div>
        </Panel>

        <Panel
          kicker="By channel"
          title="Where they actually reply."
          note="Same content, different surfaces — see which converts best for you."
        >
          <div className="flex flex-col gap-3">
            {Object.entries(byChannel).map(([channel, threads]) => {
              const rate = Math.round(
                (warmCount(threads) / threads.length) * 100,
              );
              return (
                <div key={channel} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-medium capitalize">{channel}</span>
                    <span className="mono text-[10.5px] text-smoke">
                      {warmCount(threads)} warm / {threads.length} sent
                    </span>
                  </div>
                  <StrengthBar value={rate} />
                </div>
              );
            })}
          </div>
        </Panel>
      </section>

      {/* Intent breakdown */}
      <section className="mt-14">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          Reply intent distribution
        </div>
        <h2 className="display mt-1 text-3xl">Where your pipeline sits.</h2>
        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-line-strong sm:grid-cols-5">
          {(
            [
              "interested",
              "rate-curious",
              "needs-followup",
              "wrong-fit",
              "pending",
            ] as const
          ).map((k) => {
            const count = (byIntent[k]?.length ?? 0) as number;
            const pct = Math.round((count / totalSent) * 100);
            const meta = INTENT_META[k];
            return (
              <div key={k} className="flex flex-col gap-2 bg-paper p-5">
                <div className="flex items-center gap-1.5">
                  <span className={cn("size-1.5 rounded-full", meta.dot)} />
                  <span className="mono text-[10px] uppercase tracking-wider text-smoke">
                    {meta.label}
                  </span>
                </div>
                <div className="display text-4xl leading-none">{count}</div>
                <div className="mono text-[10px] text-smoke">{pct}% of sends</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Insights card */}
      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl bg-ink p-8 text-paper md:p-10">
          <div className="mono text-[10px] uppercase tracking-wider text-accent">
            <Sparkles className="mr-1 inline size-3" /> What the tool learned about you
          </div>
          <h2 className="display mt-3 text-4xl leading-[0.95]">
            Your voice works best on <span className="italic">data-led</span> brands.
          </h2>
          <ul className="mt-6 flex flex-col gap-3 text-[15px] text-paper/80">
            <li>
              — Email opens outperform DMs by <span className="text-accent">+34%</span> for
              enterprise brands.
            </li>
            <li>
              — Pitches that name a specific ad by name reply <span className="text-accent">2.1x</span> more.
            </li>
            <li>
              — &ldquo;Proof-led&rdquo; angle earns the highest rate-curious responses in skincare.
            </li>
            <li>
              — Brands with in-house creator leads reply <span className="text-accent">3x</span> faster than
              agency-managed brands.
            </li>
          </ul>
        </div>

        <Panel
          kicker="Recent sends"
          title="Pipeline at a glance."
          note="Last 6 pitches, sorted by activity."
        >
          <div className="flex flex-col gap-2">
            {THREADS.slice(0, 6).map((t) => {
              const brand = brandById(t.brandId);
              const intent = INTENT_META[t.intent];
              return (
                <Link
                  key={t.id}
                  href="/inbox"
                  className="bump flex items-center gap-3 rounded-xl border border-line-strong bg-paper p-3 hover:border-ink"
                >
                  <div
                    className="flex size-10 items-center justify-center rounded-lg"
                    style={{ background: brand?.logoTint }}
                  >
                    <span className="mono text-[10px] font-bold text-paper mix-blend-screen">
                      {brand?.initials}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-[13px] font-medium">
                        {brand?.name}
                      </span>
                      <span className="mono text-[10px] text-smoke">
                        {brand ? NICHE_META[brand.niche].label : ""}
                      </span>
                    </div>
                    <div className="mono truncate text-[10px] text-smoke">
                      <Zap className="mr-1 inline size-2.5 text-accent" />
                      {t.gap}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "mono inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] uppercase tracking-wider",
                      intent.tone,
                    )}
                  >
                    <span className={cn("size-1 rounded-full", intent.dot)} />
                    {intent.label}
                  </span>
                  <ArrowRight className="size-3.5 text-smoke" />
                </Link>
              );
            })}
          </div>
        </Panel>
      </section>
    </div>
  );
}

function groupBy<T, K extends string>(arr: T[], key: (t: T) => K): Record<K, T[]> {
  const out = {} as Record<K, T[]>;
  for (const a of arr) {
    const k = key(a);
    if (!out[k]) out[k] = [];
    out[k].push(a);
  }
  return out;
}

function warmCount(threads: typeof THREADS): number {
  return threads.filter(
    (t) => t.intent === "interested" || t.intent === "rate-curious",
  ).length;
}

function Stat({
  k,
  v,
  sub,
  accent,
}: {
  k: string;
  v: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5 p-5",
        accent ? "bg-accent text-accent-ink" : "bg-paper",
      )}
    >
      <div
        className={cn(
          "mono text-[10px] uppercase tracking-wider",
          accent ? "text-accent-ink/70" : "text-smoke",
        )}
      >
        {k}
      </div>
      <div className="display text-4xl leading-none">{v}</div>
      {sub ? (
        <div
          className={cn(
            "mono text-[10px]",
            accent ? "text-accent-ink/70" : "text-smoke",
          )}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
}

function Panel({
  kicker,
  title,
  note,
  children,
}: {
  kicker: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-line-strong bg-paper p-6">
      <div className="mono text-[10px] uppercase tracking-wider text-smoke">
        {kicker}
      </div>
      <h3 className="display mt-1 text-3xl">{title}</h3>
      {note ? <p className="mt-2 text-[13px] text-smoke">{note}</p> : null}
      <div className="mt-6">{children}</div>
    </div>
  );
}
