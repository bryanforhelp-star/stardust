"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  BRANDS,
  analyzeBrand,
  gapsForBrand,
  adsForBrand,
  brandById,
  type Brand,
  type Gap,
} from "@/lib/fixtures/brands";
import { CREATORS } from "@/lib/fixtures/creators";
import { mockPitch, scorePitchFit, type Channel } from "@/lib/mock-ai";
import type { Creator } from "@/lib/types";
import { NICHE_META } from "@/lib/fixtures/niches";
import { Thumb } from "@/components/thumb";
import { StrengthBar } from "@/components/strength-bar";
import { cn } from "@/lib/cn";
import {
  Wand2,
  Send,
  Sparkles,
  Mail,
  Camera,
  Hash,
  Zap,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";

const CHANNELS: { id: Channel; label: string; icon: typeof Mail }[] = [
  { id: "email", label: "Email", icon: Mail },
  { id: "instagram", label: "Instagram DM", icon: Camera },
  { id: "tiktok", label: "TikTok DM", icon: Hash },
];

export function PitchComposer() {
  const params = useSearchParams();
  const initialBrand = params?.get("brand") ?? BRANDS[0].id;
  const initialGap = Number(params?.get("gap") ?? 0);

  const [brandId, setBrandId] = useState(initialBrand);
  const [gapIdx, setGapIdx] = useState<number>(
    Number.isFinite(initialGap) ? initialGap : 0,
  );
  const [channel, setChannel] = useState<Channel>("email");
  const creator = CREATORS[0];

  const brand = brandById(brandId) ?? BRANDS[0];
  const pattern = analyzeBrand(brand);
  const gaps = gapsForBrand(brand);
  const ads = adsForBrand(brand);
  const gap = gaps[gapIdx] ?? gaps[0];

  if (!gap) {
    return (
      <div className="mx-auto w-full max-w-[900px] px-6 py-20 text-center">
        <div className="display text-4xl">No gaps available for this brand.</div>
        <p className="mt-3 text-smoke">
          Pick a different brand with open angles.
        </p>
        <Link
          href="/brands"
          className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-[13px] text-paper hover:bg-accent hover:text-accent-ink"
        >
          Back to brands
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-6 py-10 lg:grid-cols-12">
      {/* Left: brand intel + gap context */}
      <aside className="lg:col-span-4">
        <div className="sticky top-20 flex flex-col gap-5">
          <div className="rounded-3xl border border-line-strong bg-bone p-5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Pitching
            </div>
            <select
              value={brandId}
              onChange={(e) => {
                setBrandId(e.target.value);
                setGapIdx(0);
              }}
              className="mt-2 w-full rounded-xl border border-line-strong bg-paper px-3.5 py-2.5 text-[14px] outline-none focus:border-ink"
            >
              {BRANDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} — {NICHE_META[b.niche].label}
                </option>
              ))}
            </select>

            <div className="mt-4 flex items-start gap-3">
              <div
                className="flex size-12 shrink-0 items-center justify-center rounded-xl"
                style={{ background: brand.logoTint }}
              >
                <span className="mono text-[11px] font-bold text-paper mix-blend-screen">
                  {brand.initials}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-semibold">{brand.name}</div>
                <div className="mono text-[10px] text-smoke">
                  {brand.domain} · {brand.budgetTier}
                </div>
                <div className="mono mt-1 text-[10px] text-smoke">
                  ${(brand.rateRangeMin / 1000).toFixed(1)}–$
                  {(brand.rateRangeMax / 1000).toFixed(1)}K typical
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                Contact
              </div>
              <div className="mt-1 rounded-xl bg-paper p-3">
                <div className="text-[13px] font-semibold">
                  {brand.contacts[0].name}
                </div>
                <div className="mono text-[10px] text-smoke">
                  {brand.contacts[0].title}
                </div>
                <div className="mono mt-1 break-all text-[12px]">
                  {brand.contacts[0].email}
                </div>
                <div className="mono mt-1 text-[10px] text-smoke">
                  {brand.contacts[0].confidence}% confidence ·{" "}
                  {brand.contacts[0].source.replace("-", " ")}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-accent/40 bg-accent-soft/30 p-5">
            <div className="flex items-center gap-2">
              <Zap className="size-3.5 text-accent" />
              <div className="mono text-[10px] uppercase tracking-wider text-accent">
                Your angle · gap {gapIdx + 1} of {gaps.length}
              </div>
            </div>
            <div className="display mt-2 text-2xl">{gap.title}</div>
            <div className="mt-2 text-[13px] text-ash">{gap.why}</div>
            <div className="mt-3 rounded-xl bg-paper p-3 text-[13px] italic">
              {gap.concept}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {gaps.map((_g, i) => (
                <button
                  key={i}
                  onClick={() => setGapIdx(i)}
                  className={cn("chip", i === gapIdx ? "chip-accent" : "")}
                >
                  gap {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-line-strong bg-paper p-5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Their recent work
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {ads.slice(0, 3).map((a) => (
                <Thumb
                  key={a.id}
                  tint={a.thumbTint}
                  frames={a.frames}
                  ratio="9/16"
                />
              ))}
            </div>
            <div className="mt-3 text-[12.5px]">
              <span className="font-semibold capitalize">
                {pattern.dominantHook.replace("-", " ")}
              </span>{" "}
              hooks dominate
              {pattern.copyBlocksOveruse.length ? (
                <> · {pattern.copyBlocksOveruse.join(" + ")} on repeat</>
              ) : null}
              .
            </div>
          </div>
        </div>
      </aside>

      {/* Right: draft */}
      <div className="lg:col-span-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="chip">
              <Sparkles className="size-3" /> AI pitch composer
            </span>
            <span className="mono text-[10px] text-smoke">
              Grounded in a gap they haven&rsquo;t tested · fit-scored before send
            </span>
          </div>
          <h1 className="display text-4xl md:text-5xl leading-[0.95]">
            A pitch that did the <span className="italic">homework.</span>
          </h1>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="mono text-[10px] uppercase tracking-wider text-smoke">
              Channel
            </span>
            {CHANNELS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setChannel(id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px]",
                  channel === id
                    ? "border-ink bg-ink text-paper"
                    : "border-line-strong hover:border-ink",
                )}
              >
                <Icon className="size-3.5" />
                {label}
              </button>
            ))}
          </div>

          <DraftArea
            key={`${brand.id}-${gapIdx}-${channel}`}
            brand={brand}
            gap={gap}
            creator={creator}
            channel={channel}
          />
        </div>
      </div>
    </div>
  );
}

