"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { clearSession, useSession } from "@/lib/session";
import { ChevronDown, LogOut } from "lucide-react";

const PUBLIC_NAV = [
  { href: "/brands", label: "Brands" },
  { href: "/pitch/new", label: "Pitch" },
  { href: "/inbox", label: "Inbox" },
  { href: "/concepts/new", label: "Concepts" },
  { href: "/deals", label: "Deals" },
  { href: "/performance", label: "Performance" },
];

const LOGGED_IN_NAV = [
  { href: "/dashboard", label: "Dashboard" },
  ...PUBLIC_NAV,
];

export function SiteNav() {
  const path = usePathname();
  const router = useRouter();
  const { session, mounted } = useSession();

  const loggedIn = mounted && !!session;
  const items = loggedIn ? LOGGED_IN_NAV : PUBLIC_NAV;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-8 px-6">
        <Link href={loggedIn ? "/dashboard" : "/"} className="flex items-center gap-2">
          <span className="inline-block size-3 rounded-full bg-accent" />
          <span className="text-[15px] font-semibold tracking-tight">Stardust</span>
          <span className="mono text-[10px] text-smoke">for creators</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {items.map((item) => {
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
          {loggedIn ? (
            <>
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
              <UserMenu
                email={session!.email}
                onLogout={() => {
                  clearSession();
                  router.push("/");
                }}
              />
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-ink px-3 py-1.5 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

function UserMenu({ email, onLogout }: { email: string; onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const initial = email.trim()[0]?.toUpperCase() ?? "?";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((x) => !x)}
        className="flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-2 py-1 text-[12px] hover:border-ink"
      >
        <span className="flex size-5 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-paper">
          {initial}
        </span>
        <span className="mono text-[11px] text-smoke max-w-[120px] truncate">
          {email}
        </span>
        <ChevronDown className="size-3 text-smoke" />
      </button>
      {open ? (
        <div className="absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-2xl border border-line-strong bg-paper shadow-lg">
          <div className="border-b border-line px-3 py-2">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Signed in as
            </div>
            <div className="mt-0.5 truncate text-[13px] font-medium">{email}</div>
          </div>
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] hover:bg-bone"
          >
            <LogOut className="size-3.5" />
            Log out
          </button>
        </div>
      ) : null}
    </div>
  );
}
