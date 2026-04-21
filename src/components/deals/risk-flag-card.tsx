import { cn } from "@/lib/cn";
import type { RiskFlag } from "@/lib/fixtures/deals";

export function RiskFlagCard({ flag }: { flag: RiskFlag }) {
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
