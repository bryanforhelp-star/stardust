"use client";

import { useMemo, useState } from "react";
import { CREATORS } from "@/lib/fixtures/creators";
import { ADS } from "@/lib/fixtures/ads";
import { mockOutreach } from "@/lib/mock-ai";
import { NICHE_META } from "@/lib/fixtures/niches";
import { cn } from "@/lib/cn";
import {
  CheckCircle2,
  Send,
  Sparkles,
  Users,
  Wand2,
  MessagesSquare,
} from "lucide-react";

export default function OutreachPage() {
  const [adId, setAdId] = useState(ADS[0].id);
  const ad = ADS.find((a) => a.id === adId)!;

  const candidates = useMemo(
    () =>
      CREATORS.filter(
        (c) => c.niches.includes(ad.niche) || c.platforms.includes(ad.platform),
      ),
    [ad],
  );

  const [selected, setSelected] = useState<Set<string>>(
    new Set(candidates.slice(0, 4).map((c) => c.id)),
  );
  const [sentIds, setSentIds] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }

  function sendAll() {
    setSentIds((s) => new Set([...s, ...selected]));
  }

  const drafts = CREATORS.filter((c) => selected.has(c.id)).map((c) => ({
    creator: c,
    body: mockOutreach(ad, c),
  }));

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="flex items-center gap-3">
        <span className="chip">
          <MessagesSquare className="size-3" /> Outreach
        </span>
        <span className="mono text-[10px] text-smoke">
          Each draft rewritten per creator · grounded in their last 3 posts
        </span>
      </div>
      <h1 className="display mt-3 text-5xl md:text-7xl">
        Outreach that <span className="italic">actually watched</span> the last three
        videos.
      </h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Left: campaign scope */}
        <aside className="lg:col-span-4">
          <div className="rounded-3xl border border-line-strong bg-bone p-5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Campaign reference ad
            </div>
            <select
              value={adId}
              onChange={(e) => {
                setAdId(e.target.value);
                setSelected(new Set());
                setSentIds(new Set());
              }}
              className="mt-2 w-full rounded-xl border border-line-strong bg-paper px-3.5 py-2.5 text-[14px] outline-none focus:border-ink"
            >
              {ADS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.brand} — {a.hookCopy.slice(0, 60)}
                </option>
              ))}
            </select>

            <div className="mt-4 rounded-2xl bg-paper p-4">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                Angle
              </div>
              <div className="mt-1.5 text-[13.5px]">{ad.angle}</div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  <Users className="mr-1 inline size-3" /> Candidates ({candidates.length})
                </div>
                <button
                  onClick={() =>
                    setSelected(new Set(candidates.map((c) => c.id)))
                  }
                  className="mono text-[10px] text-smoke hover:text-ink"
                >
                  select all
                </button>
              </div>
              <div className="scroll-thin flex max-h-[55vh] flex-col gap-1.5 overflow-auto pr-1">
                {candidates.map((c) => {
                  const on = selected.has(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => toggle(c.id)}
                      className={cn(
                        "group flex items-center gap-3 rounded-xl border bg-paper p-2 text-left",
                        on
                          ? "border-accent"
                          : "border-line-strong hover:border-ink",
                      )}
                    >
                      <div
                        className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                        style={{ background: c.avatarTint }}
                      >
                        <span className="mono text-[11px] font-bold text-paper mix-blend-screen">
                          {c.avatar}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1 text-[13px] font-medium">
                          <span className="truncate">{c.handle}</span>
                          {c.verified ? (
                            <CheckCircle2 className="size-3 text-accent" />
                          ) : null}
                        </div>
                        <div className="mono truncate text-[10px] text-smoke">
                          {c.styleTags.slice(0, 2).join(" · ")}
                        </div>
                      </div>
                      <div
                        className={cn(
                          "size-4 shrink-0 rounded-full border",
                          on ? "border-accent bg-accent" : "border-line-strong",
                        )}
                      >
                        {on ? (
                          <CheckCircle2 className="size-4 text-accent-ink" />
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Right: drafts */}
        <div className="lg:col-span-8">
          <div className="sticky top-16 z-20 mb-4 flex items-center justify-between gap-3 rounded-2xl border border-line-strong bg-paper p-3">
            <div className="flex items-center gap-2 text-[13px]">
              <span className="chip chip-accent">
                <Wand2 className="size-3" /> {drafts.length} drafts ready
              </span>
              <span className="mono text-[10px] text-smoke">
                {sentIds.size} sent
              </span>
            </div>
            <button
              onClick={sendAll}
              disabled={drafts.length === 0}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink disabled:opacity-40"
            >
              <Send className="size-3.5" /> Send all {drafts.length}
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {drafts.map(({ creator, body }) => {
              const sent = sentIds.has(creator.id);
              const sample = creator.samples[0];
              return (
                <div
                  key={creator.id}
                  className="rounded-2xl border border-line-strong bg-paper"
                >
                  <div className="flex items-center gap-3 border-b border-line p-4">
                    <div
                      className="flex size-10 items-center justify-center rounded-lg"
                      style={{ background: creator.avatarTint }}
                    >
                      <span className="mono text-[12px] font-bold text-paper mix-blend-screen">
                        {creator.avatar}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-medium">{creator.handle}</div>
                      <div className="mono text-[10px] text-smoke">
                        {creator.niches.map((n) => NICHE_META[n].label).join(", ")}
                      </div>
                    </div>
                    {sent ? (
                      <span className="chip">
                        <CheckCircle2 className="size-3 text-good" /> sent
                      </span>
                    ) : (
                      <span className="chip">
                        <Sparkles className="size-3" /> ready
                      </span>
                    )}
                  </div>

                  <div className="grid gap-0 md:grid-cols-5">
                    <div className="md:col-span-3">
                      <textarea
                        defaultValue={body}
                        className="scroll-thin h-full min-h-[220px] w-full resize-none rounded-bl-2xl bg-paper p-5 text-[14.5px] leading-relaxed outline-none"
                      />
                    </div>
                    <div className="border-t border-line bg-bone p-4 md:col-span-2 md:border-l md:border-t-0">
                      <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                        Referenced from
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div
                          className="aspect-[9/16] w-12 shrink-0 rounded-lg"
                          style={{ background: sample.tint }}
                        />
                        <div>
                          <div className="text-[13px] font-medium">
                            &ldquo;{sample.title}&rdquo;
                          </div>
                          <div className="mono text-[10px] text-smoke">
                            sample · {sample.format}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                          Style cues used
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {creator.styleTags.slice(0, 3).map((t) => (
                            <span key={t} className="chip chip-accent">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {drafts.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-20 text-center text-smoke">
                <div className="display text-4xl">No creators selected.</div>
                <div className="text-[14px]">Pick a few from the left to draft outreach.</div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
