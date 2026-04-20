"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { BRANDS, brandById, adsForBrand } from "@/lib/fixtures/brands";
import { CREATORS } from "@/lib/fixtures/creators";
import { ADS } from "@/lib/fixtures/ads";
import { Thumb } from "@/components/thumb";
import { StrengthBar } from "@/components/strength-bar";
import { NICHE_META } from "@/lib/fixtures/niches";
import {
  conceptsFromBrief,
  classifyBrief,
  type Concept,
  type BriefQuality,
} from "@/lib/mock-concepts";
import { cn } from "@/lib/cn";
import {
  Sparkles,
  Wand2,
  Copy,
  Check,
  Zap,
  TrendingUp,
  FileText,
  Download,
  ArrowRight,
  HelpCircle,
  Info,
} from "lucide-react";

const DEFAULT_BRIEF = `30s vertical for TikTok + 2 × 15s cutdowns.
Product: flagship SKU.
Must-haves: show the product in-hand, mention the word "method", close with code in bio.
Brand voice: confident, specific, not overly polished.
Timeline: 10 business days.
Usage: 90 days paid, all placements, US.`;

const VAGUE_BRIEF = `hey we loved your pitch! send us a concept?`;
const OPEN_BRIEF = `open to ideas — surprise us. 30s, TikTok-first.`;

