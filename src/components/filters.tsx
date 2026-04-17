"use client";

import { cn } from "@/lib/cn";

export function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  formatOption,
}: {
  label: string;
  options: readonly T[];
  value: T | "all";
  onChange: (v: T | "all") => void;
  formatOption?: (v: T) => string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="mono text-[10px] uppercase tracking-wider text-smoke">
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => onChange("all")}
          className={cn(
            "chip",
            value === "all" && "chip-accent",
          )}
        >
          All
        </button>
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={cn(
              "chip",
              value === o && "chip-accent",
            )}
          >
            {formatOption ? formatOption(o) : o}
          </button>
        ))}
      </div>
    </div>
  );
}
