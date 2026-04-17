"use client";

import { cn } from "@/lib/cn";
import { Play } from "lucide-react";

export function Thumb({
  tint,
  frames,
  platform,
  className,
  ratio = "9/16",
}: {
  tint: string;
  frames?: string[];
  platform?: string;
  className?: string;
  ratio?: "9/16" | "1/1" | "4/5" | "16/9";
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-line-strong",
        className,
      )}
      style={{
        background: tint,
        aspectRatio: ratio.replace("/", " / "),
      }}
    >
      {/* storyboard dots */}
      {frames && frames.length > 0 ? (
        <div className="absolute inset-0 grid grid-rows-2 grid-cols-2">
          {frames.slice(0, 4).map((f, i) => (
            <div
              key={i}
              className="flex items-center justify-center text-4xl mix-blend-overlay"
              style={{ opacity: 0.55 + i * 0.05 }}
            >
              {f}
            </div>
          ))}
        </div>
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <div className="absolute left-2 top-2 chip bg-ink/80 text-paper border-transparent">
        <Play className="size-2.5" /> {platform ?? "ad"}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
    </div>
  );
}
