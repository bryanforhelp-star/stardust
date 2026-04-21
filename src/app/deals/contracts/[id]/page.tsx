"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import { CONTRACTS, type ContractStatus } from "@/lib/fixtures/deals";
import { brandById } from "@/lib/fixtures/brands";
import { useDealsStore, findMergedContract } from "@/lib/stores/deals";
import { Breadcrumb } from "@/components/breadcrumb";
import { StatusChip } from "@/components/deals/status-chip";
import { RiskFlagCard } from "@/components/deals/risk-flag-card";
import { cn } from "@/lib/cn";
import {
  ShieldAlert,
  CheckCircle2,
  Send,
  ArrowRight,
  Inbox,
  FileText,
} from "lucide-react";

export default function ContractDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const userContracts = useDealsStore((s) => s.contracts);
  const overrides = useDealsStore((s) => s.statusOverrides);
  const updateContractStatus = useDealsStore((s) => s.updateContractStatus);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // One-time mount flip so zustand's persisted store can rehydrate before we call notFound().
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const contract = mounted
    ? findMergedContract(id, userContracts, overrides)
    : CONTRACTS.find((c) => c.id === id);

  if (mounted && !contract) notFound();
  if (!contract) return <div className="mx-auto max-w-[1200px] px-6 py-10" />;

  const brand = brandById(contract.brandId);

  const statusStages: ContractStatus[] = [
    "drafting",
    "sent",
    "countered",
    "signed",
  ];
  const currentStageIdx = statusStages.indexOf(contract.status);

  const markSigned = () => updateContractStatus(contract.id, "signed");
  const markCountered = () => updateContractStatus(contract.id, "countered");

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 py-10">
      <Breadcrumb
        items={[
          { label: "Deals", href: "/deals" },
          { label: "Contracts", href: "/deals" },
          { label: contract.title },
        ]}
      />

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <div
            className="flex size-14 items-center justify-center rounded-2xl"
            style={{ background: brand?.logoTint }}
          >
            <span className="mono text-[11px] font-bold text-paper mix-blend-screen">
              {brand?.initials}
            </span>
          </div>
          <div>
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              {brand?.name}
            </div>
            <h1 className="text-[22px] font-semibold tracking-tight md:text-[26px]">
              {contract.title}
            </h1>
            <div className="mt-2">
              <StatusChip status={contract.status} />
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="mono text-[10px] uppercase tracking-wider text-smoke">
            Amount
          </div>
          <div className="display text-4xl leading-none">
            ${contract.amount.toLocaleString()}
          </div>
          <div className="mono mt-1 text-[10px] text-smoke">
            {contract.sentDaysAgo === 0
              ? "drafting"
              : `sent ${contract.sentDaysAgo}d ago`}
          </div>
        </div>
      </div>

      {/* Status timeline */}
      <div className="mt-10 flex items-center gap-2 overflow-x-auto">
        {statusStages.map((stage, i) => {
          const reached = i <= currentStageIdx;
          const current = i === currentStageIdx;
          return (
            <div key={stage} className="flex items-center gap-2">
              <div
                className={cn(
                  "flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px]",
                  current
                    ? "border-ink bg-ink text-paper"
                    : reached
                      ? "border-line-strong bg-paper text-ink"
                      : "border-line bg-bone text-smoke",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    current ? "bg-accent" : reached ? "bg-ink" : "bg-smoke",
                  )}
                />
                <span className="mono text-[10px] uppercase tracking-wider">
                  {stage}
                </span>
              </div>
              {i < statusStages.length - 1 ? (
                <div
                  className={cn(
                    "h-px w-6",
                    i < currentStageIdx ? "bg-ink" : "bg-line-strong",
                  )}
                />
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Metadata */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-line-strong bg-paper p-6">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Terms
            </div>
            <h2 className="mt-1 text-[18px] font-semibold">What&rsquo;s in this deal.</h2>
            <dl className="mt-6 flex flex-col gap-4">
              <Row k="Usage" v={contract.usage} />
              <Row
                k="Deliverables"
                v={
                  <ul className="list-disc pl-4">
                    {contract.deliverables.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                }
              />
              {contract.template ? (
                <Row k="Template" v={contract.template} />
              ) : null}
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => router.push("/inbox")}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
            >
              <Inbox className="size-3.5" /> Draft counter to brand
            </button>
            {contract.status !== "signed" ? (
              <button
                onClick={markSigned}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-4 py-2 text-[13px] hover:border-ink"
              >
                <CheckCircle2 className="size-3.5 text-good" /> Mark as signed
              </button>
            ) : null}
            {contract.status !== "countered" && contract.status !== "signed" ? (
              <button
                onClick={markCountered}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-4 py-2 text-[13px] hover:border-ink"
              >
                <Send className="size-3.5" /> Mark as countered
              </button>
            ) : null}
          </div>
        </div>

        {/* Risk flags */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-line-strong bg-bone p-5">
            <div className="flex items-center gap-2">
              <ShieldAlert
                className={cn(
                  "size-4",
                  contract.flags.length > 0 ? "text-hot" : "text-good",
                )}
              />
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                Risk flags · {contract.flags.length}
              </div>
            </div>
            {contract.flags.length === 0 ? (
              <div className="mt-4 rounded-xl border border-good/30 bg-good/5 p-3 text-[12.5px] text-good">
                <CheckCircle2 className="mr-1 inline size-3.5" />
                Clean contract. Nothing sketchy detected.
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-3">
                {contract.flags.map((f) => (
                  <RiskFlagCard key={f.id} flag={f} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 flex items-center justify-between">
        <Link
          href="/deals"
          className="mono text-[11px] text-smoke hover:text-ink"
        >
          ← All deals
        </Link>
        <Link
          href="/deals/new"
          className="inline-flex items-center gap-1.5 text-[12px] text-smoke hover:text-ink"
        >
          <FileText className="size-3.5" /> Draft another <ArrowRight className="size-3" />
        </Link>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-4 border-t border-line pt-4 first:border-0 first:pt-0">
      <dt className="mono text-[10.5px] uppercase tracking-wider text-smoke">
        {k}
      </dt>
      <dd className="col-span-2 text-[13px] text-ink">{v}</dd>
    </div>
  );
}
