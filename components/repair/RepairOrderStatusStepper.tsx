import { REPAIR_STATUS, REPAIR_STATUS_ORDER } from "@/lib/repair-status";
import type { RepairStatus } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

/** Visual progress stepper for a repair order's lifecycle. */
export function RepairOrderStatusStepper({ status }: { status: RepairStatus }) {
  if (status === "canceled") {
    return (
      <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-brand-red">
        This repair order has been canceled. Please contact us with any questions.
      </div>
    );
  }
  const currentIdx = REPAIR_STATUS_ORDER.indexOf(status);
  // Condensed milestone set for a clean customer-facing view.
  const milestones: RepairStatus[] = [
    "intake",
    "diagnosing",
    "waiting_approval",
    "in_progress",
    "completed",
    "picked_up",
  ];

  return (
    <ol className="space-y-0">
      {milestones.map((m, i) => {
        const mi = REPAIR_STATUS_ORDER.indexOf(m);
        const done = mi < currentIdx;
        const reached = mi <= currentIdx;
        const meta = REPAIR_STATUS[m];
        return (
          <li key={m} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                  reached
                    ? "border-success bg-success text-white"
                    : "border-ink-300 bg-white text-ink-400"
                }`}
              >
                {reached ? <Icon name="check" className="h-4 w-4" /> : <span className="text-xs font-bold">{i + 1}</span>}
              </span>
              {i < milestones.length - 1 && (
                <span className={`h-10 w-0.5 ${done ? "bg-success" : "bg-ink-200"}`} />
              )}
            </div>
            <div className="pb-6 pt-0.5">
              <p className={`text-sm font-bold ${reached ? "text-ink-900" : "text-ink-400"}`}>
                {meta.label}
                {m === status && (
                  <span className="ml-2 rounded-full bg-brand-red/10 px-2 py-0.5 text-[11px] font-semibold text-brand-red">
                    Current
                  </span>
                )}
              </p>
              <p className={`text-xs ${reached ? "text-ink-600" : "text-ink-400"}`}>{meta.customer}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
