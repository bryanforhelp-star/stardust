"use client";

import Link from "next/link";
import {
  CONTRACT_TEMPLATES,
  INVOICES,
  type Invoice,
} from "@/lib/fixtures/deals";
import { brandById } from "@/lib/fixtures/brands";
import { useMergedContracts } from "@/lib/stores/deals";
import { cn } from "@/lib/cn";
import { Stat } from "@/components/deals/stat";
import { ContractRow } from "@/components/deals/contract-row";
import {
  FileText,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ArrowRight,
  Send,
  Eye,
} from "lucide-react";

export default function DealsPage() {
  const contracts = useMergedContracts();

  const flagged = contracts
    .filter((c) => c.flags.length > 0)
    .sort((a, b) => {
      const aHigh = a.flags.filter((f) => f.severity === "high").length;
      const bHigh = b.flags.filter((f) => f.severity === "high").length;
      return bHigh - aHigh;
    });
  const overdue = INVOICES.filter((i) => i.status === "overdue");

  const stats = {
    booked: contracts
      .filter(
        (c) =>
          c.status === "signed" || c.status === "sent" || c.status === "countered",
      )
      .reduce((a, b) => a + b.amount, 0),
    outstanding: INVOICES.filter((i) => i.status !== "paid").reduce(
      (a, b) => a + b.amount,
      0,
    ),
    overdue: overdue.reduce((a, b) => a + b.amount, 0),
    flags: contracts.reduce((a, b) => a + b.flags.length, 0),
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[30px]">
          Deals
        </h1>
        <p className="max-w-3xl text-[14.5px] leading-relaxed text-ash">
          The business side — once a brand says yes, this is where you protect
          yourself and get paid.
        </p>
      </div>

      {/* Stats strip */}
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
              ? `${overdue.length} invoice${overdue.length > 1 ? "s" : ""} past due`
              : "none"
          }
        />
        <Stat
          k="Risk flags"
          v={stats.flags.toString()}
          sub="across all active contracts"
        />
      </div>

      {/* Needs action */}
      <section className="mt-14">
        <div className="flex items-center justify-between">
          <div>
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Needs your attention
            </div>
            <h2 className="display mt-1 text-3xl">Touch these first.</h2>
          </div>
        </div>

        {flagged.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-line-strong bg-bone p-6 text-center text-[13px] text-smoke">
            <CheckCircle2 className="mx-auto size-5 text-good" />
            <div className="mt-2">No contracts currently flagged. Clean slate.</div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-3">
            {flagged.slice(0, 4).map((c) => (
              <ContractRow key={c.id} contract={c} />
            ))}
          </div>
        )}
      </section>

      {/* Active deals */}
      <section className="mt-14">
        <div className="flex items-end justify-between">
          <div>
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Active deals · {contracts.length}
            </div>
            <h2 className="display mt-1 text-3xl">Every deal in motion.</h2>
          </div>
          <Link
            href="/deals/new"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
          >
            <Plus className="size-4" /> New contract
          </Link>
        </div>
        <div className="mt-6 flex flex-col gap-3">
          {contracts.map((c) => (
            <ContractRow key={c.id} contract={c} />
          ))}
        </div>
      </section>

      {/* Invoices */}
      <section className="mt-14">
        <div className="flex items-end justify-between">
          <div>
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Invoices · {INVOICES.length}
            </div>
            <h2 className="display mt-1 text-3xl">Payments tracker.</h2>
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
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv) => (
                <InvoiceRow key={inv.id} invoice={inv} />
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Templates */}
      <section className="mt-14">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          Templates · start from one
        </div>
        <h2 className="display mt-1 text-3xl">Creator-protective defaults.</h2>
        <p className="mt-2 max-w-2xl text-[13px] text-ash">
          Each template has usage terms, revision caps, and ownership clauses
          tuned in your favor. Pick one to open the new-contract flow prefilled.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {CONTRACT_TEMPLATES.map((t) => (
            <Link
              key={t.id}
              href={`/deals/new?template=${t.id}`}
              className="bump flex flex-col gap-1.5 rounded-2xl border border-line-strong bg-paper p-5 hover:border-ink"
            >
              <div className="flex items-center gap-2">
                <FileText className="size-3.5 text-accent" />
                <span className="text-[14px] font-semibold">{t.name}</span>
              </div>
              <div className="text-[12.5px] text-ash">{t.description}</div>
              <div className="mono mt-1 text-[10px] text-smoke">{t.usage}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Deal checker callout */}
      <section className="mt-14">
        <Link
          href="/deals/checker"
          className="bump flex flex-col items-start gap-3 rounded-3xl border border-line-strong bg-ink p-8 text-paper hover:border-accent md:flex-row md:items-center"
        >
          <div className="flex size-12 items-center justify-center rounded-2xl bg-paper/10">
            <ShieldAlert className="size-5 text-accent" />
          </div>
          <div className="flex-1">
            <div className="mono text-[10px] uppercase tracking-wider text-accent">
              AI deal checker
            </div>
            <div className="mt-1 display text-2xl">
              Paste any brand contract. We flag the traps.
            </div>
            <div className="mt-1 text-[13px] text-paper/70">
              Usage-term inflation, uncapped whitelisting, exclusivity clauses,
              and unlimited revisions — with counter-language you can paste back.
            </div>
          </div>
          <ArrowRight className="size-5" />
        </Link>
      </section>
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
    </tr>
  );
}
