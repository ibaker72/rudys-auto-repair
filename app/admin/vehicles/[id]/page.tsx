import Link from "next/link";
import { notFound } from "next/navigation";
import { getVehicle, getVehicleRepairOrders, getCustomer } from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { vehicleLabel, miles, shortDate, currency } from "@/lib/format";
import { estimateTotals } from "@/lib/estimate";

export default async function VehicleDetailPage({ params }: { params: { id: string } }) {
  const vehicle = await getVehicle(params.id);
  if (!vehicle) notFound();
  const [ros, customer] = await Promise.all([
    getVehicleRepairOrders(vehicle.id),
    vehicle.customerId ? getCustomer(vehicle.customerId) : Promise.resolve(null),
  ]);

  return (
    <>
      <Link href="/admin/vehicles" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-ink-900">
        <Icon name="chevron-left" className="h-4 w-4" /> Back to vehicles
      </Link>

      <PageHeader title={vehicleLabel(vehicle)} subtitle="Vehicle record & service timeline" />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-brand-orange">
              <Icon name="car" className="h-6 w-6" />
            </span>
            <dl className="mt-5 space-y-3 text-sm">
              <Row label="Owner">
                {customer ? (
                  <Link href={`/admin/customers/${customer.id}`} className="font-semibold text-brand-red hover:underline">
                    {customer.firstName} {customer.lastName}
                  </Link>
                ) : "Unassigned"}
              </Row>
              <Row label="Year / Make / Model">{vehicleLabel(vehicle)}</Row>
              <Row label="Trim">{vehicle.trim || "—"}</Row>
              <Row label="Color">{vehicle.color || "—"}</Row>
              <Row label="Plate">{vehicle.plate || "—"}</Row>
              <Row label="Mileage">{miles(vehicle.mileage)}</Row>
              <Row label="VIN"><span className="font-mono text-xs">{vehicle.vin || "—"}</span></Row>
            </dl>
            {vehicle.notes && (
              <div className="mt-4 rounded-xl bg-ink-50 p-3 text-sm text-ink-600">{vehicle.notes}</div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
            <Icon name="clock" className="h-4 w-4 text-brand-red" /> Service Timeline
          </h2>
          {ros.length === 0 ? (
            <EmptyState icon="clipboard-list" title="No service history yet" />
          ) : (
            <ol className="relative space-y-4 border-l-2 border-ink-200 pl-6">
              {ros.map((r) => (
                <li key={r.id} className="relative">
                  <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand-red bg-white" />
                  <Link
                    href={`/admin/repair-orders/${r.id}`}
                    className="block rounded-2xl border border-ink-200 bg-white p-5 transition hover:border-brand-red/30 hover:shadow-card"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-bold text-ink-900">RO #{r.roNumber}</p>
                      <StatusBadge kind="repair" status={r.status} />
                    </div>
                    <p className="mt-1 text-sm text-ink-600">{r.complaint || "—"}</p>
                    <div className="mt-3 flex items-center justify-between text-xs text-ink-500">
                      <span>{shortDate(r.createdAt)} · {miles(r.mileageIn)}</span>
                      <span className="font-semibold text-ink-900">{currency(estimateTotals(r.items).subtotal)}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-ink-400">{label}</dt>
      <dd className="text-right font-medium text-ink-700">{children}</dd>
    </div>
  );
}
