import { cn } from "@/lib/cn";

export function StrengthBar({
  value,
  label,
  className,
}: {
  value: number; // 0-100
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label ? (
        <div className="flex items-center justify-between mono text-[10px] uppercase tracking-wider text-smoke">
          <span>{label}</span>
          <span className="text-ink">{value}</span>
        </div>
      ) : null}
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-line">
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `${Math.max(0, Math.min(100, value))}%`,
            background:
              value > 85
                ? "linear-gradient(90deg,#ff5b1f,#e5113a)"
                : value > 70
                ? "linear-gradient(90deg,#ff9340,#ff5b1f)"
                : "linear-gradient(90deg,#d9a400,#ff9340)",
          }}
        />
      </div>
    </div>
  );
}
