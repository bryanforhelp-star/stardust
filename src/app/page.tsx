import Link from "next/link";
import { ADS } from "@/lib/fixtures/ads";
import { CREATORS } from "@/lib/fixtures/creators";
import { HookTicker } from "@/components/hook-ticker";
import { Thumb } from "@/components/thumb";
import { StrengthBar } from "@/components/strength-bar";
import { NICHE_META } from "@/lib/fixtures/niches";
import { ArrowUpRight, Sparkles, Radar, Wand2, MessageSquareText } from "lucide-react";

export default function Home() {
  const topAds = [...ADS].sort((a, b) => b.hookStrength - a.hookStrength).slice(0, 6);
  const heroCreators = CREATORS.slice(0, 5);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-10 md:pt-24 md:pb-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="chip mb-6">
              <span className="size-1.5 rounded-full bg-accent" />
              A better Bento, built on intelligence
            </div>
            <h1 className="display text-[13vw] leading-[0.88] md:text-[9.5vw] lg:text-[160px]">
              Winning hooks,
              <br />
              <span className="italic">auto-briefed</span>,
              <br />
              shipped to <span className="text-accent">creators</span>
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-ash md:text-xl">
              Stardust is the first UGC platform where brands and creators work off
              the same creative truth. Browse winning ads in your niche, auto-draft
              briefs from proven patterns, and send outreach that reads like a human
              who actually watched the creator&rsquo;s last three videos.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/intel"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
              >
                Open the intel dashboard
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/brief/new"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-5 py-3 text-[14px] font-medium hover:border-ink"
              >
                Auto-draft a brief
              </Link>
              <Link
                href="/for-creators"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-5 py-3 text-[14px] font-medium hover:border-ink"
              >
                I&rsquo;m a creator
              </Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-3xl border border-line-strong bg-bone p-5">
              <div className="flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Winning right now · Skincare
                </div>
                <span className="chip chip-accent">LIVE</span>
              </div>
              <div className="mt-4 flex gap-3">
                <Thumb
                  tint={topAds[0].thumbTint}
                  frames={topAds[0].frames}
                  platform={topAds[0].platform}
                  className="w-24"
                  ratio="9/16"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="mono text-[10px] text-smoke">{topAds[0].brand}</div>
                  <div className="text-[15px] font-medium leading-snug">
                    &ldquo;{topAds[0].hookCopy}&rdquo;
                  </div>
                  <StrengthBar value={topAds[0].hookStrength} label="Hook strength" />
                  <div className="mono text-[10px] text-smoke">
                    {topAds[0].winningSignal}
                  </div>
                </div>
              </div>
              <div className="my-4 h-px bg-line-strong" />
              <div className="grid grid-cols-3 gap-2">
                {topAds.slice(1, 4).map((ad) => (
                  <Link key={ad.id} href={`/intel/${ad.id}`} className="bump block">
                    <Thumb
                      tint={ad.thumbTint}
                      frames={ad.frames}
                      platform={ad.platform}
                      ratio="9/16"
                    />
                    <div className="mt-1.5 truncate mono text-[10px] text-smoke">
                      {ad.brand}
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/intel"
                className="mt-4 flex items-center justify-between rounded-xl border border-line-strong bg-paper p-3 text-[13px] font-medium hover:border-ink"
              >
                Browse all 612 winning ads
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HookTicker />

      {/* Three-up value */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-20">
        <div className="mb-12 grid gap-6 md:grid-cols-12">
          <h2 className="display text-5xl md:col-span-5 md:text-7xl">
            Bento is a directory.
            <br />
            <span className="italic text-accent">We&rsquo;re a network.</span>
          </h2>
          <p className="md:col-span-7 md:col-start-6 text-lg text-ash">
            Everything else in UGC stops at discovery — you find a creator, send a
            form brief, and pray. Stardust closes the loop. The same ad-intelligence
            graph that tells your marketer what&rsquo;s working tells your creator
            what to pitch. Both sides get smarter every week.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl bg-line-strong md:grid-cols-3">
          {[
            {
              icon: Radar,
              kicker: "Ad intelligence",
              title: "What's winning, tagged to the hook",
              body: "Every active ad in your niche, auto-tagged by hook type, copy block, believability, and mechanism — using the ad-audit framework under the hood.",
              href: "/intel",
            },
            {
              icon: Wand2,
              kicker: "Brief builder",
              title: "Briefs grounded in proven angles",
              body: "Point at a winning ad, a creator, and your product. Stardust drafts the brief — angle, hook options, script direction, shot list — in seconds.",
              href: "/brief/new",
            },
            {
              icon: MessageSquareText,
              kicker: "Personalized outreach",
              title: "Outreach that read the last 3 posts",
              body: "Every message is rewritten per creator using their actual content style — deadpan, voiceover, whiteboard. No more templates.",
              href: "/outreach",
            },
          ].map(({ icon: Icon, kicker, title, body, href }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col gap-4 bg-paper p-8 hover:bg-bone"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-9 items-center justify-center rounded-full bg-ink text-paper">
                  <Icon className="size-4" />
                </div>
                <span className="mono text-[10px] uppercase tracking-wider text-smoke">
                  {kicker}
                </span>
              </div>
              <h3 className="display text-3xl leading-none">{title}</h3>
              <p className="text-[15px] text-ash">{body}</p>
              <div className="mt-auto flex items-center gap-1 text-[13px] text-accent">
                Open
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Creator roster preview */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="chip">
              <Sparkles className="size-3" /> Roster
            </div>
            <h2 className="display mt-4 text-5xl md:text-7xl">
              40,000+ creators,
              <br />
              <span className="italic">with real signal.</span>
            </h2>
          </div>
          <Link
            href="/creators"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[13px] hover:border-ink"
          >
            Browse the roster
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {heroCreators.map((c) => (
            <Link
              key={c.id}
              href={`/creators/${c.id}`}
              className="bump group flex flex-col gap-3 rounded-2xl border border-line-strong bg-paper p-4 hover:border-ink"
            >
              <div
                className="flex aspect-[9/11] items-end justify-start rounded-xl p-3"
                style={{ background: c.avatarTint }}
              >
                <div className="display text-[56px] leading-none text-paper mix-blend-screen">
                  {c.avatar}
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <div className="text-[14px] font-medium">{c.handle}</div>
                  <div className="mono text-[10px] text-smoke">
                    {(c.followers / 1000).toFixed(0)}K
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {c.niches.slice(0, 2).map((n) => (
                    <span key={n} className="chip">
                      {NICHE_META[n].emoji} {NICHE_META[n].label}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bento comparison */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-20">
        <div className="rounded-3xl border border-line-strong bg-ink p-10 text-paper md:p-16">
          <div className="mono text-[10px] uppercase tracking-wider text-accent">
            Why we&rsquo;re different
          </div>
          <h2 className="display mt-3 text-5xl leading-[0.92] md:text-7xl">
            The <span className="italic">shared layer</span> Bento forgot.
          </h2>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-paper/10 md:grid-cols-2">
            <div className="flex flex-col gap-4 bg-ink/60 p-8">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                Bento
              </div>
              <ul className="flex flex-col gap-3 text-[15px] text-paper/70">
                <li>— Static creator directory</li>
                <li>— Blank-page brief builder</li>
                <li>— Template outreach</li>
                <li>— No creative feedback loop</li>
                <li>— Brand-only value</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 bg-accent/10 p-8">
              <div className="mono text-[10px] uppercase tracking-wider text-accent">
                Stardust
              </div>
              <ul className="flex flex-col gap-3 text-[15px] text-paper">
                <li>— Ad-intelligence graph across every niche</li>
                <li>— Briefs auto-drafted from winning patterns</li>
                <li>— Outreach rewritten per creator&rsquo;s style</li>
                <li>— UGC scored against live winners on submit</li>
                <li>— Creators use the same intel to pitch better</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/intel"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[14px] font-medium text-accent-ink hover:opacity-90"
            >
              See the intel graph
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/for-creators"
              className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-[14px] font-medium hover:border-paper"
            >
              I&rsquo;m a creator
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
