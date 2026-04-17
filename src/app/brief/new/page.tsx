import { Suspense } from "react";
import { BriefBuilder } from "./brief-builder";

export default function BriefBuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[1440px] px-6 py-20 text-smoke">
          Loading brief builder…
        </div>
      }
    >
      <BriefBuilder />
    </Suspense>
  );
}