export function ConceptComposer() {
  const params = useSearchParams();
  const initialBrand = params?.get("brand") ?? BRANDS[0].id;

  const [brandId, setBrandId] = useState(initialBrand);
  const [brief, setBrief] = useState(DEFAULT_BRIEF);
  const [generated, setGenerated] = useState(false);

  const brand = brandById(brandId) ?? BRANDS[0];
  const creator = CREATORS[0];
  const brandAds = useMemo(() => adsForBrand(brand), [brand]);
  const nicheWinners = useMemo(
    () => ADS.filter((a) => a.niche === brand.niche).slice(0, 6),
    [brand],
  );
  const briefQuality = classifyBrief(brief);

  const concepts = useMemo(
    () =>
      generated
        ? conceptsFromBrief({
            brand,
            brief,
            creator,
            brandAds,
            nicheWinners,
          })
        : [],
    [generated, brand, brief, creator, brandAds, nicheWinners],
  );

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      {/* Workspace-style header */}
      <div className="flex flex-col gap-3 pb-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[30px]">
            Concepts
          </h1>
          <p className="max-w-3xl text-[14.5px] leading-relaxed text-ash">
            You pitched. They said yes. Now they want a concept. Paste the brief
            (even if it&rsquo;s three sentences), and we&rsquo;ll write three
            full scripts grounded in the brand&rsquo;s actual ads plus
            what&rsquo;s winning in the niche. You pick one, send it back, land
            the deal.
          </p>
        </div>

        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
          {[
            { n: 1, label: "Pick the brand", active: true },
            { n: 2, label: "Paste the brief", active: true },
            { n: 3, label: "Review 3 concepts" },
            { n: 4, label: "Send the treatment" },
          ].map((s, i, arr) => (
            <li
              key={s.n}
              className={cn(
                "flex items-center gap-1.5",
                s.active ? "text-ink" : "text-smoke",
              )}
            >
              <span
                className={cn(
                  "mono inline-flex size-5 items-center justify-center rounded-full border text-[10px]",
                  s.active
                    ? "border-ink bg-ink text-paper"
                    : "border-line-strong",
                )}
              >
                {s.n}
              </span>
              <span className={cn(s.active && "font-medium")}>{s.label}</span>
              {i < arr.length - 1 ? (
                <span className="mx-1 text-smoke">→</span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT — inputs */}
        <div className="lg:col-span-5">
          <div className="sticky top-20 flex flex-col gap-5">
            {/* Step 1 — brand */}
            <div className="rounded-2xl border border-line-strong bg-paper p-4">
              <div className="flex items-center gap-2">
                <StepNumber n={1} />
                <div className="mono text-[10.5px] uppercase tracking-wider text-smoke">
                  Pick the brand
                </div>
              </div>
              <p className="mt-1.5 text-[12.5px] text-ash">
                We use their ad library + their voice to write in the tone
                they&rsquo;ll recognize.
              </p>
              <select
                value={brandId}
                onChange={(e) => {
                  setBrandId(e.target.value);
                  setGenerated(false);
                }}
                className="mt-3 w-full rounded-xl border border-line-strong bg-paper px-3.5 py-2.5 text-[14px] outline-none focus:border-ink"
              >
                {BRANDS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} — {NICHE_META[b.niche].label}
                  </option>
                ))}
              </select>
              <div className="mt-3 flex items-center gap-2">
                <div
                  className="flex size-10 items-center justify-center rounded-lg"
                  style={{ background: brand.logoTint }}
                >
                  <span className="mono text-[11px] font-bold text-paper mix-blend-screen">
                    {brand.initials}
                  </span>
                </div>
                <div className="min-w-0 flex-1 text-[12px]">
                  <span className="mono text-[10px] uppercase tracking-wider text-smoke">
                    Their voice ·{" "}
                  </span>
                  {brand.voice}
                </div>
              </div>
            </div>

            {/* Step 2 — brief */}
            <div className="rounded-2xl border border-line-strong bg-paper p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <StepNumber n={2} />
                  <div className="mono text-[10.5px] uppercase tracking-wider text-smoke">
                    Paste the brief
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => {
                      setBrief(DEFAULT_BRIEF);
                      setGenerated(false);
                    }}
                    className="mono text-[10px] text-smoke hover:text-ink"
                  >
                    full
                  </button>
                  <span className="mono text-[10px] text-line-strong">·</span>
                  <button
                    onClick={() => {
                      setBrief(VAGUE_BRIEF);
                      setGenerated(false);
                    }}
                    className="mono text-[10px] text-smoke hover:text-ink"
                  >
                    vague
                  </button>
                  <span className="mono text-[10px] text-line-strong">·</span>
                  <button
                    onClick={() => {
                      setBrief(OPEN_BRIEF);
                      setGenerated(false);
                    }}
                    className="mono text-[10px] text-smoke hover:text-ink"
                  >
                    &quot;give us ideas&quot;
                  </button>
                </div>
              </div>
              <p className="mt-1.5 text-[12.5px] text-ash">
                Paste whatever the brand sent — full brief, two-line DM, or
                nothing at all. We handle all three.
              </p>

              <textarea
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  setGenerated(false);
                }}
                placeholder="Paste what the brand sent here..."
                className="scroll-thin mt-3 min-h-[180px] w-full resize-y rounded-xl border border-line-strong bg-bone p-3 text-[13px] leading-relaxed outline-none focus:border-ink"
              />

              <BriefQualityBanner quality={briefQuality} />
            </div>

            {/* Step 3 — generate */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setGenerated(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
              >
                <Wand2 className="size-4" />
                {generated ? "Regenerate 3 concepts" : "Generate 3 concepts"}
              </button>
              <div className="mono text-center text-[10px] text-smoke">
                Each concept comes with a full script, shot list, and fit score.
                Pick one, copy, send.
              </div>
            </div>

            {/* Intelligence feeding this */}
            <div className="rounded-2xl border border-line-strong bg-bone p-4">
              <div className="mono text-[10.5px] uppercase tracking-wider text-smoke">
                What we&rsquo;re using to write the concepts
              </div>
              <div className="mt-2 flex items-center gap-2 text-[12px]">
                <span className="chip">
                  <Zap className="size-3 text-accent" />
                  {brandAds.length} {brand.name} ads
                </span>
                <span className="chip">
                  <TrendingUp className="size-3 text-good" />
                  {nicheWinners.length} niche winners
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {[...brandAds, ...nicheWinners].slice(0, 6).map((a) => (
                  <Thumb
                    key={a.id}
                    tint={a.thumbTint}
                    frames={a.frames}
                    ratio="9/16"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — concepts */}
        <div className="lg:col-span-7">
          {!generated ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-line-strong bg-bone p-12 text-center">
              <Sparkles className="size-8 text-smoke" />
              <div className="text-[18px] font-semibold">
                Click &ldquo;Generate 3 concepts&rdquo; on the left.
              </div>
              <p className="max-w-md text-[13.5px] text-smoke">
                We&rsquo;ll give you one concept that doubles down on what
                they&rsquo;re already running, one that hits an angle
                they&rsquo;ve never tested, and one that upgrades their
                testimonial format. Full scripts, not outlines.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between rounded-2xl border border-line-strong bg-paper p-3">
                <div className="flex items-center gap-2">
                  <StepNumber n={3} />
                  <div className="text-[13px] font-medium">
                    3 concepts, ranked by fit
                  </div>
                </div>
                <span className="mono text-[10px] text-smoke">
                  click any to expand full script
                </span>
              </div>
              {concepts.map((c, i) => (
                <ConceptCard key={i} concept={c} index={i + 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StepNumber({ n }: { n: number }) {
  return (
    <span className="mono inline-flex size-5 items-center justify-center rounded-full bg-ink text-[10px] text-paper">
      {n}
    </span>
  );
}

function BriefQualityBanner({ quality }: { quality: BriefQuality }) {
  if (quality === "full") {
    return (
      <div className="mt-3 flex items-start gap-2 rounded-lg border border-good/40 bg-good/5 p-2.5 text-[12px] text-good">
        <Check className="mt-0.5 size-3.5 shrink-0" />
        <div>
          <span className="font-medium">Complete brief detected.</span>{" "}
          <span className="text-ash">
            We&rsquo;ll honor the deliverables, constraints, and usage terms you
            pasted.
          </span>
        </div>
      </div>
    );
  }
  if (quality === "partial") {
    return (
      <div className="mt-3 flex items-start gap-2 rounded-lg border border-warn/40 bg-warn/5 p-2.5 text-[12px]">
        <Info className="mt-0.5 size-3.5 shrink-0 text-warn" />
        <div>
          <span className="font-medium text-warn">
            Brief is partial.
          </span>{" "}
          <span className="text-ash">
            We&rsquo;ll assume industry-standard deliverables (30s master + 2
            cutdowns, 90-day usage, 1 market) and note what we filled in. Edit
            above to tighten.
          </span>
        </div>
      </div>
    );
  }
  if (quality === "open-ended") {
    return (
      <div className="mt-3 flex items-start gap-2 rounded-lg border border-accent/40 bg-accent-soft/50 p-2.5 text-[12px]">
        <HelpCircle className="mt-0.5 size-3.5 shrink-0 text-accent" />
        <div>
          <span className="font-medium text-accent">
            They asked for your ideas.
          </span>{" "}
          <span className="text-ash">
            Perfect — this is where you pitch *your* take. We&rsquo;ll
            generate 3 different creative directions tuned to their brand
            voice. Pick the one that fits, then propose it back.
          </span>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-3 flex items-start gap-2 rounded-lg border border-hot/30 bg-hot/5 p-2.5 text-[12px]">
      <HelpCircle className="mt-0.5 size-3.5 shrink-0 text-hot" />
      <div>
        <span className="font-medium text-hot">Very little to work with.</span>{" "}
        <span className="text-ash">
          That&rsquo;s fine — we&rsquo;ll generate based on the brand&rsquo;s
          ads alone, then flag what you should ask the brand to clarify
          (timeline, deliverables, usage) before signing.
        </span>
      </div>
    </div>
  );
}

function ConceptCard({ concept, index }: { concept: Concept; index: number }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(index === 1);

  const isGap = concept.kind === "gap";
  const fullText = [
    `CONCEPT ${index}: ${concept.title.toUpperCase()}`,
    "",
    "HOOK",
    concept.hook,
    ...concept.hookAlts.map((h) => `  alt — ${h}`),
    "",
    "MECHANISM",
    concept.mechanism,
    "",
    "FULL SCRIPT",
    ...concept.fullScript.flatMap((s) => [
      `[${s.timecode}]`,
      s.line,
      s.direction ? `  (${s.direction})` : "",
    ]),
    "",
    "SHOT LIST",
    ...concept.shotList.map((s) => `${s.n}. ${s.shot}`),
    "",
    "WHY THIS CONCEPT",
    concept.why,
  ]
    .filter(Boolean)
    .join("\n");

  const avgFit = Math.round(
    (concept.fit.brandVoice + concept.fit.brief + concept.fit.creatorStyle) / 3,
  );

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border bg-paper",
        isGap ? "border-accent/40" : "border-good/40",
      )}
    >
      {/* Header — always visible */}
      <div
        className={cn(
          "flex items-center gap-3 p-4",
          isGap ? "bg-accent-soft/30" : "bg-good/5",
        )}
      >
        <span
          className={cn(
            "mono inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider",
            isGap ? "bg-accent text-accent-ink" : "bg-good text-paper",
          )}
        >
          {isGap ? (
            <Zap className="size-2.5" />
          ) : (
            <TrendingUp className="size-2.5" />
          )}
          {isGap ? "Gap" : "Amplifier"}
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-semibold leading-tight">
            Concept {index} · {concept.title}
          </div>
          <div className="mono mt-0.5 text-[10.5px] text-smoke">
            {isGap
              ? "An angle they haven't tested"
              : "Sharper take on what they're already buying"}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex size-11 flex-col items-center justify-center rounded-xl bg-paper">
            <div className="text-[18px] font-semibold leading-none">
              {avgFit}
            </div>
            <div className="mono mt-0.5 text-[8px] uppercase tracking-wider text-smoke">
              fit
            </div>
          </div>
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(fullText);
              setCopied(true);
              setTimeout(() => setCopied(false), 1400);
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px]",
              copied
                ? "border-good text-good"
                : "border-line-strong bg-paper hover:border-ink",
            )}
          >
            {copied ? (
              <Check className="size-3" />
            ) : (
              <Copy className="size-3" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {/* Fit bars */}
      <div className="grid grid-cols-3 gap-px border-y border-line bg-line-strong">
        <FitBar label="Brand voice" value={concept.fit.brandVoice} />
        <FitBar label="Brief match" value={concept.fit.brief} />
        <FitBar label="Your style" value={concept.fit.creatorStyle} />
      </div>

      {/* Hook teaser — always visible */}
      <div className="flex items-start gap-3 px-4 py-3">
        <div className="mono shrink-0 text-[10px] uppercase tracking-wider text-smoke">
          Opens with
        </div>
        <div className="flex-1 text-[14.5px] italic">{concept.hook}</div>
      </div>

      {expanded ? (
        <div className="flex flex-col gap-6 border-t border-line p-5">
          {/* Alt hooks */}
          <section>
            <Kicker>Alternate hooks</Kicker>
            <ul className="mt-2 flex flex-col gap-1 text-[13px] text-ash">
              {concept.hookAlts.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mono mt-0.5 size-1 rounded-full bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Mechanism */}
          <section>
            <Kicker>Tangible mechanism</Kicker>
            <div className="mt-2 rounded-xl bg-bone p-3 text-[14px] italic">
              {concept.mechanism}
            </div>
          </section>

          {/* FULL script */}
          <section>
            <Kicker>Full script (read this on camera)</Kicker>
            <div className="mt-2 flex flex-col gap-3 rounded-xl border border-line-strong bg-bone p-4">
              {concept.fullScript.map((s, i) => (
                <div key={i} className="flex gap-3">
                  <div className="mono w-20 shrink-0 text-[10.5px] text-smoke">
                    {s.timecode}
                  </div>
                  <div className="flex-1">
                    <div className="text-[14px] leading-relaxed">
                      &ldquo;{s.line}&rdquo;
                    </div>
                    {s.direction ? (
                      <div className="mono mt-1 text-[10.5px] italic text-smoke">
                        {s.direction}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Shot list */}
          <section>
            <Kicker>Shot list</Kicker>
            <ol className="mt-2 flex flex-col divide-y divide-line rounded-xl border border-line-strong bg-bone">
              {concept.shotList.map((s) => (
                <li
                  key={s.n}
                  className="flex items-center gap-3 px-3 py-2.5 text-[13.5px]"
                >
                  <span className="mono w-5 text-smoke">{s.n}</span>
                  <span>{s.shot}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Why */}
          <section>
            <Kicker>Why this concept will land</Kicker>
            <p className="mt-2 text-[13.5px] text-ash">{concept.why}</p>
          </section>

          <div className="flex gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink">
              <Download className="size-3.5" /> Export as treatment PDF
            </button>
            <Link
              href="/inbox"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[13px] hover:border-ink"
            >
              Send to brand <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      ) : null}

      <button
        onClick={() => setExpanded((e) => !e)}
        className="mono flex w-full items-center justify-center gap-1.5 border-t border-line bg-bone py-2.5 text-[10.5px] uppercase tracking-wider text-smoke hover:text-ink"
      >
        {expanded ? (
          <>
            <FileText className="size-3" /> collapse
          </>
        ) : (
          <>
            <FileText className="size-3" /> show full script
          </>
        )}
      </button>
    </div>
  );
}

function FitBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col gap-1.5 bg-paper p-3">
      <div className="mono text-[9.5px] uppercase tracking-wider text-smoke">
        {label}
      </div>
      <div className="flex items-center gap-2">
        <div className="text-[16px] font-semibold leading-none">{value}</div>
        <StrengthBar value={value} className="flex-1" />
      </div>
    </div>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="mono text-[10px] uppercase tracking-wider text-smoke">
      {children}
    </div>
  );
}
