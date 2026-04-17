import { Suspense } from "react";
import { PitchComposer } from "./pitch-composer";

export default function PitchComposerPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[1440px] px-6 py-20 text-smoke">
          Loading pitch composer…
        </div>
      }
    >
      <PitchComposer />
    </Suspense>
  );
}
