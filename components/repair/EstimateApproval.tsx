"use client";

import { useState, useTransition } from "react";
import { approveEstimate, declineEstimate } from "@/app/status/[token]/actions";
import { Icon } from "@/components/ui/Icon";

export function EstimateApproval({ token }: { token: string }) {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<string | null>(null);

  const run = (fn: (t: string) => Promise<{ ok: boolean; message: string }>) =>
    startTransition(async () => {
      const r = await fn(token);
      setResult(r.message);
    });

  if (result) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-success/30 bg-success/5 p-4 text-sm font-semibold text-success">
        <Icon name="check" className="h-5 w-5" />
        {result}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        onClick={() => run(approveEstimate)}
        disabled={pending}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-success px-6 py-3.5 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
      >
        <Icon name="check" className="h-5 w-5" />
        {pending ? "Submitting…" : "Approve Estimate"}
      </button>
      <button
        onClick={() => run(declineEstimate)}
        disabled={pending}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-ink-200 bg-white px-6 py-3.5 font-semibold text-ink-700 transition hover:bg-ink-50 disabled:opacity-60"
      >
        <Icon name="phone" className="h-5 w-5" />
        Call Me to Discuss
      </button>
    </div>
  );
}
