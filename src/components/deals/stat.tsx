import { cn } from "@/lib/cn";

export function Stat({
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
