import { ADS } from "@/lib/fixtures/ads";
import { NICHE_META } from "@/lib/fixtures/niches";

export function HookTicker() {
  const items = [...ADS, ...ADS];
  return (
    <div className="relative overflow-hidden border-y border-line bg-bone py-3">
      <div className="flex min-w-max gap-6 ticker-track will-change-transform">
        {items.map((ad, i) => (
          <div
            key={`${ad.id}-${i}`}
            className="flex shrink-0 items-center gap-3 text-[13px]"
          >
            <span className="mono text-[10px] text-smoke">
              {NICHE_META[ad.niche].emoji} {ad.niche}
            </span>
            <span className="font-medium">&ldquo;{ad.hookCopy}&rdquo;</span>
            <span className="mono text-[10px] text-smoke">
              {ad.brand} · {ad.daysLive}d live
            </span>
            <span className="h-3 w-px bg-line-strong" />
          </div>
        ))}
      </div>
    </div>
  );
}
