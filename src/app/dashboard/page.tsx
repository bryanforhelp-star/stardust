"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Inbox,
  Mail,
  FileText,
  Sparkles,
  Target,
  TrendingUp,
  ShieldAlert,
  AlertTriangle,
  ArrowRight,
  Receipt,
} from "lucide-react";
import { useSession } from "@/lib/session";
import { needsAction, pipelineStats } from "@/lib/stats";
import { ActionCard } from "@/components/action-card";
import { cn } from "@/lib/cn";
import { CONTRACTS, INVOICES } from "@/lib/fixtures/deals";
import { BRANDS, gapsForBrand } from "@/lib/fixtures/brands";
import { THREADS, INTENT_META } from "@/lib/fixtures/inbox";
import { ADS } from "@/lib/fixtures/ads";
import { brandById } from "@/lib/fixtures/brands";

export default function DashboardPage() {
  const router = useRouter();
  const { session, mounted } = useSession();

  useEffect(() => {
    if (mounted && !session) router.replace("/login");
  }, [mounted, session, router]);

  if (!mounted) return <DashboardSkeleton />;
  if (!session) return <DashboardSkeleton />;

  const stats = pipelineStats();
  const na = needsAction();
  const flagged = CONTRACTS.filter((c) => c.flags.length > 0).sort((a, b) => {
    const aHigh = a.flags.filter((f) => f.severity === "high").length;
    const bHigh = b.flags.filter((f) => f.severity === "high").length;
    return bHigh - aHigh;
  });
  const overdue = INVOICES.filter((i) => i.status === "overdue");
  const warm = THREADS.filter(
    (t) => t.intent === "interested" || t.intent === "rate-curious",
  ).slice(0, 3);

  const firstName = session.email.split("@")[0].split(/[.+_-]/)[0] || session.email;
  const hello = firstName.charAt(0).toUpperCase() + firstName.slice(1);

  const brandsReady = BRANDS.filter((b) => gapsForBrand(b).length > 0).length;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      {/* Welcome strip */}
      <div className="flex flex-col gap-3">
        <div className="chip">
          <Sparkles className="size-3" />
          Your workspace
        </div>
        <h1 className="text-[28px] font-semibold tracking-tight text-ink md:text-[34px]">
          Welcome back, {hello}.
        </h1>
        <p className="max-w-2xl text-[14.5px] text-ash">
          Here&rsquo;s what&rsquo;s in flight across your pitches, replies, and deals.
          Pick a card below to jump in.
        </p>
      </div>

      {/* Stats strip */}
      <div className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line-strong sm:grid-cols-4">
        <Stat k="Pitches sent" v={stats.totalSent.toString()} />
        <Stat k="Reply rate" v={`${stats.replyRate}%`} sub="vs. category avg 8%" />
        <Stat
          k="Warm rate"
          v={`${stats.warmRate}%`}
          sub="interested + rate-curious"
          accent
        />
        <Stat
          k="Avg time to reply"
          v={stats.avgTimeToReply}
          sub="last 30 days"
        />
      </div>

      {/* Needs your attention */}
      <section className="mt-14">
        <h2 className="text-[18px] font-semibold tracking-tight text-ink">
          Needs your attention
        </h2>
        <p className="mt-1 text-[13px] text-smoke">
          Flagged contracts, overdue invoices, and warm replies waiting on you.
        </p>

        {flagged.length === 0 && overdue.length === 0 && warm.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-line-strong bg-bone p-8 text-center text-[13px] text-smoke">
            Nothing urgent. Draft your next pitch when you&rsquo;re ready.
          </div>
        ) : (
          <div className="mt-6 grid gap-3 lg:grid-cols-3">
            {/* Replies */}
            <div className="rounded-2xl border border-line-strong bg-paper p-5">
              <div className="flex items-center gap-2">
                <Inbox className="size-4 text-accent" />
                <span className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Replies · {na.warmThreads}
                </span>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {warm.map((t) => {
                  const brand = brandById(t.brandId);
                  const intent = INTENT_META[t.intent];
                  return (
                    <Link
                      key={t.id}
                      href="/inbox"
                      className="flex items-center gap-2 rounded-xl border border-line bg-bone p-3 hover:border-ink"
                    >
                      <div
                        className="flex size-7 shrink-0 items-center justify-center rounded-md"
                        style={{ background: brand?.logoTint }}
                      >
                        <span className="mono text-[9px] font-bold text-paper mix-blend-screen">
                          {brand?.initials}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13px] font-medium">
                          {brand?.name}
                        </div>
                        <div className="mono text-[10px] text-smoke">
                          {intent.label} · {t.lastActivityHours}h ago
                        </div>
                      </div>
                      <ArrowRight className="size-3.5 text-smoke" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Contracts */}
            <div className="rounded-2xl border border-line-strong bg-paper p-5">
              <div className="flex items-center gap-2">
                <ShieldAlert className="size-4 text-hot" />
                <span className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Contracts · {na.flaggedContracts}
                </span>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {flagged.slice(0, 3).map((c) => {
                  const brand = brandById(c.brandId);
                  const high = c.flags.filter((f) => f.severity === "high").length;
                  return (
                    <Link
                      key={c.id}
                      href={`/deals/contracts/${c.id}`}
                      className="flex items-center gap-2 rounded-xl border border-line bg-bone p-3 hover:border-ink"
                    >
                      <div
                        className="flex size-7 shrink-0 items-center justify-center rounded-md"
                        style={{ background: brand?.logoTint }}
                      >
                        <span className="mono text-[9px] font-bold text-paper mix-blend-screen">
                          {brand?.initials}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13px] font-medium">
                          {c.title}
                        </div>
                        <div className="mono text-[10px] text-smoke">
                          {c.flags.length} flag{c.flags.length > 1 ? "s" : ""}
                          {high > 0 ? ` · ${high} high` : ""}
                        </div>
                      </div>
                      <ArrowRight className="size-3.5 text-smoke" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Invoices */}
            <div className="rounded-2xl border border-line-strong bg-paper p-5">
              <div className="flex items-center gap-2">
                <AlertTriangle className="size-4 text-hot" />
                <span className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Invoices · {na.overdueInvoices}
                </span>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {overdue.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-line bg-bone p-3 text-[12px] text-smoke">
                    Nothing past due. Nice.
                  </div>
                ) : (
                  overdue.slice(0, 3).map((inv) => {
                    const brand = brandById(inv.brandId);
                    return (
                      <Link
                        key={inv.id}
                        href="/deals"
                        className="flex items-center gap-2 rounded-xl border border-line bg-bone p-3 hover:border-ink"
                      >
                        <Receipt className="size-4 text-hot" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[13px] font-medium">
                            {brand?.name} · ${inv.amount.toLocaleString()}
                          </div>
                          <div className="mono text-[10px] text-smoke">
                            {inv.dueDaysAgo}d past due · {inv.number}
                          </div>
                        </div>
                        <ArrowRight className="size-3.5 text-smoke" />
                      </Link>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Quick actions */}
      <section className="mt-14">
        <h2 className="text-[18px] font-semibold tracking-tight text-ink">
          Quick actions
        </h2>
        <p className="mt-1 text-[13px] text-smoke">
          Start a pitch, generate concepts, or run a contract through the scanner.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <ActionCard
            href="/pitch/new"
            icon={Mail}
            title="Draft a pitch"
            description="Pick a brand, pick an angle — we write the first draft."
            variant="primary"
          />
          <ActionCard
            href="/concepts/new"
            icon={Sparkles}
            title="Generate concepts"
            description="Paste a brief, get 4 shot-listed concepts."
            variant="primary"
          />
          <ActionCard
            href="/deals/checker"
            icon={ShieldAlert}
            title="Check a contract"
            description="Paste any brand contract. We flag the traps."
            variant="primary"
          />
        </div>
      </section>

      {/* Your workspace */}
      <section className="mt-14">
        <h2 className="text-[18px] font-semibold tracking-tight text-ink">
          Your workspace
        </h2>
        <p className="mt-1 text-[13px] text-smoke">
          Every area of the app, in one list.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <ActionCard
            href="/brands"
            icon={Target}
            title="Brands"
            description="Who to pitch, sorted by who&rsquo;ll actually reply."
            kpi={`${brandsReady} ready`}
          />
          <ActionCard
            href="/inbox"
            icon={Inbox}
            title="Inbox"
            description="Replies grouped by brand and classified by intent."
            kpi={`${na.warmThreads} warm`}
          />
          <ActionCard
            href="/deals"
            icon={FileText}
            title="Deals"
            description="Contracts, invoices, and the AI deal checker."
            kpi={
              na.flaggedContracts + na.overdueInvoices > 0
                ? `${na.flaggedContracts + na.overdueInvoices} need action`
                : "clean"
            }
          />
          <ActionCard
            href="/pitch/new"
            icon={Mail}
            title="Pitch"
            description="Draft your next cold pitch with a specific angle."
          />
          <ActionCard
            href="/concepts/new"
            icon={Sparkles}
            title="Concepts"
            description="Brief-to-concepts — shot list + script in seconds."
          />
          <ActionCard
            href="/intel"
            icon={TrendingUp}
            title="Intel"
            description="Winning hooks across the ads we&rsquo;ve ingested."
            kpi={`${ADS.length}+ ads`}
          />
        </div>
      </section>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="h-6 w-28 animate-pulse rounded-full bg-line-strong" />
      <div className="mt-4 h-16 w-[70%] animate-pulse rounded-2xl bg-line-strong" />
      <div className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line-strong sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[112px] animate-pulse bg-paper" />
        ))}
      </div>
    </div>
  );
}

function Stat({
  k,
  v,
  sub,
  accent,
}: {
  k: string;
  v: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5 p-5",
        accent ? "bg-accent text-accent-ink" : "bg-paper",
      )}
    >
      <div
        className={cn(
          "mono text-[10px] uppercase tracking-wider",
          accent ? "text-accent-ink/70" : "text-smoke",
        )}
      >
        {k}
      </div>
      <div className="display text-4xl leading-none">{v}</div>
      {sub ? (
        <div
          className={cn(
            "mono text-[10px]",
            accent ? "text-accent-ink/70" : "text-smoke",
          )}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
}
