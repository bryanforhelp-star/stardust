"use client";

import { useMemo, useState } from "react";
import {
  THREADS,
  INTENT_META,
  type Thread,
  type ReplyIntent,
} from "@/lib/fixtures/inbox";
import { brandById } from "@/lib/fixtures/brands";
import { cn } from "@/lib/cn";
import {
  Mail,
  Camera,
  Hash,
  Clock,
  Zap,
  Send,
  Pause,
  Sparkles,
  Plus,
} from "lucide-react";
import type { Channel } from "@/lib/mock-ai";

const ICONS: Record<Channel, typeof Mail> = {
  email: Mail,
  instagram: Camera,
  tiktok: Hash,
};

const CHANNEL_LABEL: Record<Channel, string> = {
  email: "Email",
  instagram: "Instagram DM",
  tiktok: "TikTok DM",
};

const CHANNEL_TINT: Record<Channel, string> = {
  email: "border-ink",
  instagram: "border-accent/60",
  tiktok: "border-smoke",
};

type ViewFilter = ReplyIntent | "all";

const FILTERS: { id: ViewFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "interested", label: "Interested" },
  { id: "rate-curious", label: "Rate-curious" },
  { id: "needs-followup", label: "Needs follow-up" },
  { id: "wrong-fit", label: "Wrong fit" },
  { id: "pending", label: "Awaiting reply" },
];

type BrandGroup = {
  brandId: string;
  threads: Thread[];
  hottestIntent: ReplyIntent;
  lastActivityHours: number;
  unread: boolean;
  channels: Set<Channel>;
};

const INTENT_RANK: Record<ReplyIntent, number> = {
  interested: 5,
  "rate-curious": 4,
  "needs-followup": 3,
  pending: 2,
  "wrong-fit": 1,
};

function groupByBrand(threads: Thread[]): BrandGroup[] {
  const map = new Map<string, BrandGroup>();
  for (const t of threads) {
    const g = map.get(t.brandId) ?? {
      brandId: t.brandId,
      threads: [] as Thread[],
      hottestIntent: "pending" as ReplyIntent,
      lastActivityHours: Infinity,
      unread: false,
      channels: new Set<Channel>(),
    };
    g.threads.push(t);
    g.channels.add(t.channel);
    if (t.unread) g.unread = true;
    if (t.lastActivityHours < g.lastActivityHours)
      g.lastActivityHours = t.lastActivityHours;
    if (INTENT_RANK[t.intent] > INTENT_RANK[g.hottestIntent])
      g.hottestIntent = t.intent;
    map.set(t.brandId, g);
  }
  return Array.from(map.values()).sort(
    (a, b) => a.lastActivityHours - b.lastActivityHours,
  );
}

