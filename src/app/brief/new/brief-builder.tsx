"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ADS, byId } from "@/lib/fixtures/ads";
import { CREATORS, creatorById } from "@/lib/fixtures/creators";
import { Thumb } from "@/components/thumb";
import { mockBrief, type BriefDraft } from "@/lib/mock-ai";
import { NICHE_META } from "@/lib/fixtures/niches";
import { ArrowRight, Sparkles, Wand2, Copy, Check } from "lucide-react";
import { cn } from "@/lib/cn";

export function BriefBuilder() {
  const params = useSearchParams();
  const [adId, setAdId] = useState<string>(params?.get("ref") ?? ADS[0].id);
  const [creatorId, setCreatorId] = useState<string>(
    params?.get("creator") ?? CREATORS[0].id,
  );
  const [product, setProduct] = useState<string>("");
  const [draft, setDraft] = useState<BriefDraft | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [streamedChars, setStreamedChars] = useState(0);

  const ad = byId(adId)!;
  const creator = creatorById(creatorId)!;

  const effectiveProduct = product || `${ad.brand} flagship product`;

  const finalDraft = useMemo(
    () => (ad && creator ? mockBrief(ad, creator, effectiveProduct) : null),
    [ad, creator, effectiveProduct],
  );

  const fullText = useMemo(() => {
    if (!finalDraft) return "";
    return [
      finalDraft.title,
      finalDraft.angle,
      ...finalDraft.hookOptions,
      finalDraft.scriptDirection,
      ...finalDraft.shotList.map((s) => `${s.n}. ${s.shot}`),
      ...finalDraft.deliverables,
      finalDraft.cta,
    ].join("\n");
  }, [finalDraft]);

  const streamRef = useRef<number | null>(null);
  useEffect(() => {
    if (!streaming) return;
    const target = fullText.length;
    if (streamRef.current) window.clearInterval(streamRef.current);
    const id = window.setInterval(() => {
      setStreamedChars((c) => {
        const next = c + Math.max(3, Math.round(target / 80));
        if (next >= target) {
          window.clearInterval(id);
          setStreaming(false);
          setDraft(finalDraft);
          return target;
        }
        return next;
      });
    }, 22);
    streamRef.current = id;
    return () => window.clearInterval(id);
  }, [streaming, fullText, finalDraft]);

  function onGenerate() {
    setDraft(null);
    setStreamedChars(0);
    setStreaming(true);
  }

  return (
    <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-6 py-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3">
          <span className="chip">
            <Sparkles className="size-3" /> AI brief builder
          </span>
          <span className="mono text-[10px] text-smoke">
            3 inputs · 12s to a full brief
          </span>
        </div>
        <h1 className="display mt-3 text-5xl md:text-6xl">
          From winning ad
          <br />
          to signed brief.
        </h1>
        <p className="mt-4 text-[16px] text-ash">
          Point at an ad that&rsquo;s working, pick a creator, name your product.
          Stardust drafts the angle, hooks, script direction, shot list, and
          deliverables in the voice of the creator you picked.
        </p>

        <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-line-strong bg-bone p-5">
          <Picker
            label="1. Reference ad"
            value={adId}
            onChange={setAdId}
            options={ADS.map((a) => ({
              id: a.id,
              label: `${a.brand} — "${a.hookCopy.slice(0, 48)}${a.hookCopy.length > 48 ? "…" : ""}"`,
              sub: `${NICHE_META[a.niche].emoji} ${a.niche} · ${a.platform}`,
            }))}
          />

          <Picker
            label="2. Creator"
            value={creatorId}
            onChange={setCreatorId}
            options={CREATORS.map((c) => ({
              id: c.id,
              label: `${c.handle} — ${c.name}`,
              sub: `${c.niches.map((n) => NICHE_META[n].label).join(", ")} · ${(c.followers / 1000).toFixed(0)}K`,
            }))}
          />

          <div className="flex flex-col gap-2">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              3. Product
            </div>
            <input
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder={`${ad.brand} flagship product`}
              className="rounded-xl border border-line-strong bg-paper px-3.5 py-2.5 text-[14px] outline-none focus:border-ink"
            />
          </div>

          <button
            onClick={onGenerate}
            disabled={streaming}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper transition-colors hover:bg-accent hover:text-accent-ink disabled:opacity-50"
          >
            <Wand2 className="size-4" />
            {streaming ? "Drafting…" : draft ? "Regenerate" : "Draft the brief"}
          </button>

          <div className="mono text-center text-[10px] text-smoke">
            Powered by the <span className="text-ink">ad-concept</span> +{" "}
            <span className="text-ink">ad-script</span> skills. Mocked in prototype —
            no API spend.
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="sticky top-20 flex flex-col gap-4 rounded-3xl border border-line-strong bg-paper p-6">
          <DraftHeader
            ad={ad}
            creator={creator}
            streaming={streaming}
            done={!!draft}
          />

          {!streaming && !draft ? (
            <EmptyDraft ad={ad} creator={creator} />
          ) : null}

          {streaming ? <StreamingDraft text={fullText.slice(0, streamedChars)} /> : null}

          {draft ? <RenderedDraft draft={draft} fullText={fullText} /> : null}
        </div>
      </div>
    </div>
  );
}

