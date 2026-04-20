"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CONTRACTS,
  CONTRACT_TEMPLATES,
  INVOICES,
  type Contract,
  type Invoice,
  type RiskFlag,
} from "@/lib/fixtures/deals";
import { brandById } from "@/lib/fixtures/brands";
import { cn } from "@/lib/cn";
import {
  FileText,
  Receipt,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  DollarSign,
  Plus,
  ArrowRight,
  Sparkles,
  Upload,
  Eye,
  Send,
} from "lucide-react";

type Tab = "contracts" | "invoices" | "checker";

const TABS: { id: Tab; label: string; icon: typeof FileText }[] = [
  { id: "contracts", label: "Contracts", icon: FileText },
  { id: "invoices", label: "Invoices", icon: Receipt },
  { id: "checker", label: "Deal checker", icon: ShieldAlert },
];

export default function DealsPage() {
  const [tab, setTab] = useState<Tab>("contracts");

  const stats = {
    booked: CONTRACTS.filter((c) => c.status === "signed" || c.status === "sent" || c.status === "countered").reduce(
      (a, b) => a + b.amount,
      0,
    ),
    outstanding: INVOICES.filter((i) => i.status !== "paid").reduce(
      (a, b) => a + b.amount,
      0,
    ),
    overdue: INVOICES.filter((i) => i.status === "overdue").reduce(
      (a, b) => a + b.amount,
      0,
    ),
    flags: CONTRACTS.reduce((a, b) => a + b.flags.length, 0),
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <div className="flex flex-col gap-3 pb-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[30px]">
            Deals
          </h1>
          <p className="max-w-3xl text-[14.5px] leading-relaxed text-ash">
            The business side — once a brand says yes, this is where you
            protect yourself and get paid. Three tabs: templates &amp; active
            contracts, invoicing, and an AI scanner that reads any brand
            contract and flags the traps before you sign.
          </p>
        </div>
      </div>

      {/* stats strip */}
      <div className="mt-8 grid gap-px overflow-hidden rounded-3xl bg-line-strong sm:grid-cols-4">
        <Stat k="Booked · live deals" v={`$${stats.booked.toLocaleString()}`} />
        <Stat
          k="Outstanding"
          v={`$${stats.outstanding.toLocaleString()}`}
          sub={`${INVOICES.filter((i) => i.status !== "paid").length} invoices`}
        />
        <Stat
          k="Overdue"
          v={`$${stats.overdue.toLocaleString()}`}
          accent={stats.overdue > 0}
          sub={
            stats.overdue > 0
              ? `${INVOICES.filter((i) => i.status === "overdue").length} invoice past due`
              : "none"
          }
        />
        <Stat
          k="Risk flags"
          v={stats.flags.toString()}
          sub="across all active contracts"
        />
      </div>

      {/* tabs */}
      <div className="mt-10 flex gap-2 border-b border-line">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              "flex items-center gap-2 border-b-2 px-3 pb-3 pt-2 text-[13px] font-medium",
              tab === id
                ? "border-accent text-ink"
                : "border-transparent text-smoke hover:text-ink",
            )}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "contracts" ? <ContractsTab /> : null}
        {tab === "invoices" ? <InvoicesTab /> : null}
        {tab === "checker" ? <DealCheckerTab /> : null}
      </div>
    </div>
  );
}

// ---------- Contracts ----------

