"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CONTRACT_TEMPLATES,
  type Contract,
  type RiskFlag,
} from "@/lib/fixtures/deals";
import { BRANDS } from "@/lib/fixtures/brands";
import { useDealsStore } from "@/lib/stores/deals";
import { Breadcrumb } from "@/components/breadcrumb";
import { RiskFlagCard } from "@/components/deals/risk-flag-card";
import { cn } from "@/lib/cn";
import {
  FileText,
  ArrowRight,
  ArrowLeft,
  Plus,
  X,
  Check,
  Send,
  ShieldAlert,
} from "lucide-react";

type Step = 1 | 2 | 3;

type Draft = {
  templateId: string | null;
  brandId: string;
  title: string;
  amount: number;
  usage: string;
  deliverables: string[];
};

export default function NewContractPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[900px] px-6 py-10" />}>
      <NewContractFlow />
    </Suspense>
  );
}

function NewContractFlow() {
  const router = useRouter();
  const params = useSearchParams();
  const addContract = useDealsStore((s) => s.addContract);

  const initialTemplate = params.get("template");
  const preselected = CONTRACT_TEMPLATES.find((t) => t.id === initialTemplate);

  const [step, setStep] = useState<Step>(preselected ? 2 : 1);
  const [draft, setDraft] = useState<Draft>(() => ({
    templateId: preselected?.id ?? null,
    brandId: BRANDS[0]?.id ?? "",
    title: "",
    amount: 2000,
    usage: preselected?.usage ?? "90 days paid, all placements, 1 market",
    deliverables: preselected?.deliverables ?? [
      "1 × 30s vertical master",
      "2 × 15s cutdowns",
    ],
  }));

  const template = CONTRACT_TEMPLATES.find((t) => t.id === draft.templateId);

  const pickTemplate = (id: string | null) => {
    const tpl = CONTRACT_TEMPLATES.find((t) => t.id === id);
    setDraft((d) => ({
      ...d,
      templateId: id,
      usage: tpl?.usage ?? d.usage,
      deliverables: tpl?.deliverables ?? d.deliverables,
    }));
    setStep(2);
  };

  const submit = () => {
    const brand = BRANDS.find((b) => b.id === draft.brandId);
    const contract: Omit<Contract, "id"> = {
      brandId: draft.brandId,
      title: draft.title || `${brand?.name ?? "New"} — untitled deal`,
      status: "drafting",
      sentDaysAgo: 0,
      amount: draft.amount,
      usage: draft.usage,
      deliverables: draft.deliverables.filter((d) => d.trim().length > 0),
      template: draft.templateId ?? undefined,
      flags: [],
    };
    const id = addContract(contract);
    router.push(`/deals/contracts/${id}`);
  };

  const canContinue = draft.brandId && draft.amount > 0 && draft.title.trim();

  return (
    <div className="mx-auto w-full max-w-[900px] px-6 py-10">
      <Breadcrumb
        items={[
          { label: "Deals", href: "/deals" },
          { label: "New contract" },
        ]}
      />
      <h1 className="display mt-4 text-4xl md:text-5xl leading-[0.95]">
        Draft a new contract.
      </h1>

      {/* Stepper */}
      <div className="mt-8 flex items-center gap-2">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex size-7 items-center justify-center rounded-full mono text-[11px]",
                step >= (n as Step)
                  ? "bg-ink text-paper"
                  : "bg-bone text-smoke",
              )}
            >
              {step > (n as Step) ? <Check className="size-3.5" /> : n}
            </div>
            <div
              className={cn(
                "text-[12px]",
                step >= (n as Step) ? "text-ink font-medium" : "text-smoke",
              )}
            >
              {n === 1 ? "Template" : n === 2 ? "Details" : "Preview & send"}
            </div>
            {n < 3 ? (
              <div
                className={cn(
                  "h-px flex-1",
                  step > (n as Step) ? "bg-ink" : "bg-line-strong",
                )}
              />
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-10">
        {step === 1 ? (
          <StepTemplate onPick={pickTemplate} />
        ) : step === 2 ? (
          <StepDetails
            draft={draft}
            setDraft={setDraft}
            template={template}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
            canContinue={!!canContinue}
          />
        ) : (
          <StepPreview
            draft={draft}
            onBack={() => setStep(2)}
            onSubmit={submit}
          />
        )}
      </div>
    </div>
  );
}

