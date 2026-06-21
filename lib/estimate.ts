import type { RepairOrderItem } from "@/lib/types";

export interface EstimateTotals {
  labor: number;
  parts: number;
  fees: number;
  subtotal: number;
  /** Sum of items already marked approved. */
  approvedTotal: number;
}

const lineTotal = (i: RepairOrderItem) => Number(i.quantity) * Number(i.unitPrice);

/** Compute estimate totals from line items. Pure + safe for empty input. */
export function estimateTotals(items: RepairOrderItem[] = []): EstimateTotals {
  const totals: EstimateTotals = {
    labor: 0,
    parts: 0,
    fees: 0,
    subtotal: 0,
    approvedTotal: 0,
  };
  for (const item of items) {
    const total = lineTotal(item);
    if (item.type === "labor") totals.labor += total;
    else if (item.type === "part") totals.parts += total;
    else totals.fees += total;
    totals.subtotal += total;
    if (item.approved) totals.approvedTotal += total;
  }
  return totals;
}

export { lineTotal };
