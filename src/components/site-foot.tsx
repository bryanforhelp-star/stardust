import Link from "next/link";

export function SiteFoot() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="display text-5xl md:text-6xl">
            Pitches that
            <br />
            did the <span className="italic text-accent">homework</span>.
          </div>
          <p className="mt-3 max-w-md text-sm text-smoke">
            Stardust is a creator&rsquo;s outreach tool. Built by the people tired of
            sending the same cold DM and watching it sink.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-[13px] md:flex md:gap-12">
          <div className="flex flex-col gap-1.5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Tool
            </div>
            <Link href="/brands" className="hover:text-accent">Brands</Link>
            <Link href="/pitch/new" className="hover:text-accent">Pitch</Link>
            <Link href="/inbox" className="hover:text-accent">Inbox</Link>
            <Link href="/performance" className="hover:text-accent">Performance</Link>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Made by
            </div>
            <span className="text-smoke">Creators you&rsquo;ve seen</span>
            <span className="text-smoke">40M+ views, collectively</span>
            <span className="text-smoke">on your feed last week</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Stardust
            </div>
            <span className="text-smoke">Codename build · v0.2</span>
            <span className="text-smoke">Prototype · mock data</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