function StepTemplate({ onPick }: { onPick: (id: string | null) => void }) {
  return (
    <div>
      <div className="mono text-[10px] uppercase tracking-wider text-smoke">
        Step 1 · template
      </div>
      <h2 className="display mt-1 text-2xl">Pick a starting shape.</h2>
      <p className="mt-2 max-w-xl text-[13px] text-ash">
        Each template is creator-protective by default — usage caps, revision
        limits, ownership clauses. You can tweak everything in the next step.
      </p>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {CONTRACT_TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => onPick(t.id)}
            className="bump flex flex-col gap-1.5 rounded-2xl border border-line-strong bg-paper p-5 text-left hover:border-ink"
          >
            <div className="flex items-center gap-2">
              <FileText className="size-3.5 text-accent" />
              <span className="text-[14px] font-semibold">{t.name}</span>
            </div>
            <div className="text-[12.5px] text-ash">{t.description}</div>
            <div className="mono mt-1 text-[10px] text-smoke">{t.usage}</div>
          </button>
        ))}
      </div>

      <button
        onClick={() => onPick(null)}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-4 py-2 text-[13px] hover:border-ink"
      >
        Start blank
      </button>
    </div>
  );
}

function StepDetails({
  draft,
  setDraft,
  template,
  onBack,
  onNext,
  canContinue,
}: {
  draft: Draft;
  setDraft: React.Dispatch<React.SetStateAction<Draft>>;
  template: (typeof CONTRACT_TEMPLATES)[number] | undefined;
  onBack: () => void;
  onNext: () => void;
  canContinue: boolean;
}) {
  return (
    <div>
      <div className="mono text-[10px] uppercase tracking-wider text-smoke">
        Step 2 · details
      </div>
      <h2 className="display mt-1 text-2xl">Fill the blanks.</h2>
      {template ? (
        <p className="mt-2 text-[12.5px] text-smoke">
          Starting from <span className="font-medium text-ink">{template.name}</span>. Tweak anything below.
        </p>
      ) : (
        <p className="mt-2 text-[12.5px] text-smoke">Blank contract — define it yourself.</p>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Field label="Brand">
          <select
            value={draft.brandId}
            onChange={(e) => setDraft((d) => ({ ...d, brandId: e.target.value }))}
            className="w-full rounded-xl border border-line-strong bg-paper px-3 py-2.5 text-[14px] outline-none focus:border-ink"
          >
            {BRANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Amount (USD)">
          <input
            type="number"
            min={0}
            step={100}
            value={draft.amount}
            onChange={(e) =>
              setDraft((d) => ({ ...d, amount: Number(e.target.value) || 0 }))
            }
            className="w-full rounded-xl border border-line-strong bg-paper px-3 py-2.5 text-[14px] outline-none focus:border-ink"
          />
        </Field>

        <Field label="Title" full>
          <input
            type="text"
            value={draft.title}
            placeholder="e.g. Luma Skin — Derm gatekeeper angle"
            onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
            className="w-full rounded-xl border border-line-strong bg-paper px-3 py-2.5 text-[14px] outline-none focus:border-ink"
          />
        </Field>

        <Field label="Usage terms" full>
          <input
            type="text"
            value={draft.usage}
            onChange={(e) => setDraft((d) => ({ ...d, usage: e.target.value }))}
            className="w-full rounded-xl border border-line-strong bg-paper px-3 py-2.5 text-[14px] outline-none focus:border-ink"
          />
        </Field>

        <Field label="Deliverables" full>
          <div className="flex flex-col gap-2">
            {draft.deliverables.map((line, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={line}
                  onChange={(e) =>
                    setDraft((d) => {
                      const next = [...d.deliverables];
                      next[i] = e.target.value;
                      return { ...d, deliverables: next };
                    })
                  }
                  className="flex-1 rounded-xl border border-line-strong bg-paper px-3 py-2 text-[13.5px] outline-none focus:border-ink"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft((d) => ({
                      ...d,
                      deliverables: d.deliverables.filter((_, j) => j !== i),
                    }))
                  }
                  className="rounded-full p-1.5 text-smoke hover:bg-bone hover:text-ink"
                  aria-label="Remove"
                >
                  <X className="size-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setDraft((d) => ({ ...d, deliverables: [...d.deliverables, ""] }))
              }
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-line-strong bg-paper px-3 py-1.5 text-[12px] hover:border-ink"
            >
              <Plus className="size-3.5" /> Add deliverable
            </button>
          </div>
        </Field>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-4 py-2 text-[13px] hover:border-ink"
        >
          <ArrowLeft className="size-3.5" /> Back
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canContinue}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[13px] font-medium",
            canContinue
              ? "bg-ink text-paper hover:bg-accent hover:text-accent-ink"
              : "cursor-not-allowed bg-line-strong text-smoke",
          )}
        >
          Preview <ArrowRight className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

function StepPreview({
  draft,
  onBack,
  onSubmit,
}: {
  draft: Draft;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const brand = BRANDS.find((b) => b.id === draft.brandId);
  const flags = useMemo(() => runRiskChecks(draft), [draft]);

  return (
    <div>
      <div className="mono text-[10px] uppercase tracking-wider text-smoke">
        Step 3 · preview &amp; send
      </div>
      <h2 className="display mt-1 text-2xl">Look it over.</h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="rounded-3xl border border-line-strong bg-paper p-6">
            <div className="flex items-center gap-3">
              <div
                className="flex size-10 items-center justify-center rounded-lg"
                style={{ background: brand?.logoTint }}
              >
                <span className="mono text-[10px] font-bold text-paper mix-blend-screen">
                  {brand?.initials}
                </span>
              </div>
              <div className="flex-1">
                <div className="mono text-[10px] uppercase tracking-wider text-smoke">
                  Contract draft
                </div>
                <div className="text-[15px] font-semibold">{draft.title || "Untitled deal"}</div>
              </div>
              <div className="display text-2xl">
                ${draft.amount.toLocaleString()}
              </div>
            </div>

            <dl className="mt-6 grid gap-3 text-[13px]">
              <Row k="Brand" v={brand?.name ?? "—"} />
              <Row k="Usage" v={draft.usage} />
              <Row
                k="Deliverables"
                v={
                  <ul className="list-disc pl-4">
                    {draft.deliverables
                      .filter((d) => d.trim())
                      .map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                  </ul>
                }
              />
            </dl>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-3xl border border-line-strong bg-bone p-5">
            <div className="flex items-center gap-2">
              <ShieldAlert className="size-4 text-accent" />
              <div className="mono text-[10px] uppercase tracking-wider text-accent">
                Auto risk scan · {flags.length} {flags.length === 1 ? "flag" : "flags"}
              </div>
            </div>
            {flags.length === 0 ? (
              <div className="mt-4 rounded-xl border border-good/30 bg-good/5 p-3 text-[12.5px] text-good">
                Clean. No common traps detected in this draft.
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-3">
                {flags.map((f) => (
                  <RiskFlagCard key={f.id} flag={f} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-4 py-2 text-[13px] hover:border-ink"
        >
          <ArrowLeft className="size-3.5" /> Back
        </button>
        <button
          type="button"
          onClick={onSubmit}
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-paper hover:bg-accent hover:text-accent-ink"
        >
          <Send className="size-3.5" /> Send for signature
        </button>
      </div>

      <p className="mt-4 text-right mono text-[10px] text-smoke">
        Demo: signature is mocked. No email goes out.
      </p>

      <div className="mt-8 text-center text-[12px] text-smoke">
        <Link href="/deals" className="underline hover:text-ink">
          Cancel and back to Deals
        </Link>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label className={cn("flex flex-col gap-1.5", full ? "md:col-span-2" : "")}>
      <span className="mono text-[10.5px] uppercase tracking-wider text-smoke">
        {label}
      </span>
      {children}
    </label>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-4 border-t border-line pt-3 first:border-0 first:pt-0">
      <dt className="mono text-[10.5px] uppercase tracking-wider text-smoke">
        {k}
      </dt>
      <dd className="col-span-2 text-[13px] text-ink">{v}</dd>
    </div>
  );
}

function runRiskChecks(draft: Draft): RiskFlag[] {
  const flags: RiskFlag[] = [];
  const usage = draft.usage.toLowerCase();

  if (/\b(12|twelve)\b[^.]*(month|mo)/.test(usage) || /global/.test(usage)) {
    flags.push({
      id: "auto_usage",
      severity: "high",
      label: "Usage term looks inflated",
      quote: draft.usage,
      why: "Industry standard for UGC is 90 days, one market. Year-long or global usage typically warrants 3–4× base rate.",
      suggest:
        "Narrow to 90 days, one market. Add: 'Extensions at $X per 90 days, or 150% of base for a 12-month global renewal.'",
    });
  }
  if (/exclusivity/.test(usage)) {
    flags.push({
      id: "auto_exclusivity",
      severity: "medium",
      label: "Exclusivity mentioned in usage",
      quote: draft.usage,
      why: "Exclusivity blocks you from competing brands — price it explicitly or remove it.",
      suggest:
        "Limit to named direct competitors (list them) and cap at 60 days post-delivery.",
    });
  }
  if (draft.deliverables.length > 5) {
    flags.push({
      id: "auto_scope",
      severity: "low",
      label: "Heavy deliverable scope",
      quote: `${draft.deliverables.length} deliverables`,
      why: "Lots of assets → revision cycles multiply. Cap rounds to avoid scope creep.",
      suggest: "Add: '2 rounds of revisions included; additional rounds at $350 each.'",
    });
  }
  return flags;
}