function ContractsTab() {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="rounded-2xl border border-line-strong bg-bone p-4">
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            What this gives you
          </div>
          <h2 className="mt-1 text-[17px] font-semibold">
            Creator-protective contract templates &amp; a tracker for every deal.
          </h2>
          <p className="mt-1.5 text-[13.5px] text-ash">
            Pick a template on the right to draft a new contract — each one has
            usage terms, revision caps, and ownership clauses tuned in your
            favor. Or track the deals you&rsquo;ve already sent below and see
            any risk flags our scanner caught.
          </p>
        </div>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Active contracts · {CONTRACTS.length}
            </div>
            <h3 className="mt-0.5 text-[18px] font-semibold">
              Every deal in motion
            </h3>
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink">
            <Plus className="size-4" /> New contract
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {CONTRACTS.map((c) => (
            <ContractRow key={c.id} contract={c} />
          ))}
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="sticky top-20 rounded-3xl border border-line-strong bg-bone p-5">
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            Templates
          </div>
          <h3 className="display mt-1 text-2xl">Start from a template.</h3>
          <p className="mt-1 text-[12.5px] text-smoke">
            Creator-protective defaults. Pick a template, edit, send for signature.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {CONTRACT_TEMPLATES.map((t) => (
              <button
                key={t.id}
                className="bump flex flex-col items-start gap-1 rounded-xl border border-line-strong bg-paper p-3 text-left hover:border-ink"
              >
                <div className="flex items-center gap-1.5 text-[13.5px] font-medium">
                  <FileText className="size-3.5 text-accent" />
                  {t.name}
                </div>
                <div className="text-[12px] text-ash">{t.description}</div>
                <div className="mono mt-0.5 text-[10px] text-smoke">
                  {t.usage}
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

function ContractRow({ contract }: { contract: Contract }) {
  const brand = brandById(contract.brandId);
  const [expanded, setExpanded] = useState(contract.flags.length > 0);
  const highCount = contract.flags.filter((f) => f.severity === "high").length;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border bg-paper",
        highCount > 0 ? "border-hot/40" : "border-line-strong",
      )}
    >
      <div className="flex items-center gap-3 p-4">
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-lg"
          style={{ background: brand?.logoTint }}
        >
          <span className="mono text-[10px] font-bold text-paper mix-blend-screen">
            {brand?.initials}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-[14px] font-semibold">
              {contract.title}
            </span>
            <StatusChip status={contract.status} />
          </div>
          <div className="mono text-[10.5px] text-smoke">
            {brand?.name} · {contract.usage}
          </div>
        </div>
        <div className="flex flex-col items-end text-right">
          <div className="display text-xl leading-none">
            ${contract.amount.toLocaleString()}
          </div>
          <div className="mono mt-0.5 text-[10px] text-smoke">
            {contract.sentDaysAgo === 0
              ? "drafting"
              : `sent ${contract.sentDaysAgo}d ago`}
          </div>
        </div>
      </div>

      {contract.flags.length > 0 ? (
        <div className="border-t border-line">
          <button
            onClick={() => setExpanded((x) => !x)}
            className="flex w-full items-center gap-2 bg-hot/5 px-4 py-2 text-[12px] font-medium text-hot hover:bg-hot/10"
          >
            <ShieldAlert className="size-3.5" />
            {contract.flags.length} risk flag
            {contract.flags.length > 1 ? "s" : ""} detected
            {highCount > 0 ? ` · ${highCount} high-severity` : ""}
            <span className="ml-auto mono text-[10px]">
              {expanded ? "hide" : "show"}
            </span>
          </button>
          {expanded ? (
            <div className="flex flex-col gap-2 border-t border-line bg-paper p-4">
              {contract.flags.map((f) => (
                <RiskFlagCard key={f.id} flag={f} />
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="flex items-center gap-2 border-t border-line bg-good/5 px-4 py-2 text-[12px] text-good">
          <CheckCircle2 className="size-3.5" />
          Clean contract · no risk flags
        </div>
      )}
    </div>
  );
}

function StatusChip({ status }: { status: Contract["status"] }) {
  const map: Record<Contract["status"], { label: string; tone: string }> = {
    drafting: { label: "Drafting", tone: "bg-bone text-smoke" },
    sent: { label: "Sent", tone: "bg-ink text-paper" },
    countered: { label: "Countered", tone: "bg-warn text-ink" },
    signed: { label: "Signed", tone: "bg-good text-paper" },
    expired: { label: "Expired", tone: "bg-line-strong text-smoke" },
  };
  const m = map[status];
  return (
    <span
      className={cn(
        "mono inline-flex items-center rounded-full px-1.5 py-0.5 text-[9.5px] uppercase tracking-wider",
        m.tone,
      )}
    >
      {m.label}
    </span>
  );
}

function RiskFlagCard({ flag }: { flag: RiskFlag }) {
  const tone =
    flag.severity === "high"
      ? "border-hot/60 bg-hot/5"
      : flag.severity === "medium"
      ? "border-warn/50 bg-warn/5"
      : "border-line-strong bg-bone";
  const dotTone =
    flag.severity === "high"
      ? "bg-hot"
      : flag.severity === "medium"
      ? "bg-warn"
      : "bg-smoke";
  return (
    <div className={cn("rounded-xl border p-3", tone)}>
      <div className="flex items-center gap-2">
        <span className={cn("size-1.5 rounded-full", dotTone)} />
        <span className="mono text-[10px] uppercase tracking-wider text-smoke">
          {flag.severity} severity
        </span>
        <span className="text-[13px] font-semibold">{flag.label}</span>
      </div>
      <blockquote className="mt-2 rounded-lg border-l-2 border-line-strong bg-paper px-3 py-2 text-[12.5px] italic text-ash">
        &ldquo;{flag.quote}&rdquo;
      </blockquote>
      <div className="mt-2 text-[12.5px] text-ash">
        <span className="mono text-[10px] uppercase tracking-wider text-smoke">
          Why it matters ·{" "}
        </span>
        {flag.why}
      </div>
      <div className="mt-2 rounded-lg bg-accent-soft/50 p-2 text-[12.5px]">
        <span className="mono text-[10px] uppercase tracking-wider text-accent">
          Suggested counter ·{" "}
        </span>
        {flag.suggest}
      </div>
    </div>
  );
}

// ---------- Invoices ----------

function InvoicesTab() {
  return (
    <div>
      <div className="rounded-2xl border border-line-strong bg-bone p-4">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          What this gives you
        </div>
        <h2 className="mt-1 text-[17px] font-semibold">
          Send invoices, track payments, get notified when something&rsquo;s late.
        </h2>
        <p className="mt-1.5 text-[13.5px] text-ash">
          Connect Stripe once — creators who do get paid 40% faster. Every
          invoice auto-includes the contract, deliverable list, and usage
          terms. Overdue invoices flag themselves red so you never let a brand
          ghost you.
        </p>
      </div>

      <div className="mt-6 flex items-end justify-between">
        <div>
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            Your invoices · {INVOICES.length}
          </div>
          <h3 className="mt-0.5 text-[18px] font-semibold">Payments tracker</h3>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2 text-[13px] hover:border-ink">
            <DollarSign className="size-4" /> Connect Stripe
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink">
            <Plus className="size-4" /> New invoice
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line-strong">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-line bg-bone">
              <th className="mono px-4 py-3 text-left text-[10px] uppercase tracking-wider text-smoke">
                Invoice
              </th>
              <th className="mono px-4 py-3 text-left text-[10px] uppercase tracking-wider text-smoke">
                Brand
              </th>
              <th className="mono px-4 py-3 text-left text-[10px] uppercase tracking-wider text-smoke">
                Issued
              </th>
              <th className="mono px-4 py-3 text-left text-[10px] uppercase tracking-wider text-smoke">
                Due
              </th>
              <th className="mono px-4 py-3 text-left text-[10px] uppercase tracking-wider text-smoke">
                Status
              </th>
              <th className="mono px-4 py-3 text-right text-[10px] uppercase tracking-wider text-smoke">
                Amount
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {INVOICES.map((inv) => (
              <InvoiceRow key={inv.id} invoice={inv} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InvoiceRow({ invoice }: { invoice: Invoice }) {
  const brand = brandById(invoice.brandId);
  const statusTone: Record<Invoice["status"], string> = {
    draft: "bg-bone text-smoke",
    sent: "bg-ink text-paper",
    viewed: "bg-warn/20 text-warn",
    paid: "bg-good text-paper",
    overdue: "bg-hot text-paper",
  };
  const StatusIcon: Record<Invoice["status"], typeof Send> = {
    draft: FileText,
    sent: Send,
    viewed: Eye,
    paid: CheckCircle2,
    overdue: AlertTriangle,
  };
  const Icon = StatusIcon[invoice.status];

  const dueLabel =
    invoice.status === "paid"
      ? "—"
      : invoice.dueDaysAgo > 0
      ? `${invoice.dueDaysAgo}d past due`
      : invoice.dueDaysAgo === 0
      ? "due today"
      : `in ${Math.abs(invoice.dueDaysAgo)}d`;

  return (
    <tr className="border-b border-line last:border-0 hover:bg-bone/50">
      <td className="mono px-4 py-3 text-[11.5px] font-semibold">
        {invoice.number}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div
            className="flex size-7 shrink-0 items-center justify-center rounded-md"
            style={{ background: brand?.logoTint }}
          >
            <span className="mono text-[9px] font-bold text-paper mix-blend-screen">
              {brand?.initials}
            </span>
          </div>
          <span className="font-medium">{brand?.name}</span>
        </div>
      </td>
      <td className="mono px-4 py-3 text-[11.5px] text-smoke">
        {invoice.issuedDaysAgo === 0
          ? "today"
          : `${invoice.issuedDaysAgo}d ago`}
      </td>
      <td
        className={cn(
          "mono px-4 py-3 text-[11.5px]",
          invoice.dueDaysAgo > 0 && invoice.status !== "paid"
            ? "text-hot"
            : "text-smoke",
        )}
      >
        {dueLabel}
      </td>
      <td className="px-4 py-3">
        <span
          className={cn(
            "mono inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider",
            statusTone[invoice.status],
          )}
        >
          <Icon className="size-2.5" />
          {invoice.status}
        </span>
      </td>
      <td className="px-4 py-3 text-right font-semibold">
        ${invoice.amount.toLocaleString()}
      </td>
      <td className="px-4 py-3 text-right">
        <button className="mono text-[11px] text-smoke hover:text-ink">
          open →
        </button>
      </td>
    </tr>
  );
}

// ---------- Deal Checker ----------

function DealCheckerTab() {
  const [pasted, setPasted] = useState("");
  const [scanned, setScanned] = useState(false);

  // borrow flags from the first flagged contract as "scanned" result
  const sampleFlags = CONTRACTS.find((c) => c.flags.length >= 3)?.flags ?? [];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-line-strong bg-bone p-4">
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            What this gives you
          </div>
          <h2 className="mt-1 text-[17px] font-semibold">
            Paste any brand contract. We read it and flag what&rsquo;s sketchy.
          </h2>
          <p className="mt-1.5 text-[13.5px] text-ash">
            Brand contracts bury the bad stuff in section 8. Our scanner
            catches the four most common traps — usage-term inflation (12-month
            global instead of 90-day), exclusivity clauses, uncapped
            whitelisting, and unlimited revisions — and gives you counter-
            language you can paste straight back.
          </p>
        </div>
        <div className="mt-6 flex items-center gap-2">
          <ShieldAlert className="size-4 text-accent" />
          <div className="mono text-[10px] uppercase tracking-wider text-accent">
            Drop your contract
          </div>
        </div>
        <h3 className="mt-1 text-[18px] font-semibold">
          Upload PDF or paste text → scan
        </h3>

        <div className="mt-5 rounded-2xl border border-line-strong bg-bone p-4">
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-3 py-1.5 text-[12px] hover:border-ink">
              <Upload className="size-3.5" /> Upload PDF
            </button>
            <span className="mono text-[10px] text-smoke">or paste below</span>
          </div>
          <textarea
            value={pasted}
            onChange={(e) => {
              setPasted(e.target.value);
              setScanned(false);
            }}
            placeholder="Paste the full contract text here..."
            className="scroll-thin mt-3 min-h-[240px] w-full resize-y rounded-xl border border-line-strong bg-paper p-3 text-[13px] leading-relaxed outline-none focus:border-ink"
          />
          <div className="mt-3 flex items-center justify-between">
            <span className="mono text-[10px] text-smoke">
              {pasted.length} characters
            </span>
            <button
              onClick={() => setScanned(true)}
              disabled={pasted.length < 40}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium",
                pasted.length < 40
                  ? "cursor-not-allowed bg-line-strong text-smoke"
                  : "bg-ink text-paper hover:bg-accent hover:text-accent-ink",
              )}
            >
              <Sparkles className="size-3.5" />
              {scanned ? "Scan again" : "Scan contract"}
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-dashed border-line-strong bg-bone/50 p-4 text-[12.5px] text-smoke">
          <div className="mono mb-1 text-[10px] uppercase tracking-wider">
            Not legal advice
          </div>
          The deal checker surfaces patterns it sees in thousands of creator
          contracts. Use it as a second pair of eyes, not as a lawyer. For big
          deals, always get counsel.
        </div>
      </div>

      <div className="lg:col-span-5">
        {!scanned ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-line-strong bg-bone p-10 text-center">
            <ShieldAlert className="size-8 text-smoke" />
            <div className="display text-2xl">Waiting for contract.</div>
            <p className="text-[13px] text-smoke">
              Paste or upload on the left, then scan. We&rsquo;ll show flags here.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Scan results · {sampleFlags.length} flags
            </div>
            <h3 className="display text-2xl">
              What we found.
            </h3>
            {sampleFlags.map((f) => (
              <RiskFlagCard key={f.id} flag={f} />
            ))}
            <div className="mt-3 flex gap-2">
              <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink">
                <Send className="size-3.5" /> Draft counter to brand
              </button>
              <Link
                href="/inbox"
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[13px] hover:border-ink"
              >
                Back to thread <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Shared ----------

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
        accent ? "bg-hot text-paper" : "bg-paper",
      )}
    >
      <div
        className={cn(
          "mono text-[10px] uppercase tracking-wider",
          accent ? "text-paper/70" : "text-smoke",
        )}
      >
        {k}
      </div>
      <div className="display text-4xl leading-none">{v}</div>
      {sub ? (
        <div
          className={cn(
            "mono text-[10px]",
            accent ? "text-paper/70" : "text-smoke",
          )}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
}