function DraftArea({
  brand,
  gap,
  creator,
  channel,
}: {
  brand: Brand;
  gap: Gap;
  creator: Creator;
  channel: Channel;
}) {
  const generated = useMemo(
    () => mockPitch({ brand, gap, creator, channel }),
    [brand, gap, creator, channel],
  );

  const [editedPitch, setEditedPitch] = useState<string | null>(null);
  const [streamedChars, setStreamedChars] = useState(0);
  const [done, setDone] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const streamRef = useRef<number | null>(null);

  const pitch = editedPitch ?? generated;
  const fit = useMemo(
    () => scorePitchFit({ pitch, brand, gap, creator }),
    [pitch, brand, gap, creator],
  );

  useEffect(() => {
    const target = generated.length;
    const id = window.setInterval(() => {
      setStreamedChars((c) => {
        const next = c + Math.max(4, Math.round(target / 100));
        if (next >= target) {
          window.clearInterval(id);
          setDone(true);
          return target;
        }
        return next;
      });
    }, 18);
    streamRef.current = id;
    return () => window.clearInterval(id);
    // this effect is keyed to the DraftArea instance (via parent key) so it only runs on mount
  }, [generated]);

  return (
    <>
      <div className="mt-2 overflow-hidden rounded-3xl border border-line-strong bg-paper">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          {done ? (
            <span className="chip">
              <CheckCircle2 className="size-3 text-good" /> draft ready
            </span>
          ) : (
            <span className="chip chip-accent">
              <span className="blink">●</span> drafting
            </span>
          )}
          <div className="mono ml-auto text-[10px] text-smoke">
            {pitch.length} chars
          </div>
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(pitch);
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
            {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        {!done ? (
          <pre className="scroll-thin min-h-[46vh] overflow-auto whitespace-pre-wrap bg-bone p-6 font-sans text-[14.5px] leading-relaxed">
            {generated.slice(0, streamedChars)}
            <span className="blink text-accent">▌</span>
          </pre>
        ) : (
          <textarea
            value={pitch}
            onChange={(e) => setEditedPitch(e.target.value)}
            className="scroll-thin min-h-[46vh] w-full resize-y bg-bone p-6 font-sans text-[14.5px] leading-relaxed outline-none"
          />
        )}
      </div>

      <FitPanel fit={fit} />

      <div className="flex flex-wrap items-center gap-3">
        <button
          disabled={fit.verdict === "blocked" || sent}
          onClick={() => setSent(true)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-[14px] font-medium",
            sent
              ? "bg-good text-paper"
              : fit.verdict === "blocked"
              ? "cursor-not-allowed bg-line-strong text-smoke"
              : "bg-ink text-paper hover:bg-accent hover:text-accent-ink",
          )}
        >
          {sent ? (
            <>
              <CheckCircle2 className="size-4" /> Sent to{" "}
              {brand.contacts[0].name.split(" ")[0]}
            </>
          ) : fit.verdict === "blocked" ? (
            <>
              <Shield className="size-4" /> Blocked · score too low
            </>
          ) : (
            <>
              <Send className="size-4" /> Send pitch
            </>
          )}
        </button>
        <button
          onClick={() => {
            setEditedPitch(null);
            setStreamedChars(0);
            setDone(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2.5 text-[13px] hover:border-ink"
        >
          <Wand2 className="size-3.5" /> Regenerate
        </button>
        <Link
          href={`/brands/${brand.id}`}
          className="mono text-[11px] text-smoke hover:text-ink"
        >
          see full brand intel →
        </Link>
      </div>
    </>
  );
}

function FitPanel({ fit }: { fit: ReturnType<typeof scorePitchFit> }) {
  const { score, reasons, verdict } = fit;
  const tone =
    verdict === "green"
      ? "border-good bg-good/10 text-good"
      : verdict === "warning"
      ? "border-warn bg-warn/10 text-warn"
      : "border-hot bg-hot/10 text-hot";

  const Icon =
    verdict === "green" ? Shield : verdict === "warning" ? AlertTriangle : Shield;

  return (
    <div
      className={`overflow-hidden rounded-3xl border bg-paper ${tone.split(" ")[0]}`}
    >
      <div className={`flex items-center gap-3 border-b px-4 py-3 ${tone}`}>
        <Icon className="size-4" />
        <div className="mono text-[11px] uppercase tracking-wider">
          Pitch-fit score
        </div>
        <span className="mono ml-auto text-[11px]">
          {verdict === "green"
            ? "Ready to send"
            : verdict === "warning"
            ? "Could be stronger"
            : "Blocked — fix before send"}
        </span>
      </div>
      <div className="flex items-center gap-6 p-5">
        <div className="flex size-24 shrink-0 flex-col items-center justify-center rounded-2xl bg-bone">
          <div className="display text-4xl leading-none">{score}</div>
          <div className="mono mt-1 text-[9px] uppercase tracking-wider text-smoke">
            of 100
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <StrengthBar value={score} />
          <div className="flex flex-col gap-1.5">
            {reasons.map((r, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-[12.5px]"
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      r.good ? "bg-good" : "bg-hot",
                    )}
                  />
                  {r.label}
                </span>
                <span
                  className={cn(
                    "mono text-[10.5px]",
                    r.good ? "text-good" : "text-hot",
                  )}
                >
                  {r.delta > 0 ? `+${r.delta}` : r.delta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
