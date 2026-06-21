import Link from "next/link";
import { listRepairOrders } from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { REPAIR_STATUS } from "@/lib/repair-status";
import { vehicleLabel, customerName, currency, relativeTime } from "@/lib/format";
import { estimateTotals } from "@/lib/estimate";
import type { RepairStatus, RepairOrder } from "@/lib/types";

/** Kanban columns (active workflow lanes). */
const COLUMNS: RepairStatus[] = [
  "intake",
  "diagnosing",
  "waiting_approval",
  "approved",
  "in_progress",
  "waiting_parts",
  "completed",
];

export default async function RepairOrdersPage() {
  const ros = await listRepairOrders();
  const grouped = new Map<RepairStatus, RepairOrder[]>();
  for (const c of COLUMNS) grouped.set(c, []);
  for (const r of ros) {
    if (grouped.has(r.status)) grouped.get(r.status)!.push(r);
  }

  return (
    <>
      <PageHeader
        title="Repair Orders"
        subtitle={`${ros.length} total · Kanban workflow`}
      />

      <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
        <div className="flex min-w-max gap-4">
          {COLUMNS.map((col) => {
            const items = grouped.get(col) ?? [];
            const meta = REPAIR_STATUS[col];
            return (
              <div key={col} className="w-72 shrink-0">
                <div className="mb-3 flex items-center justify-between">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.badge}`}>
                    {meta.label}
                  </span>
                  <span className="text-xs font-semibold text-ink-400">{items.length}</span>
                </div>
                <div className="space-y-3">
                  {items.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-ink-200 py-8 text-center text-xs text-ink-400">
                      Empty
                    </div>
                  ) : (
                    items.map((r) => (
                      <Link
                        key={r.id}
                        href={`/admin/repair-orders/${r.id}`}
                        className="block rounded-xl border border-ink-200 bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:border-brand-red/30 hover:shadow-card-lg"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-ink-400">#{r.roNumber}</span>
                          <span className="text-xs text-ink-400">{relativeTime(r.updatedAt)}</span>
                        </div>
                        <p className="mt-1 font-bold text-ink-900">{vehicleLabel(r.vehicle)}</p>
                        <p className="flex items-center gap-1 text-xs text-ink-500">
                          <Icon name="users" className="h-3 w-3" /> {customerName(r.customer)}
                        </p>
                        {r.complaint && (
                          <p className="mt-2 line-clamp-2 text-xs text-ink-600">{r.complaint}</p>
                        )}
                        <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2">
                          <span className="text-sm font-semibold text-ink-900">
                            {currency(estimateTotals(r.items).subtotal)}
                          </span>
                          <Icon name="chevron-right" className="h-4 w-4 text-ink-300" />
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
