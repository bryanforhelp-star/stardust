import { cn } from "@/lib/cn";

type Step = { n: number; label: string; active?: boolean; done?: boolean };

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  steps,
  right,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  steps?: Step[];
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-4 pb-6", className)}>
      {eyebrow ? (
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          {eyebrow}
        </div>
      ) : null}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[30px]">
            {title}
          </h1>
          {subtitle ? (
            <p className="max-w-3xl text-[14.5px] leading-relaxed text-ash">
              {subtitle}
            </p>
          ) : null}
        </div>
        {right ? <div className="flex items-center gap-2">{right}</div> : null}
      </div>

      {steps ? (
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={cn(
                "flex items-center gap-1.5",
                s.active
                  ? "text-ink"
                  : s.done
                  ? "text-good"
                  : "text-smoke",
              )}
            >
              <span
                className={cn(
                  "mono inline-flex size-5 items-center justify-center rounded-full border text-[10px]",
                  s.active
                    ? "border-ink bg-ink text-paper"
                    : s.done
                    ? "border-good bg-good text-paper"
                    : "border-line-strong",
                )}
              >
                {s.done ? "✓" : s.n}
              </span>
              <span className={cn(s.active && "font-medium")}>{s.label}</span>
              {i < steps.length - 1 ? (
                <span className="mx-1 text-smoke">→</span>
              ) : null}
            </li>
          ))}
        </ol>
      ) : null}
    </header>
  );
}