function Picker({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string; sub: string }[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="mono text-[10px] uppercase tracking-wider text-smoke">
        {label}
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-line-strong bg-paper px-3.5 py-2.5 text-[14px] outline-none focus:border-ink"
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
      <div className="mono text-[10px] text-smoke">
        {options.find((o) => o.id === value)?.sub}
      </div>
    </div>
  );
}

function DraftHeader({
  ad,
  creator,
  streaming,
  done,
}: {
  ad: { thumbTint: string; frames: string[]; brand: string };
  creator: { handle: string; avatarTint: string; avatar: string };
  streaming: boolean;
  done: boolean;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-line pb-4">
      <Thumb tint={ad.thumbTint} frames={ad.frames} ratio="1/1" className="w-14" />
      <ArrowRight className="size-4 text-smoke" />
      <div
        className="flex size-14 items-center justify-center rounded-xl"
        style={{ background: creator.avatarTint }}
      >
        <span className="display text-xl text-paper mix-blend-screen">
          {creator.avatar}
        </span>
      </div>
      <div className="ml-auto flex items-center gap-2">
        {streaming ? (
          <span className="chip chip-accent">
            <span className="blink">●</span> drafting
          </span>
        ) : done ? (
          <span className="chip">
            <Check className="size-3 text-good" /> ready
          </span>
        ) : (
          <span className="chip">
            <Sparkles className="size-3" /> ready to draft
          </span>
        )}
      </div>
    </div>
  );
}

function EmptyDraft({
  ad,
  creator,
}: {
  ad: { brand: string };
  creator: { handle: string };
}) {
  return (
    <div className="flex flex-col gap-3 py-6 text-ash">
      <div className="display text-3xl">
        Click <span className="italic">draft the brief</span>.
      </div>
      <p className="text-[15px]">
        Stardust will generate a full brief for {ad.brand} in {creator.handle}
        &rsquo;s voice — angle, 3 hook options, script direction, 5-shot list,
        deliverables, and a CTA tuned to the reference ad&rsquo;s pattern.
      </p>
    </div>
  );
}

function StreamingDraft({ text }: { text: string }) {
  return (
    <pre className="scroll-thin max-h-[70vh] overflow-auto whitespace-pre-wrap rounded-2xl bg-bone p-5 font-sans text-[14.5px] leading-relaxed">
      {text}
      <span className="blink text-accent">▌</span>
    </pre>
  );
}

function RenderedDraft({
  draft,
  fullText,
}: {
  draft: BriefDraft;
  fullText: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="display text-3xl md:text-4xl">{draft.title}</h2>
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(fullText);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px]",
            copied
              ? "border-good text-good"
              : "border-line-strong hover:border-ink",
          )}
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <Section kicker="Angle" body={draft.angle} />

      <div>
        <Kicker>Hook options</Kicker>
        <ol className="mt-2 flex flex-col gap-2">
          {draft.hookOptions.map((h, i) => (
            <li
              key={i}
              className="rounded-xl border border-line-strong bg-bone p-3 text-[14.5px]"
            >
              <span className="mono mr-2 text-[10px] text-smoke">{i + 1}</span>
              {h}
            </li>
          ))}
        </ol>
      </div>

      <Section kicker="Script direction" body={draft.scriptDirection} />

      <div>
        <Kicker>Shot list</Kicker>
        <ol className="mt-2 flex flex-col divide-y divide-line rounded-xl border border-line-strong bg-bone">
          {draft.shotList.map((s) => (
            <li
              key={s.n}
              className="flex items-center gap-3 px-3 py-2.5 text-[14px]"
            >
              <span className="mono w-5 text-smoke">{s.n}</span>
              <span>{s.shot}</span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <Kicker>Deliverables</Kicker>
        <ul className="mt-2 flex flex-col gap-1.5 text-[14px]">
          {draft.deliverables.map((d, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-accent" /> {d}
            </li>
          ))}
        </ul>
      </div>

      <Section kicker="CTA" body={draft.cta} />

      <div className="flex gap-2">
        <Link
          href="/outreach"
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
        >
          Send to outreach <ArrowRight className="size-3.5" />
        </Link>
        <Link
          href="/campaigns"
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[13px] hover:border-ink"
        >
          Save to campaigns
        </Link>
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

function Section({ kicker, body }: { kicker: string; body: string }) {
  return (
    <div>
      <Kicker>{kicker}</Kicker>
      <p className="mt-2 text-[15px] leading-relaxed">{body}</p>
    </div>
  );
}
