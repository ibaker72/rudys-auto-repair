import Link from "next/link";
import { listVehicles, listCustomers } from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { SearchBox } from "@/components/admin/SearchBox";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { vehicleLabel, miles, customerName } from "@/lib/format";

export default async function VehiclesPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const [all, customers] = await Promise.all([listVehicles(), listCustomers()]);
  const byId = new Map(customers.map((c) => [c.id, c]));
  const q = (searchParams.q ?? "").toLowerCase();
  const rows = all.filter((v) =>
    !q
      ? true
      : [v.make, v.model, v.vin, v.plate, String(v.year)]
          .filter(Boolean)
          .some((x) => String(x).toLowerCase().includes(q))
  );

  return (
    <>
      <PageHeader title="Vehicles" subtitle={`${all.length} on file`} />
      <div className="mb-4">
        <SearchBox placeholder="Search make, model, VIN, plate…" />
      </div>

      {rows.length === 0 ? (
        <EmptyState icon="car" title="No vehicles found" />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((v) => (
            <Link
              key={v.id}
              href={`/admin/vehicles/${v.id}`}
              className="rounded-2xl border border-ink-200 bg-white p-5 transition hover:border-brand-red/30 hover:shadow-card"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-brand-orange">
                  <Icon name="car" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-bold text-ink-900">{vehicleLabel(v)}</p>
                  <p className="truncate text-xs text-ink-500">
                    {v.customerId ? customerName(byId.get(v.customerId)) : "Unassigned"}
                  </p>
                </div>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-500">
                <div><dt className="text-ink-400">Plate</dt><dd className="font-medium text-ink-700">{v.plate || "—"}</dd></div>
                <div><dt className="text-ink-400">Mileage</dt><dd className="font-medium text-ink-700">{miles(v.mileage)}</dd></div>
                <div className="col-span-2"><dt className="text-ink-400">VIN</dt><dd className="truncate font-mono text-[11px] text-ink-700">{v.vin || "—"}</dd></div>
              </dl>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
