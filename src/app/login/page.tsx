"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { setSession, useSession } from "@/lib/session";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

export default function LoginPage() {
  const router = useRouter();
  const { session, mounted } = useSession();
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (mounted && session) router.replace("/dashboard");
  }, [mounted, session, router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 420));
    setSession(trimmed);
    router.push("/dashboard");
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-3.5rem-0px)] w-full max-w-[1440px] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="chip mb-6">
          <Sparkles className="size-3" />
          Demo mode
        </div>
        <h1 className="display text-5xl md:text-6xl leading-[0.95]">
          Step <span className="italic">into</span> Stardust.
        </h1>
        <p className="mt-5 text-[15px] text-ash">
          This is a prototype. Any email gets you in — we&rsquo;re not sending
          anything, not storing anything server-side. Your session lives in
          your browser until you log out.
        </p>

        <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-3">
          <label className="mono text-[10.5px] uppercase tracking-wider text-smoke">
            Email
          </label>
          <input
            type="email"
            required
            autoFocus
            placeholder="you@studio.co"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-2xl border border-line-strong bg-paper px-4 py-3 text-[15px] outline-none focus:border-ink"
          />
          <button
            type="submit"
            disabled={sending || email.trim().length === 0}
            className={cn(
              "mt-2 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-[14px] font-medium",
              sending || email.trim().length === 0
                ? "cursor-not-allowed bg-line-strong text-smoke"
                : "bg-ink text-paper hover:bg-accent hover:text-accent-ink",
            )}
          >
            {sending ? "Signing you in…" : "Continue"}
            {sending ? null : <ArrowRight className="size-4" />}
          </button>
        </form>

        <p className="mt-8 text-[13px] text-smoke">
          Just looking?{" "}
          <Link href="/" className="underline hover:text-ink">
            Back to the marketing site
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
