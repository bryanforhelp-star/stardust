import type { Brand } from "@/lib/fixtures/brands";
import { composeContract } from "@/lib/compose-contract";

type DraftLike = {
  brandId: string;
  title: string;
  amount: number;
  usage: string;
  deliverables: string[];
  template?: string;
};

export function ContractDocument({
  draft,
  brand,
  effectiveDateLabel,
  showSignatureBlock = true,
}: {
  draft: DraftLike;
  brand: Brand | undefined;
  effectiveDateLabel?: string;
  showSignatureBlock?: boolean;
}) {
  const sections = composeContract(draft, brand);
  const today = new Date();
  const dateLabel =
    effectiveDateLabel ??
    today.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <article className="scroll-thin max-h-[720px] overflow-y-auto rounded-3xl border border-line-strong bg-paper">
      <div className="border-b border-line bg-bone px-8 py-6">
        <div className="mono text-[10px] uppercase tracking-wider text-smoke">
          Creator content agreement
        </div>
        <div className="mt-1 text-[17px] font-semibold text-ink">
          {draft.title || "Untitled deal"}
        </div>
        <div className="mono mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[11px] text-smoke">
          <span>
            <span className="text-ash">Creator:</span> Creator
          </span>
          <span>
            <span className="text-ash">Brand:</span> {brand?.name ?? "—"}
          </span>
          <span>
            <span className="text-ash">Fee:</span> ${draft.amount.toLocaleString()} USD
          </span>
          <span>
            <span className="text-ash">Effective:</span> {dateLabel}
          </span>
        </div>
      </div>

      <div className="px-8 py-6">
        <ol className="flex flex-col gap-6">
          {sections.map((s, i) => (
            <li key={`${s.heading}-${i}`} className="flex flex-col gap-2">
              <div className="flex items-baseline gap-3">
                <span className="mono text-[11px] font-semibold text-smoke">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[13.5px] font-semibold uppercase tracking-wider text-ink">
                  {s.heading}
                </h3>
              </div>
              {s.body ? (
                <p className="pl-7 text-[13.5px] leading-relaxed text-ash">
                  {s.body}
                </p>
              ) : null}
              {s.list ? (
                <ul className="list-disc pl-12 text-[13.5px] leading-relaxed text-ash marker:text-smoke">
                  {s.list.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>

        {showSignatureBlock ? (
          <div className="mt-10 border-t border-line pt-6">
            <div className="mono text-[10px] uppercase tracking-wider text-smoke">
              Signatures
            </div>
            <p className="mt-2 text-[12.5px] text-ash">
              By signing below, both parties agree to the terms above.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <SignatureLine label="Creator" />
              <SignatureLine label={brand?.name ?? "Brand"} />
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

function SignatureLine({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="h-10 border-b border-ink/60" />
      <div className="mono flex items-center justify-between text-[10.5px] uppercase tracking-wider text-smoke">
        <span>{label}</span>
        <span>Date</span>
      </div>
    </div>
  );
}