export default function InboxPage() {
  const [filter, setFilter] = useState<ViewFilter>("all");
  const [selectedBrandId, setSelectedBrandId] = useState<string>(
    THREADS[0].brandId,
  );

  const visibleThreads = useMemo(() => {
    if (filter === "all") return THREADS;
    return THREADS.filter((t) => t.intent === filter);
  }, [filter]);

  const groups = useMemo(() => groupByBrand(visibleThreads), [visibleThreads]);

  const selected =
    groups.find((g) => g.brandId === selectedBrandId) ?? groups[0];

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-8">
      <div className="flex flex-col gap-3 pb-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[30px]">
            Inbox
          </h1>
          <p className="max-w-3xl text-[14.5px] leading-relaxed text-ash">
            Every conversation you&rsquo;re having with every brand, grouped.
            Pick a brand on the left — you&rsquo;ll see every channel
            you&rsquo;ve used with them (email, Instagram DM, TikTok DM) stacked
            on the right. Replies auto-classify so you can prioritize the warm
            ones first.
          </p>
        </div>
        <div className="mono flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-smoke">
          <span>
            <span className="text-good">●</span> Interested — they replied
            positively, move to treatment
          </span>
          <span>
            <span className="text-accent">●</span> Rate-curious — they want
            numbers, send the rate card
          </span>
          <span>
            <span className="text-warn">●</span> Needs follow-up — day-4
            value-add already queued
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-0 overflow-hidden rounded-3xl border border-line-strong bg-paper md:grid-cols-[320px_1fr]">
        {/* LEFT — brand groups */}
        <div className="flex flex-col border-b border-line md:border-b-0 md:border-r">
          <div className="flex flex-wrap gap-1 border-b border-line p-3">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px]",
                  filter === f.id
                    ? "bg-ink text-paper"
                    : "text-ash hover:bg-bone",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="scroll-thin max-h-[72vh] overflow-auto">
            {groups.map((g) => {
              const brand = brandById(g.brandId);
              const intent = INTENT_META[g.hottestIntent];
              const isActive = g.brandId === selected?.brandId;
              return (
                <button
                  key={g.brandId}
                  onClick={() => setSelectedBrandId(g.brandId)}
                  className={cn(
                    "flex w-full flex-col gap-2 border-b border-line p-4 text-left hover:bg-bone",
                    isActive && "bg-bone",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                      style={{ background: brand?.logoTint }}
                    >
                      <span className="mono text-[10px] font-bold text-paper mix-blend-screen">
                        {brand?.initials}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-semibold">
                          {brand?.name}
                        </span>
                        {g.unread ? (
                          <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                        ) : null}
                      </div>
                      <div className="mono truncate text-[10px] text-smoke">
                        {g.threads.length} conversation
                        {g.threads.length > 1 ? "s" : ""} ·{" "}
                        {hoursLabel(g.lastActivityHours)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {(["email", "instagram", "tiktok"] as const).map((c) => {
                        const Icon = ICONS[c];
                        const on = g.channels.has(c);
                        return (
                          <span
                            key={c}
                            className={cn(
                              "inline-flex size-5 items-center justify-center rounded-md",
                              on ? "bg-ink text-paper" : "bg-bone text-smoke",
                            )}
                          >
                            <Icon className="size-2.5" />
                          </span>
                        );
                      })}
                    </div>
                    <span
                      className={cn(
                        "mono inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9.5px] uppercase tracking-wider",
                        intent.tone,
                      )}
                    >
                      <span className={cn("size-1 rounded-full", intent.dot)} />
                      {intent.label}
                    </span>
                  </div>
                </button>
              );
            })}
            {groups.length === 0 ? (
              <div className="mono p-8 text-center text-[11px] text-smoke">
                No brands match this filter.
              </div>
            ) : null}
          </div>
        </div>

        {/* RIGHT — all channels with this brand, stacked */}
        {selected ? <BrandConversation group={selected} /> : null}
      </div>
    </div>
  );
}

function BrandConversation({ group }: { group: BrandGroup }) {
  const brand = brandById(group.brandId);
  if (!brand) return null;

  // deterministic order: email → IG → TikTok
  const order: Channel[] = ["email", "instagram", "tiktok"];
  const sortedThreads = [...group.threads].sort(
    (a, b) => order.indexOf(a.channel) - order.indexOf(b.channel),
  );

  const missingChannels = order.filter((c) => !group.channels.has(c));

  return (
    <div className="flex min-h-[72vh] flex-col">
      {/* Brand header */}
      <div className="flex items-center gap-3 border-b border-line p-5">
        <div
          className="flex size-14 items-center justify-center rounded-xl"
          style={{ background: brand.logoTint }}
        >
          <span className="mono text-[12px] font-bold text-paper mix-blend-screen">
            {brand.initials}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[17px] font-semibold">{brand.name}</div>
          <div className="mono text-[10px] text-smoke">
            {brand.contacts[0].name} · {brand.contacts[0].title}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {order.map((c) => {
            const Icon = ICONS[c];
            const on = group.channels.has(c);
            return (
              <span
                key={c}
                className={cn(
                  "mono inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px]",
                  on
                    ? "border-line-strong bg-paper"
                    : "border-dashed border-line-strong text-smoke",
                )}
              >
                <Icon className="size-3" />
                {CHANNEL_LABEL[c]}
                {on ? null : <span className="text-smoke"> · not used</span>}
              </span>
            );
          })}
        </div>
      </div>

      {/* Stacked channel threads */}
      <div className="scroll-thin flex-1 overflow-auto">
        {sortedThreads.map((thread) => (
          <ChannelSection key={thread.id} thread={thread} />
        ))}
        {missingChannels.map((c) => (
          <MissingChannel key={c} channel={c} brandName={brand.name} />
        ))}
      </div>
    </div>
  );
}

function ChannelSection({ thread }: { thread: Thread }) {
  const brand = brandById(thread.brandId);
  const intent = INTENT_META[thread.intent];
  const ChanIcon = ICONS[thread.channel];

  return (
    <div className={cn("border-t-4 border-b border-line", CHANNEL_TINT[thread.channel])}>
      {/* Channel header */}
      <div className="flex items-center gap-3 bg-bone px-5 py-3">
        <div className="flex items-center gap-2">
          <ChanIcon className="size-4" />
          <span className="mono text-[11px] uppercase tracking-wider">
            {CHANNEL_LABEL[thread.channel]}
          </span>
        </div>
        <span
          className={cn(
            "mono inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider",
            intent.tone,
          )}
        >
          <span className={cn("size-1 rounded-full", intent.dot)} />
          {intent.label}
        </span>
        <span className="mono ml-auto text-[10px] text-smoke">
          <Clock className="mr-1 inline size-3" />
          last: {hoursLabel(thread.lastActivityHours)}
        </span>
      </div>

      {/* Pitch context strip */}
      <div className="flex items-center gap-3 border-b border-line px-5 py-2.5">
        <Zap className="size-3.5 text-accent" />
        <div className="mono text-[10px] uppercase tracking-wider text-accent">
          Pitch idea
        </div>
        <div className="text-[12.5px] font-medium">{thread.gap}</div>
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-3 p-5">
        {thread.messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "max-w-[80%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed",
              m.from === "me"
                ? "ml-auto bg-ink text-paper"
                : "mr-auto bg-bone text-ink",
            )}
          >
            <div
              className={cn(
                "mono mb-1 flex items-center gap-1.5 text-[9.5px] uppercase tracking-wider",
                m.from === "me" ? "text-paper/60" : "text-smoke",
              )}
            >
              {m.from === "me" ? "you" : brand?.name}
              <span>·</span>
              <span>{hoursLabel(m.sentHoursAgo)}</span>
            </div>
            <div className="whitespace-pre-wrap">{m.body}</div>
          </div>
        ))}
      </div>

      {/* Auto-queued */}
      {thread.nextAction ? (
        <div className="mx-5 mb-4 rounded-2xl border border-accent/40 bg-accent-soft/30 p-4">
          <div className="flex items-center gap-2">
            <Sparkles className="size-3.5 text-accent" />
            <div className="mono text-[10px] uppercase tracking-wider text-accent">
              Auto-queued · {thread.nextAction.kind.replace("-", " ")}
            </div>
            <span className="mono ml-auto text-[10px] text-smoke">
              <Clock className="mr-1 inline size-3" />
              sends in {hoursLabel(thread.nextAction.in)}
            </span>
          </div>
          <div className="mt-2 text-[13.5px] text-ash">
            {thread.nextAction.preview}
          </div>
          <div className="mt-3 flex gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[12px] text-paper hover:bg-accent hover:text-accent-ink">
              <Send className="size-3" /> Send now
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1.5 text-[12px] hover:border-ink">
              <Pause className="size-3" /> Pause cadence
            </button>
          </div>
        </div>
      ) : null}

      {/* Reply box */}
      <div className="border-t border-line p-4">
        <div className="rounded-2xl border border-line-strong bg-bone p-3">
          <textarea
            placeholder={`Reply via ${CHANNEL_LABEL[thread.channel]} — auto-drafts based on their last message.`}
            className="scroll-thin min-h-[70px] w-full resize-none bg-transparent text-[13.5px] outline-none placeholder:text-smoke"
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="mono inline-flex items-center gap-1 text-[10px] text-smoke">
              <ChanIcon className="size-3" /> sending via {CHANNEL_LABEL[thread.channel]}
            </span>
            <button className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[12px] text-accent-ink hover:opacity-90">
              <Send className="size-3" /> Reply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MissingChannel({
  channel,
  brandName,
}: {
  channel: Channel;
  brandName: string;
}) {
  const Icon = ICONS[channel];
  return (
    <div className={cn("border-t-4 border-dashed border-b border-line", CHANNEL_TINT[channel])}>
      <div className="flex items-center gap-3 bg-bone/50 px-5 py-3">
        <Icon className="size-4 text-smoke" />
        <span className="mono text-[11px] uppercase tracking-wider text-smoke">
          {CHANNEL_LABEL[channel]} · not used yet
        </span>
      </div>
      <div className="flex items-center gap-3 p-5">
        <div className="flex-1 text-[13px] text-ash">
          You haven&rsquo;t reached {brandName} on {CHANNEL_LABEL[channel]} yet.
          Sometimes a follow-up on a different surface is what lands the reply.
        </div>
        <button className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[12px] text-paper hover:bg-accent hover:text-accent-ink">
          <Plus className="size-3" /> Start on {CHANNEL_LABEL[channel]}
        </button>
      </div>
    </div>
  );
}

function hoursLabel(h: number) {
  if (!Number.isFinite(h)) return "—";
  if (h < 1) return "now";
  if (h < 24) return `${Math.round(h)}h`;
  return `${Math.round(h / 24)}d`;
}
