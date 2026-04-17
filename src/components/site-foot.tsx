import Link from "next/link";

export function SiteFoot() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="display text-5xl md:text-6xl">
            Intelligence,
            <br />
            <span className="italic text-accent">shared</span>.
          </div>
          <p className="mt-3 max-w-md text-sm text-smoke">
            Stardust is the first UGC platform where brands and creators work off
            the same creative truth. Built as an alternative to Bento.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-[13px] md:flex md:gap-12">
          <div className="flex flex-col gap-1.5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Product
            </div>
            <Link href="/intel" className="hover:text-accent">Ad intel</Link>
            <Link href="/creators" className="hover:text-accent">Creators</Link>
            <Link href="/brief/new" className="hover:text-accent">Brief builder</Link>
            <Link href="/outreach" className="hover:text-accent">Outreach</Link>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              For
            </div>
            <Link href="/" className="hover:text-accent">Brands</Link>
            <Link href="/for-creators" className="hover:text-accent">Creators</Link>
            <Link href="/campaigns" className="hover:text-accent">Agencies</Link>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Stardust
            </div>
            <span className="text-smoke">Codename build · v0.1</span>
            <span className="text-smoke">Made with 100% mock data</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
