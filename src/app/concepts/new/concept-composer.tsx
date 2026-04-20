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
import { conceptsFromBrief, type Concept } from "@/lib/mock-concepts";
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
} from "lucide-react";

const DEFAULT_BRIEF = `Campaign: 30s TikTok + 2x 15s cutdowns.
Product: flagship SKU.
Deliverables: 1 vertical master (9:16), 2 cutdowns, raw B-roll, 1 static.
Constraints: no competitor mentions, must include the word "method", brand voice is confident and specific.
Timeline: 10 business days.
Usage: 90 days paid, all placements, 1 market.`;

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
      <div className="flex items-center gap-3">
        <span className="chip">
          <FileText className="size-3" /> Concepts
        </span>
        <span className="mono text-[10px] text-smoke">
          Post-pitch · brief-to-script grounded in their winning ads
        </span>
      </div>
      <h1 className="display mt-3 text-5xl md:text-6xl leading-[0.95]">
        Landed the deal?
        <br />
        <span className="italic">Outwrite the room.</span>
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-ash">
        Paste the brief, pick the brand. Stardust generates 3 concept variations
        grounded in what&rsquo;s already working for them plus what the niche is
        converting on — one of the concepts doubles down on a proven pattern,
        one hits an untested angle, one upgrades their preferred archetype.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Left: brief input */}
        <div className="lg:col-span-5">
          <div className="sticky top-20 flex flex-col gap-5">
            <div className="rounded-3xl border border-line-strong bg-bone p-5">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                1. Campaign context
              </div>
              <select
                value={brandId}
                onChange={(e) => {
                  setBrandId(e.target.value);
                  setGenerated(false);
                }}
                className="mt-2 w-full rounded-xl border border-line-strong bg-paper px-3.5 py-2.5 text-[14px] outline-none focus:border-ink"
              >
                {BRANDS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} — {NICHE_META[b.niche].label}
                  </option>
                ))}
              </select>

              <div className="mt-4 flex items-center gap-2">
                <div
                  className="flex size-10 items-center justify-center rounded-lg"
                  style={{ background: brand.logoTint }}
                >
                  <span className="mono text-[11px] font-bold text-paper mix-blend-screen">
                    {brand.initials}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold">{brand.name}</div>
                  <div className="mono text-[10px] text-smoke">
                    {brand.voice}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-line-strong bg-bone p-5">
              <div className="flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  2. Brief
                </div>
                <button
                  onClick={() => setBrief(DEFAULT_BRIEF)}
                  className="mono text-[10px] text-smoke hover:text-ink"
                >
                  reset
                </button>
              </div>
              <textarea
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  setGenerated(false);
                }}
                className="scroll-thin mt-2 min-h-[220px] w-full resize-y rounded-xl border border-line-strong bg-paper p-3 text-[13.5px] leading-relaxed outline-none focus:border-ink"
              />
            </div>

            <div className="rounded-3xl border border-line-strong bg-paper p-5">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                3. Intelligence feeding this
              </div>
              <div className="mt-3 flex items-center gap-2 text-[12px]">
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

            <button
              onClick={() => setGenerated(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
            >
              <Wand2 className="size-4" />
              {generated ? "Regenerate concepts" : "Generate 3 concepts"}
            </button>

            {generated ? (
              <div className="mono text-center text-[10px] text-smoke">
                Use the fit score on each concept to pick the one that best
                matches the brief.
              </div>
            ) : null}
          </div>
        </div>

        {/* Right: concepts */}
        <div className="lg:col-span-7">
          {!generated ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-line-strong bg-bone p-12 text-center">
              <Sparkles className="size-8 text-smoke" />
              <div className="display text-3xl">
                Click <span className="italic">generate</span>.
              </div>
              <p className="max-w-md text-[14px] text-smoke">
                Three concept variations grounded in {brand.name}&rsquo;s actual
                ads plus what&rsquo;s winning in{" "}
                {NICHE_META[brand.niche].label.toLowerCase()} right now. One
                amplifier, one gap, one archetype upgrade.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {concepts.map((c, i) => (
                <ConceptCard key={i} concept={c} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ConceptCard({ concept }: { concept: Concept }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(true);

  const isGap = concept.kind === "gap";
  const fullText = [
    concept.title,
    "",
    "HOOK",
    concept.hook,
    ...concept.hookAlts.map((h) => `  alt — ${h}`),
    "",
    "MECHANISM",
    concept.mechanism,
    "",
    "SHOT LIST",
    ...concept.shotList.map((s) => `${s.n}. ${s.shot}`),
    "",
    "SCRIPT SKELETON",
    concept.scriptSnippet,
    "",
    "WHY THIS CONCEPT",
    concept.why,
  ].join("\n");

  const avgFit = Math.round(
    (concept.fit.brandVoice + concept.fit.brief + concept.fit.creatorStyle) / 3,
  );

  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border bg-paper",
        isGap ? "border-accent/40" : "border-good/40",
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "flex items-center gap-3 border-b p-5",
          isGap ? "border-accent/30 bg-accent-soft/30" : "border-good/30 bg-good/5",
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
        <div className="display text-2xl leading-tight flex-1">
          {concept.title}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex size-12 flex-col items-center justify-center rounded-xl bg-paper">
            <div className="display text-xl leading-none">{avgFit}</div>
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
                : "border-line-strong hover:border-ink",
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
      <div className="grid grid-cols-3 gap-px border-b border-line bg-line-strong">
        <FitBar label="Brand voice" value={concept.fit.brandVoice} />
        <FitBar label="Brief match" value={concept.fit.brief} />
        <FitBar label="Your style" value={concept.fit.creatorStyle} />
      </div>

      {expanded ? (
        <div className="flex flex-col gap-6 p-6">
          {/* Hook */}
          <section>
            <Kicker>Hook</Kicker>
            <div className="display mt-2 text-2xl leading-tight">
              {concept.hook}
            </div>
            <ul className="mt-2 flex flex-col gap-1 text-[13px] text-smoke">
              {concept.hookAlts.map((h, i) => (
                <li key={i}>— {h}</li>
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

          {/* Shot list */}
          <section>
            <Kicker>Shot list</Kicker>
            <ol className="mt-2 flex flex-col divide-y divide-line rounded-xl border border-line-strong bg-bone">
              {concept.shotList.map((s) => (
                <li
                  key={s.n}
                  className="flex items-center gap-3 px-3 py-2.5 text-[14px]"
                >
                  <span className="mono w-5 text-smoke">{s.n}</span>
                  <span>{s.shot}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Script */}
          <section>
            <Kicker>Script skeleton</Kicker>
            <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-bone p-4 font-sans text-[13.5px] leading-relaxed">
              {concept.scriptSnippet}
            </pre>
          </section>

          {/* Why */}
          <section>
            <Kicker>Why this concept</Kicker>
            <p className="mt-2 text-[14px] text-ash">{concept.why}</p>
          </section>

          <div className="flex gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink">
              <Download className="size-3.5" /> Export treatment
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
        className="mono w-full border-t border-line bg-bone py-2 text-[10.5px] uppercase tracking-wider text-smoke hover:text-ink"
      >
        {expanded ? "Collapse" : "Expand"}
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
        <div className="display text-xl leading-none">{value}</div>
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
