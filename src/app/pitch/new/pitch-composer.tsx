"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  BRANDS,
  analyzeBrand,
  anglesForBrand,
  adsForBrand,
  brandById,
  type Brand,
  type PitchAngle,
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
  Mail,
  Camera,
  Hash,
  Zap,
  TrendingUp,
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
  const parsedAngle = Number(
    params?.get("angle") ?? params?.get("gap") ?? 0,
  );

  const [brandId, setBrandId] = useState(initialBrand);
  const [angleIdx, setAngleIdx] = useState<number>(
    Number.isFinite(parsedAngle) ? parsedAngle : 0,
  );
  const [channel, setChannel] = useState<Channel>("email");
  const creator = CREATORS[0];

  const brand = brandById(brandId) ?? BRANDS[0];
  const pattern = analyzeBrand(brand);
  const angles = anglesForBrand(brand);
  const ads = adsForBrand(brand);
  const angle = angles[angleIdx] ?? angles[0];

  if (!angle) {
    return (
      <div className="mx-auto w-full max-w-[900px] px-6 py-20 text-center">
        <div className="display text-4xl">
          No pitch ideas for this brand yet.
        </div>
        <p className="mt-3 text-smoke">
          Pick a different brand with more signal.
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
                setAngleIdx(0);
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

          <AngleCard angle={angle} idx={angleIdx} total={angles.length} />

          <div className="flex flex-wrap gap-1.5">
            {angles.map((a, i) => (
              <button
                key={i}
                onClick={() => setAngleIdx(i)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px]",
                  i === angleIdx
                    ? a.kind === "gap"
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-good bg-good text-paper"
                    : "border-line-strong hover:border-ink",
                )}
              >
                {a.kind === "gap" ? (
                  <Zap className="size-2.5" />
                ) : (
                  <TrendingUp className="size-2.5" />
                )}
                idea {i + 1}
              </button>
            ))}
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
                <>
                  {" "}
                  · {pattern.copyBlocksOveruse.join(" + ")} on repeat
                </>
              ) : null}
              .
            </div>
          </div>
        </div>
      </aside>

      <div className="lg:col-span-8">
        {/* key remounts DraftArea whenever brand/angle/channel changes so its
            internal state resets without any setState-in-effect pattern */}
        <DraftArea
          key={`${brandId}-${angleIdx}-${channel}`}
          brand={brand}
          angle={angle}
          creator={creator}
          channel={channel}
          setChannel={setChannel}
        />
      </div>
    </div>
  );
}

function AngleCard({
  angle,
  idx,
  total,
}: {
  angle: PitchAngle;
  idx: number;
  total: number;
}) {
  const isGap = angle.kind === "gap";
  return (
    <div
      className={cn(
        "rounded-3xl border p-5",
        isGap
          ? "border-accent/40 bg-accent-soft/30"
          : "border-good/40 bg-good/5",
      )}
    >
      <div className="flex items-center gap-2">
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
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          Idea {idx + 1} of {total}
        </div>
      </div>
      <div className="display mt-2 text-2xl">{angle.title}</div>
      <div className="mt-2 text-[13px] text-ash">{angle.why}</div>
      <div className="mt-3 rounded-xl bg-paper p-3 text-[13px] italic">
        {angle.concept}
      </div>
    </div>
  );
}

