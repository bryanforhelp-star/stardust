"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-sm md:p-8"
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-line-strong bg-paper shadow-2xl",
        )}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line bg-bone px-6 py-4">
          <div className="min-w-0 flex-1 text-[14px] font-semibold text-ink">
            {title}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-smoke hover:bg-paper hover:text-ink"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto px-6 py-5">{children}</div>
        {footer ? (
          <div className="flex items-center justify-end gap-2 border-t border-line bg-bone px-6 py-3">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
