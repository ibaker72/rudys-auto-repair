"use client";

import { useState } from "react";
import { CTAButtonAction } from "./CTAButton";

/**
 * Lightweight confirm dialog using native <dialog>. Wraps an action so
 * destructive or important actions get a confirmation step.
 */
export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel = "Confirm",
  onConfirm,
}: {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  confirmLabel?: string;
  onConfirm: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <span onClick={() => setOpen(true)} className="contents">
        {trigger}
      </span>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-card-lg">
            <h3 className="text-lg font-semibold text-ink-900">{title}</h3>
            {description && <p className="mt-2 text-sm text-ink-600">{description}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <CTAButtonAction type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>
                Cancel
              </CTAButtonAction>
              <CTAButtonAction
                type="button"
                variant="primary"
                size="sm"
                onClick={() => {
                  onConfirm();
                  setOpen(false);
                }}
              >
                {confirmLabel}
              </CTAButtonAction>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
