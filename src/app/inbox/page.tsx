"use client";

import { useMemo, useState } from "react";
import { THREADS, INTENT_META, type Thread, type ReplyIntent } from "@/lib/fixtures/inbox";
import { brandById } from "@/lib/fixtures/brands";
import { cn } from "@/lib/cn";
import {
  Mail,
  Camera,
  Hash,
  Inbox as InboxIcon,
  Clock,
  Zap,
  Send,
  Pause,
  Sparkles,
} from "lucide-react";

const ICONS = { email: Mail, instagram: Camera, tiktok: Hash } as const;

type ViewFilter = ReplyIntent | "all";

const FILTERS: { id: ViewFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "interested", label: "Interested" },
  { id: "rate-curious", label: "Rate-curious" },
  { id: "needs-followup", label: "Needs follow-up" },
  { id: "wrong-fit", label: "Wrong fit" },
  { id: "pending", label: "Awaiting reply" },
];

export default function InboxPage() {
  const [filter, setFilter] = useState<ViewFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(THREADS[0].id);

  const filtered = useMemo(() => {
    const list = filter === "all" ? THREADS : THREADS.filter((t) => t.intent === filter);
    return list.sort((a, b) => a.lastActivityHours - b.lastActivityHours);
  }, [filter]);

  const selected =
    filtered.find((t) => t.id === selectedId) ?? filtered[0] ?? THREADS[0];

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-8">
      <div className="flex items-center gap-3">
        <span className="chip">
          <InboxIcon className="size-3" /> Unified inbox
        </span>
        <span className="mono text-[10px] text-smoke">
          Email · Instagram · TikTok · one thread each
        </span>
      </div>
      <h1 className="display mt-2 text-4xl md:text-5xl leading-[0.95]">
        Every channel, <span className="italic">one conversation.</span>
      </h1>

      <div className="mt-8 grid gap-0 overflow-hidden rounded-3xl border border-line-strong bg-paper md:grid-cols-[340px_1fr]">
        {/* Thread list */}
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
            {filtered.map((t) => {
              const brand = brandById(t.brandId);
              const ChanIcon = ICONS[t.channel];
              const intent = INTENT_META[t.intent];
              const isActive = t.id === selected.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedId(t.id)}
                  className={cn(
                    "group flex w-full flex-col gap-2 border-b border-line p-4 text-left hover:bg-bone",
                    isActive && "bg-bone",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="flex size-8 shrink-0 items-center justify-center rounded-lg"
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
                        {t.unread ? (
                          <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                        ) : null}
                      </div>
                      <div className="mono truncate text-[10px] text-smoke">
                        {t.contactName}
                      </div>
                    </div>
                    <ChanIcon className="size-3 text-smoke" />
                  </div>

                  <div className="line-clamp-2 text-[12.5px]">{t.subject}</div>

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "mono inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9.5px] uppercase tracking-wider",
                        intent.tone,
                      )}
                    >
                      <span className={cn("size-1 rounded-full", intent.dot)} />
                      {intent.label}
                    </span>
                    <span className="mono text-[9.5px] text-smoke">
                      {hoursLabel(t.lastActivityHours)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Thread view */}
        <ThreadView thread={selected} />
      </div>
    </div>
  );
}

function ThreadView({ thread }: { thread: Thread }) {
  const brand = brandById(thread.brandId);
  const intent = INTENT_META[thread.intent];
  const ChanIcon = ICONS[thread.channel];

  return (
    <div className="flex min-h-[72vh] flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-line p-5">
        <div
          className="flex size-12 items-center justify-center rounded-xl"
          style={{ background: brand?.logoTint }}
        >
          <span className="mono text-[11px] font-bold text-paper mix-blend-screen">
            {brand?.initials}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="text-[15px] font-semibold">{brand?.name}</div>
            <span className="chip">
              <ChanIcon className="size-3" /> {thread.channel}
            </span>
            <span
              className={cn(
                "mono inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider",
                intent.tone,
              )}
            >
              <span className={cn("size-1 rounded-full", intent.dot)} />
              {intent.label}
            </span>
          </div>
          <div className="mono text-[11px] text-smoke">
            {thread.contactName} · {thread.contactTitle}
          </div>
        </div>
      </div>

      {/* Context strip */}
      <div className="flex items-center gap-3 border-b border-line bg-bone px-5 py-3">
        <Zap className="size-3.5 text-accent" />
        <div className="mono text-[10px] uppercase tracking-wider text-accent">
          Pitched gap
        </div>
        <div className="text-[12.5px] font-medium">{thread.gap}</div>
      </div>

      {/* Messages */}
      <div className="scroll-thin flex-1 overflow-auto p-5">
        <div className="flex flex-col gap-4">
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
                <span>{m.channel}</span>
                <span>·</span>
                <span>{hoursLabel(m.sentHoursAgo)}</span>
              </div>
              <div className="whitespace-pre-wrap">{m.body}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Cadence / auto-queue */}
      {thread.nextAction ? (
        <div className="m-5 rounded-2xl border border-accent/40 bg-accent-soft/30 p-4">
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
            placeholder="Reply — auto-drafts based on their last message. Edit before sending."
            className="scroll-thin min-h-[80px] w-full resize-none bg-transparent text-[13.5px] outline-none placeholder:text-smoke"
          />
          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="mono text-[10px] text-smoke">send via</span>
              {(["email", "instagram", "tiktok"] as const).map((c) => {
                const Icon = ICONS[c];
                const active = c === thread.channel;
                return (
                  <button
                    key={c}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px]",
                      active
                        ? "bg-ink text-paper"
                        : "text-smoke hover:bg-bone",
                    )}
                  >
                    <Icon className="size-2.5" />
                    {c}
                  </button>
                );
              })}
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[12px] text-accent-ink hover:opacity-90">
              <Send className="size-3" /> Reply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function hoursLabel(h: number) {
  if (h < 1) return "now";
  if (h < 24) return `${Math.round(h)}h`;
  return `${Math.round(h / 24)}d`;
}
