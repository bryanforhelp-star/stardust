"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/intel", label: "Intel" },
  { href: "/creators", label: "Creators" },
  { href: "/brief/new", label: "Brief" },
  { href: "/outreach", label: "Outreach" },
  { href: "/campaigns", label: "Campaigns" },
  { href: "/for-creators", label: "For creators" },
];

export function SiteNav() {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-8 px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block size-3 rounded-full bg-accent" />
          <span className="text-[15px] font-semibold tracking-tight">Stardust</span>
          <span className="mono text-[10px] text-smoke">v0.1</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? path === "/"
                : path?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[13px] transition-colors",
                  active
                    ? "bg-ink text-paper"
                    : "text-ash hover:bg-bone",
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
            Prototype · mock data
          </span>
          <Link
            href="/brief/new"
            className="rounded-full bg-accent px-3 py-1.5 text-[13px] font-medium text-accent-ink hover:opacity-90"
          >
            New brief
          </Link>
        </div>
      </div>
    </header>
  );
}
