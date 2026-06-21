"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function FAQAccordion({ faq }: { faq: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-ink-200 overflow-hidden rounded-2xl border border-ink-200 bg-white">
      {faq.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="text-base font-semibold text-ink-900">{item.q}</span>
              <Icon
                name="chevron-right"
                className={`h-5 w-5 shrink-0 text-brand-red transition-transform ${
                  isOpen ? "rotate-90" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-ink-600">{item.a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
