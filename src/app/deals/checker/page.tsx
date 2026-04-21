"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTRACTS } from "@/lib/fixtures/deals";
import { Breadcrumb } from "@/components/breadcrumb";
import { RiskFlagCard } from "@/components/deals/risk-flag-card";
import { cn } from "@/lib/cn";
import {
  ShieldAlert,
  Upload,
  Sparkles,
  Send,
  ArrowRight,
  FileText,
} from "lucide-react";

export default function DealCheckerPage() {
  const [pasted, setPasted] = useState("");
  const [scanned, setScanned] = useState(false);

  const sampleFlags = CONTRACTS.find((c) => c.flags.length >= 3)?.flags ?? [];

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-10">
      <Breadcrumb
        items={[
          { label: "Deals", href: "/deals" },
          { label: "Deal checker" },
        ]}
      />

      <h1 className="display mt-4 text-5xl md:text-6xl leading-[0.95]">
        Paste any brand contract. <br /> We flag the <span className="italic">traps</span>.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] text-ash">
        Brand contracts bury the bad stuff in section 8. Our scanner catches
        the four most common traps — usage-term inflation, exclusivity
        clauses, uncapped whitelisting, and unlimited revisions — with
        counter-language you can paste back.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mt-1 flex items-center gap-2">
            <ShieldAlert className="size-4 text-accent" />
            <div className="mono text-[10px] uppercase tracking-wider text-accent">
              Drop your contract
            </div>
          </div>
          <h2 className="mt-1 text-[18px] font-semibold">
            Upload PDF or paste text → scan
          </h2>

          <div className="mt-5 rounded-2xl border border-line-strong bg-bone p-4">
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-3 py-1.5 text-[12px] hover:border-ink">
                <Upload className="size-3.5" /> Upload PDF
              </button>
              <span className="mono text-[10px] text-smoke">or paste below</span>
            </div>
            <textarea
              value={pasted}
              onChange={(e) => {
                setPasted(e.target.value);
                setScanned(false);
              }}
              placeholder="Paste the full contract text here..."
              className="scroll-thin mt-3 min-h-[280px] w-full resize-y rounded-xl border border-line-strong bg-paper p-3 text-[13px] leading-relaxed outline-none focus:border-ink"
            />
            <div className="mt-3 flex items-center justify-between">
              <span className="mono text-[10px] text-smoke">
                {pasted.length} characters
              </span>
              <button
                onClick={() => setScanned(true)}
                disabled={pasted.length < 40}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium",
                  pasted.length < 40
                    ? "cursor-not-allowed bg-line-strong text-smoke"
                    : "bg-ink text-paper hover:bg-accent hover:text-accent-ink",
                )}
              >
                <Sparkles className="size-3.5" />
                {scanned ? "Scan again" : "Scan contract"}
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-dashed border-line-strong bg-bone/50 p-4 text-[12.5px] text-smoke">
            <div className="mono mb-1 text-[10px] uppercase tracking-wider">
              Not legal advice
            </div>
            The deal checker surfaces patterns it sees in thousands of creator
            contracts. Use it as a second pair of eyes, not as a lawyer. For big
            deals, always get counsel.
          </div>
        </div>

        <div className="lg:col-span-5">
          {!scanned ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-line-strong bg-bone p-10 text-center">
              <ShieldAlert className="size-8 text-smoke" />
              <div className="display text-2xl">Waiting for contract.</div>
              <p className="text-[13px] text-smoke">
                Paste or upload on the left, then scan. Flags will show up here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                Scan results · {sampleFlags.length} flags
              </div>
              <h3 className="display text-2xl">What we found.</h3>
              {sampleFlags.map((f) => (
                <RiskFlagCard key={f.id} flag={f} />
              ))}
              <div className="mt-3 flex gap-2">
                <Link
                  href="/deals/new"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
                >
                  <FileText className="size-3.5" /> Save as draft contract
                </Link>
                <Link
                  href="/inbox"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[13px] hover:border-ink"
                >
                  <Send className="size-3.5" /> Draft counter
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
