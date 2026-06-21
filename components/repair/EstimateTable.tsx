import type { RepairOrderItem } from "@/lib/types";
import { estimateTotals, lineTotal } from "@/lib/estimate";
import { currency } from "@/lib/format";

const TYPE_LABEL: Record<string, string> = { labor: "Labor", part: "Part", fee: "Fee" };

export function EstimateTable({ items }: { items: RepairOrderItem[] }) {
  const totals = estimateTotals(items);
  if (!items.length) {
    return <p className="text-sm text-ink-500">No estimate line items yet.</p>;
  }
  return (
    <div className="overflow-hidden rounded-xl border border-ink-200">
      <table className="w-full text-sm">
        <thead className="bg-ink-50 text-left text-xs uppercase tracking-wider text-ink-500">
          <tr>
            <th className="px-4 py-2.5 font-semibold">Item</th>
            <th className="px-4 py-2.5 font-semibold">Type</th>
            <th className="px-4 py-2.5 text-right font-semibold">Qty</th>
            <th className="px-4 py-2.5 text-right font-semibold">Unit</th>
            <th className="px-4 py-2.5 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {items.map((it) => (
            <tr key={it.id}>
              <td className="px-4 py-3 font-medium text-ink-900">{it.description}</td>
              <td className="px-4 py-3 text-ink-500">{TYPE_LABEL[it.type] ?? it.type}</td>
              <td className="px-4 py-3 text-right tabular-nums text-ink-700">{it.quantity}</td>
              <td className="px-4 py-3 text-right tabular-nums text-ink-700">{currency(it.unitPrice)}</td>
              <td className="px-4 py-3 text-right tabular-nums font-semibold text-ink-900">
                {currency(lineTotal(it))}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="bg-ink-50">
          <tr className="text-ink-600">
            <td colSpan={4} className="px-4 py-2 text-right text-xs">Labor</td>
            <td className="px-4 py-2 text-right tabular-nums">{currency(totals.labor)}</td>
          </tr>
          <tr className="text-ink-600">
            <td colSpan={4} className="px-4 py-2 text-right text-xs">Parts</td>
            <td className="px-4 py-2 text-right tabular-nums">{currency(totals.parts)}</td>
          </tr>
          <tr className="text-ink-600">
            <td colSpan={4} className="px-4 py-2 text-right text-xs">Fees</td>
            <td className="px-4 py-2 text-right tabular-nums">{currency(totals.fees)}</td>
          </tr>
          <tr className="border-t border-ink-200 text-base font-bold text-ink-900">
            <td colSpan={4} className="px-4 py-3 text-right">Estimated Total</td>
            <td className="px-4 py-3 text-right tabular-nums">{currency(totals.subtotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
