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
  FileText,
  ShieldAlert,
  Receipt,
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
            <h1 className="display text-[14vw] leading-[0.9] sm:text-[11vw] md:text-[7.2vw] lg:text-[6.2vw] xl:text-[96px]">
              Get paid more.
              <br />
              Get <span className="italic">replied to.</span>
              <br />
              Pitch like a <span className="text-accent">partner</span>.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-ash md:text-xl">
              Most outreach gets ignored because it reads like &ldquo;hey, love
              to work with you.&rdquo; Stardust pre-audits every brand you want
              to pitch — their hooks, their repeats, the angles they haven&rsquo;t
              tested — so you show up as a <span className="font-semibold text-ink">strategic partner</span>{" "}
              with a specific idea. That&rsquo;s how you get replied to. That&rsquo;s
              how you get paid more.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/brands"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
              >
                Browse brands
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/pitch/new"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-5 py-3 text-[14px] font-medium hover:border-ink"
              >
                Draft a pitch
              </Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-3xl border border-line-strong bg-bone p-5">
              <div className="flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Brands worth pitching now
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
                        Angle: {gaps[0]?.title.toLowerCase() ?? "—"}
                      </div>
                    </div>
                    <span className="mono shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
                      {gaps.length} ideas
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/brands"
                className="mt-4 flex items-center justify-between rounded-xl border border-line-strong bg-paper p-3 text-[13px] font-medium hover:border-ink"
              >
                Browse all {BRANDS.length} brands
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HookTicker />

      {/* How it works — 3 step */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-20">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          How it works
        </div>
        <h2 className="display mt-3 text-5xl leading-[0.92] md:text-7xl">
          Three moves to a <span className="italic">paid reply.</span>
        </h2>

        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line-strong md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} className="flex flex-col gap-4 bg-paper p-8">
              <div className="flex items-center justify-between">
                <div className="mono text-[11px] uppercase tracking-wider text-accent">
                  Step {String(i + 1).padStart(2, "0")}
                </div>
                <s.icon className="size-5 text-smoke" />
              </div>
              <h3 className="display text-3xl leading-none">{s.title}</h3>
              <p className="text-[14.5px] text-ash">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why different */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-10 pb-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Why we built this
            </div>
            <h2 className="display mt-3 text-5xl leading-[0.92] md:text-6xl">
              We got tired of <span className="italic">sending</span> generic DMs.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-lg text-ash md:text-xl">
              We&rsquo;re creators. Every day we see peers pitch brands with &ldquo;hey,
              love your brand, would love to make a video&rdquo; — and then
              wonder why they don&rsquo;t hear back.
            </p>
            <p className="mt-4 text-lg text-ash md:text-xl">
              The move is the opposite. You walk in saying{" "}
              <span className="font-semibold text-ink">
                &ldquo;I&rsquo;ve watched your last 4 ads. You over-index on X,
                you&rsquo;ve never tested Y, and here&rsquo;s the exact concept
                I&rsquo;d shoot.&rdquo;
              </span>{" "}
              That&rsquo;s a partner. That&rsquo;s who brands reply to. That&rsquo;s
              who gets paid more.
            </p>
            <p className="mt-4 text-lg text-ash md:text-xl">
              Stardust does the research in seconds so you can send the pitch in
              minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-20">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          What&rsquo;s inside
        </div>
        <h2 className="display mt-3 text-5xl leading-[0.92] md:text-6xl">
          Nine things most outreach tools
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
          <h2 className="display mt-3 text-5xl leading-[0.92] md:text-6xl">
            Pick a brand.
            <br />
            <span className="italic text-accent">We&rsquo;ll draft the rest.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-paper/70">
            Every brand in our graph is pre-audited. Pick one, point at the
            angle, send the pitch. Watch your reply rate change.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[14px] font-medium text-accent-ink hover:opacity-90"
            >
              Browse brands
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

const STEPS = [
  {
    icon: Target,
    title: "1. Pick a brand.",
    body: "Browse brands pre-audited by niche, budget, and how many pitch-worthy angles they haven't tested yet. Click in to see their full ad library.",
  },
  {
    icon: Zap,
    title: "2. Draft a smart pitch.",
    body: "We surface 2–4 ideas per brand — angles they've never tried and proven hooks you could double down on with your spin. Pick one. The draft writes itself.",
  },
  {
    icon: Mail,
    title: "3. Send, track, get paid.",
    body: "Pitch-fit scoring blocks sends below 50. Unified inbox handles replies across email, IG, and TikTok. Learning loop sharpens your next one.",
  },
];

const FEATURES = [
  {
    icon: Target,
    title: "Brand intelligence on tap",
    body: "Every brand pre-audited — dominant hooks, copy blocks on repeat, ad library one click away. You walk in with a strategic read, not a fan DM.",
  },
  {
    icon: Zap,
    title: "Gap + amplifier pitch drafting",
    body: "Pitch angles they haven't tested — or double down on what's already working with your spin. Either way the pitch is grounded in their ads, not generic.",
  },
  {
    icon: Sparkles,
    title: "Pitch-fit scoring",
    body: "Every draft scored against the angle and your style. Low scores get a warning with specific reasons. You stay in control of send.",
  },
  {
    icon: Inbox,
    title: "Unified multi-channel inbox",
    body: "Email, Instagram DM, TikTok DM — grouped per brand so you see every channel you've used with them. One brand, all your messages, one view.",
  },
  {
    icon: FileText,
    title: "Concepts once you land the gig",
    body: "Pitch accepted? Paste the brief into the concept tool and generate scripts grounded in the brand's winning ads plus niche benchmarks. Outwrite the room.",
  },
  {
    icon: ShieldAlert,
    title: "AI deal checker",
    body: "Paste any brand contract. We flag usage-term inflation, exclusivity traps, whitelist landmines, and scope creep — with counter-language ready to copy.",
  },
  {
    icon: Receipt,
    title: "Contracts + invoicing built in",
    body: "Creator-protective contract templates, Stripe-connected invoices, automatic payment reminders. The business side of your business, done.",
  },
  {
    icon: Mail,
    title: "Reply intelligence + value-add cadence",
    body: "Replies auto-classified: interested / rate-curious / wrong-fit. Day-4 follow-ups are observations, not nags. Auto-pauses on reply.",
  },
  {
    icon: TrendingUp,
    title: "Performance learning loop",
    body: "Every send teaches the tool what works for you — which angles, which channels, which brand archetypes reply. Your 50th pitch is sharper than your 1st.",
  },
];
