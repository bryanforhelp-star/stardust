"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/brands", label: "Brands" },
  { href: "/pitch/new", label: "Pitch" },
  { href: "/inbox", label: "Inbox" },
  { href: "/concepts/new", label: "Concepts" },
  { href: "/deals", label: "Deals" },
  { href: "/performance", label: "Performance" },
];

export function SiteNav() {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-8 px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block size-3 rounded-full bg-accent" />
          <span className="text-[15px] font-semibold tracking-tight">Stardust</span>
          <span className="mono text-[10px] text-smoke">for creators</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const active = path?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[13px] transition-colors",
                  active ? "bg-ink text-paper" : "text-ash hover:bg-bone",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="chip hidden sm:inline-flex">
            <span className="size-1.5 rounded-full bg-good" />
            3 warm · 12 in-flight
          </span>
          <Link
            href="/pitch/new"
            className="rounded-full bg-accent px-3 py-1.5 text-[13px] font-medium text-accent-ink hover:opacity-90"
          >
            New pitch
          </Link>
        </div>
      </div>
    </header>
  );
}
