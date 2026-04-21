import Link from "next/link";
import { cn } from "@/lib/cn";
import { ArrowRight, type LucideIcon } from "lucide-react";

type Variant = "primary" | "workspace";

export function ActionCard({
  href,
  icon: Icon,
  title,
  description,
  kpi,
  variant = "workspace",
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  kpi?: string;
  variant?: Variant;
}) {
  const primary = variant === "primary";
  return (
    <Link
      href={href}
      className={cn(
        "bump group flex flex-col gap-3 rounded-2xl border p-5 transition-colors",
        primary
          ? "border-ink bg-ink text-paper hover:bg-accent hover:text-accent-ink hover:border-accent"
          : "border-line-strong bg-paper hover:border-ink",
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-xl",
            primary ? "bg-paper/10 text-paper group-hover:bg-accent-ink/10 group-hover:text-accent-ink" : "bg-bone text-ink",
          )}
        >
          <Icon className="size-4" />
        </span>
        {kpi ? (
          <span
            className={cn(
              "mono rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider",
              primary ? "bg-paper/10 text-paper/80" : "bg-bone text-smoke",
            )}
          >
            {kpi}
          </span>
        ) : null}
      </div>
      <div className="flex flex-col gap-1">
        <div className="text-[15px] font-semibold">{title}</div>
        <div
          className={cn(
            "text-[12.5px]",
            primary ? "text-paper/70 group-hover:text-accent-ink/70" : "text-ash",
          )}
        >
          {description}
        </div>
      </div>
      <div className="mt-1 inline-flex items-center gap-1 text-[12px]">
        <span className={primary ? "text-paper/80 group-hover:text-accent-ink/80" : "text-smoke"}>
          Open
        </span>
        <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
