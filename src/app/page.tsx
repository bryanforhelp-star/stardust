import Link from "next/link";
import { BRANDS, gapsForBrand, analyzeBrand } from "@/lib/fixtures/brands";
import { HookTicker } from "@/components/hook-ticker";
import {
  ArrowUpRight,
  Zap,
  Target,
  Inbox,
  TrendingUp,
  Mail,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const heroBrands = BRANDS.map((b) => ({
    brand: b,
    gaps: gapsForBrand(b),
    pattern: analyzeBrand(b),
  }))
    .sort((a, b) => b.gaps.length - a.gaps.length)
    .slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-10 md:pt-24 md:pb-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="chip mb-6">
              <span className="size-1.5 rounded-full bg-accent" />
              Made for creators, by creators
            </div>
            <h1 className="display text-[13vw] leading-[0.88] md:text-[9.5vw] lg:text-[160px]">
              Pitch brands with the
              <br />
              <span className="italic">homework</span> already
              <br />
              <span className="text-accent">done</span>
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-ash md:text-xl">
              Stardust audits every brand you want to pitch — their last 90 days
              of ads, the hooks they over-index on, the angles they&rsquo;ve
              never tested. You walk in with a specific pitch for a specific gap.
              Not &ldquo;hire me.&rdquo; A strategic partnership.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/brands"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
              >
                Find a brand to pitch
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/pitch/new"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-5 py-3 text-[14px] font-medium hover:border-ink"
              >
                Draft a pitch now
              </Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-3xl border border-line-strong bg-bone p-5">
              <div className="flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Gap opportunities · live
                </div>
                <span className="chip chip-accent">
                  <Zap className="size-3" /> HOT
                </span>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {heroBrands.slice(0, 4).map(({ brand, gaps }) => (
                  <Link
                    key={brand.id}
                    href={`/brands/${brand.id}`}
                    className="bump flex items-center gap-3 rounded-xl border border-line-strong bg-paper p-3 hover:border-ink"
                  >
                    <div
                      className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                      style={{ background: brand.logoTint }}
                    >
                      <span className="mono text-[10px] font-bold text-paper mix-blend-screen">
                        {brand.initials}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold">
                        {brand.name}
                      </div>
                      <div className="mono truncate text-[10px] text-smoke">
                        {gaps[0]?.title ?? "—"}
                      </div>
                    </div>
                    <span className="mono shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
                      {gaps.length} gaps
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/brands"
                className="mt-4 flex items-center justify-between rounded-xl border border-line-strong bg-paper p-3 text-[13px] font-medium hover:border-ink"
              >
                See all {BRANDS.length} brands tracked
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HookTicker />

      {/* Origin story */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-20">
        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Why we built this
            </div>
            <h2 className="display mt-3 text-5xl leading-[0.92] md:text-7xl">
              We got tired of <span className="italic">generic DMs</span>.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-lg text-ash md:text-xl">
              We&rsquo;re creators. Collectively 40M+ views on your feed last week.
              Every day we get pitched by brands who&rsquo;ve never watched our
              work, and every day we pitch brands back without any real read
              on what they&rsquo;re doing. Stardust is the tool we wished
              existed on both ends of that conversation. So we built it.
            </p>
            <p className="mt-4 text-lg text-ash md:text-xl">
              Brands get it too — if they want our attention, they use it. Same
              engine, opposite side.
            </p>
          </div>
        </div>
      </section>

      {/* Feature blocks */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-10 pb-20">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          The loop
        </div>
        <h2 className="display mt-3 text-5xl leading-[0.92] md:text-7xl">
          Seven things most outreach tools
          <br />
          <span className="italic">don&rsquo;t do.</span>
        </h2>

        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line-strong md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="flex flex-col gap-3 bg-paper p-8">
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-full bg-ink text-paper">
                  <f.icon className="size-4" />
                </div>
                <span className="mono text-[10px] uppercase tracking-wider text-smoke">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="display text-3xl leading-none">{f.title}</h3>
              <p className="text-[14.5px] text-ash">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closer */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-ink p-10 text-paper md:p-16">
          <div className="mono text-[10px] uppercase tracking-wider text-accent">
            Start with one pitch
          </div>
          <h2 className="display mt-3 text-5xl leading-[0.92] md:text-7xl">
            Pick a brand. We&rsquo;ll
            <br />
            <span className="italic text-accent">draft the rest.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-paper/70">
            Every brand in our graph is pre-audited for gap opportunities. Pick
            one, point at the gap, send the pitch. Watch the reply rate change.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[14px] font-medium text-accent-ink hover:opacity-90"
            >
              Find a brand
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/pitch/new"
              className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-[14px] font-medium hover:border-paper"
            >
              Draft a pitch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const FEATURES = [
  {
    icon: Target,
    title: "Brand intelligence on tap",
    body: "Every brand comes pre-audited — dominant hooks, copy blocks on repeat, untested angles. You walk in with a strategic read, not a fan DM.",
  },
  {
    icon: Zap,
    title: "Gap-driven pitch drafting",
    body: "The tool finds the angle the brand hasn't tested and drafts your pitch around it. Specific. Grounded. Unmissable.",
  },
  {
    icon: Sparkles,
    title: "Pitch-fit scoring",
    body: "Every draft is scored against the gap and your style. Below 72? Warning. Below 50? Blocked. Quality enforced — no spray-and-pray.",
  },
  {
    icon: Inbox,
    title: "Unified multi-channel inbox",
    body: "Email, Instagram DM, TikTok DM — one thread, one conversation. The same pitch, wherever they actually live.",
  },
  {
    icon: Mail,
    title: "Reply intelligence + value-add cadence",
    body: "Replies auto-classified: interested / rate-curious / wrong-fit. Day-4 follow-ups are observations, not nags. Auto-pauses on reply.",
  },
  {
    icon: TrendingUp,
    title: "Performance learning loop",
    body: "Every send teaches the tool what works for you specifically. Your 50th pitch is sharper than your 1st because the tool has data.",
  },
];