function DraftArea({
  brand,
  angle,
  creator,
  channel,
  setChannel,
}: {
  brand: Brand;
  angle: PitchAngle;
  creator: Creator;
  channel: Channel;
  setChannel: (c: Channel) => void;
}) {
  const generated = useMemo(
    () => mockPitch({ brand, gap: angle, creator, channel }),
    [brand, angle, creator, channel],
  );

  const [streamedChars, setStreamedChars] = useState(0);
  const [streaming, setStreaming] = useState(true);
  const [editedPitch, setEditedPitch] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pace, setPace] = useState<Pace>("drip");
  const [scheduledAt, setScheduledAt] = useState<string>("");

  // drive streaming via an interval — setState happens in the callback, not
  // synchronously in the effect body.
  useEffect(() => {
    if (!streaming) return;
    const target = generated.length;
    const step = Math.max(4, Math.round(target / 90));
    const id = window.setInterval(() => {
      setStreamedChars((c) => {
        const next = Math.min(c + step, target);
        if (next >= target) {
          window.clearInterval(id);
          setStreaming(false);
        }
        return next;
      });
    }, 18);
    return () => window.clearInterval(id);
  }, [streaming, generated.length]);

  const pitch = editedPitch ?? generated;
  const fit = scorePitchFit({ pitch, brand, gap: angle, creator });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[30px]">
          New pitch
        </h1>
        <p className="text-[14px] text-ash">
          Pick a brand and an angle on the left. The draft auto-writes on the
          right. Edit what you want, check the fit score, send (or schedule).
        </p>
      </div>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
        {[
          { n: 1, label: "Brand picked", done: true },
          { n: 2, label: "Angle picked", done: true },
          { n: 3, label: "Review draft", active: true },
          { n: 4, label: "Send" },
        ].map((s, i, arr) => (
          <li
            key={s.n}
            className={cn(
              "flex items-center gap-1.5",
              s.active ? "text-ink" : s.done ? "text-good" : "text-smoke",
            )}
          >
            <span
              className={cn(
                "mono inline-flex size-5 items-center justify-center rounded-full border text-[10px]",
                s.active
                  ? "border-ink bg-ink text-paper"
                  : s.done
                  ? "border-good bg-good text-paper"
                  : "border-line-strong",
              )}
            >
              {s.done ? "✓" : s.n}
            </span>
            <span className={cn(s.active && "font-medium")}>{s.label}</span>
            {i < arr.length - 1 ? <span className="mx-1 text-smoke">→</span> : null}
          </li>
        ))}
      </ol>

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

      <div className="mt-2 overflow-hidden rounded-3xl border border-line-strong bg-paper">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            {streaming ? (
              <span className="chip chip-accent">
                <span className="blink">●</span> drafting
              </span>
            ) : (
              <span className="chip">
                <CheckCircle2 className="size-3 text-good" /> draft ready
              </span>
            )}
          </div>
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
        {streaming ? (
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

      {/* Send pacing */}
      <SendPacing pace={pace} setPace={setPace} scheduledAt={scheduledAt} setScheduledAt={setScheduledAt} />

      <div className="flex flex-wrap items-center gap-3">
        <button
          disabled={sent}
          onClick={() => setSent(true)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-[14px] font-medium",
            sent
              ? "bg-good text-paper"
              : fit.verdict === "blocked"
              ? "bg-hot text-paper hover:opacity-90"
              : "bg-ink text-paper hover:bg-accent hover:text-accent-ink",
          )}
        >
          {sent ? (
            <>
              <CheckCircle2 className="size-4" />{" "}
              {pace === "now"
                ? `Sent to ${brand.contacts[0].name.split(" ")[0]}`
                : `Queued — ${pace === "drip" ? "dripping over 3 days" : "scheduled"}`}
            </>
          ) : fit.verdict === "blocked" ? (
            <>
              <AlertTriangle className="size-4" /> Send anyway · score {fit.score}
            </>
          ) : (
            <>
              <Send className="size-4" />
              {pace === "now" ? " Send pitch" : " Queue pitch"}
            </>
          )}
        </button>
        <button
          onClick={() => {
            setEditedPitch(null);
            setStreamedChars(0);
            setStreaming(true);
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
    </div>
  );
}

type Pace = "now" | "drip" | "schedule";

function SendPacing({
  pace,
  setPace,
  scheduledAt,
  setScheduledAt,
}: {
  pace: Pace;
  setPace: (p: Pace) => void;
  scheduledAt: string;
  setScheduledAt: (s: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-line-strong bg-paper p-4">
      <div className="mono mb-2 text-[10px] uppercase tracking-wider text-smoke">
        Send pacing
      </div>
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "now" as const, label: "Send now", note: "Instant" },
            { id: "drip" as const, label: "Drip", note: "Spaced over 3 days · best for deliverability" },
            { id: "schedule" as const, label: "Schedule", note: "Pick a send time" },
          ]
        ).map(({ id, label, note }) => (
          <button
            key={id}
            onClick={() => setPace(id)}
            className={cn(
              "flex flex-col items-start gap-0.5 rounded-xl border px-3 py-2 text-left text-[12.5px]",
              pace === id
                ? "border-ink bg-ink text-paper"
                : "border-line-strong hover:border-ink",
            )}
          >
            <span className="font-medium">{label}</span>
            <span
              className={cn(
                "mono text-[10px]",
                pace === id ? "text-paper/70" : "text-smoke",
              )}
            >
              {note}
            </span>
          </button>
        ))}
      </div>
      {pace === "schedule" ? (
        <div className="mt-3 flex items-center gap-2 text-[12.5px]">
          <span className="mono text-[10px] uppercase tracking-wider text-smoke">
            Send at
          </span>
          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            className="rounded-lg border border-line-strong bg-paper px-2 py-1 outline-none focus:border-ink"
          />
        </div>
      ) : null}
    </div>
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
    verdict === "green"
      ? Shield
      : verdict === "warning"
      ? AlertTriangle
      : Shield;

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
