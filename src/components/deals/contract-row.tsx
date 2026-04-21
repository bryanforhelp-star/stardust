import Link from "next/link";
import { cn } from "@/lib/cn";
import { brandById } from "@/lib/fixtures/brands";
import type { Contract } from "@/lib/fixtures/deals";
import { StatusChip } from "@/components/deals/status-chip";
import { ShieldAlert, CheckCircle2, ArrowRight } from "lucide-react";

export function ContractRow({ contract }: { contract: Contract }) {
  const brand = brandById(contract.brandId);
  const highCount = contract.flags.filter((f) => f.severity === "high").length;

  return (
    <Link
      href={`/deals/contracts/${contract.id}`}
      className={cn(
        "bump group flex items-center gap-3 rounded-2xl border bg-paper p-4 hover:border-ink",
        highCount > 0 ? "border-hot/40" : "border-line-strong",
      )}
    >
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
        {contract.flags.length > 0 ? (
          <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-hot">
            <ShieldAlert className="size-3" />
            {contract.flags.length} flag
            {contract.flags.length > 1 ? "s" : ""}
            {highCount > 0 ? ` · ${highCount} high-severity` : ""}
          </div>
        ) : (
          <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-good">
            <CheckCircle2 className="size-3" />
            Clean contract
          </div>
        )}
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
      <ArrowRight className="size-4 text-smoke transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
