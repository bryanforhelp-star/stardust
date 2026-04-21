import { cn } from "@/lib/cn";
import type { ContractStatus } from "@/lib/fixtures/deals";

const MAP: Record<ContractStatus, { label: string; tone: string }> = {
  drafting: { label: "Drafting", tone: "bg-bone text-smoke" },
  sent: { label: "Sent", tone: "bg-ink text-paper" },
  countered: { label: "Countered", tone: "bg-warn text-ink" },
  signed: { label: "Signed", tone: "bg-good text-paper" },
  expired: { label: "Expired", tone: "bg-line-strong text-smoke" },
};

export function StatusChip({ status }: { status: ContractStatus }) {
  const m = MAP[status];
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
