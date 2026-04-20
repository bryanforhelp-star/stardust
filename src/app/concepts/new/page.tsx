import { Suspense } from "react";
import { ConceptComposer } from "./concept-composer";

export default function ConceptsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[1440px] px-6 py-20 text-smoke">
          Loading concept composer…
        </div>
      }
    >
      <ConceptComposer />
    </Suspense>
  );
}
