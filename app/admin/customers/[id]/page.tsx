import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCustomer,
  getCustomerVehicles,
  getCustomerRepairOrders,
  listReviewRequests,
  listReminders,
} from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { CustomerVehicleCard } from "@/components/admin/CustomerVehicleCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { initials, shortDate, vehicleLabel, currency } from "@/lib/format";
import { estimateTotals } from "@/lib/estimate";

export default async function CustomerDetailPage({ params }: { params: { id: string } }) {
  const customer = await getCustomer(params.id);
  if (!customer) notFound();

  const [vehicles, ros, reviews, reminders] = await Promise.all([
    getCustomerVehicles(customer.id),
    getCustomerRepairOrders(customer.id),
    listReviewRequests(),
    listReminders(),
  ]);

  const custReviews = reviews.filter((r) => r.customerId === customer.id);
  const custReminders = reminders.filter((r) => r.customerId === customer.id);

  return (
    <>
      <Link href="/admin/customers" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-ink-900">
        <Icon name="chevron-left" className="h-4 w-4" /> Back to customers
      </Link>

      <PageHeader title={`${customer.firstName} ${customer.lastName}`} subtitle="Customer profile & history" />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile sidebar */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-red/10 text-lg font-bold text-brand-red">
                {initials(customer.firstName, customer.lastName)}
              </span>
              <div>
                <p className="font-bold text-ink-900">{customer.firstName} {customer.lastName}</p>
                <p className="text-xs text-ink-500">Customer since {shortDate(customer.createdAt)}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-center gap-2 text-ink-700">
                <Icon name="phone" className="h-4 w-4 text-ink-400" /> {customer.phone || "—"}
              </li>
              <li className="flex items-center gap-2 break-all text-ink-700">
                <Icon name="mail" className="h-4 w-4 text-ink-400" /> {customer.email || "—"}
              </li>
              <li className="flex items-center gap-2 text-ink-700">
                <Icon name="bell" className="h-4 w-4 text-ink-400" />
                {customer.marketingOptIn ? "Opted in to marketing" : "Not opted in"}
              </li>
            </ul>
            {customer.notes && (
              <div className="mt-4 rounded-xl bg-ink-50 p-3 text-sm text-ink-600">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-400">Notes</p>
                {customer.notes}
              </div>
            )}
          </div>

          {/* Reminders */}
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ink-500">Maintenance</h2>
            {custReminders.length === 0 ? (
              <p className="text-sm text-ink-500">No reminders.</p>
            ) : (
              <ul className="space-y-2">
                {custReminders.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-ink-700">{r.title}</span>
                    <StatusBadge kind="reminder" status={r.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Main content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Vehicles */}
          <section>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
              <Icon name="car" className="h-4 w-4 text-brand-red" /> Vehicles ({vehicles.length})
            </h2>
            {vehicles.length === 0 ? (
              <EmptyState icon="car" title="No vehicles on file" />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {vehicles.map((v) => (
                  <CustomerVehicleCard key={v.id} vehicle={v} />
                ))}
              </div>
            )}
          </section>

          {/* Repair history */}
          <section>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
              <Icon name="clipboard-list" className="h-4 w-4 text-brand-red" /> Repair History ({ros.length})
            </h2>
            {ros.length === 0 ? (
              <EmptyState icon="clipboard-list" title="No repair orders yet" />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white">
                <ul className="divide-y divide-ink-100">
                  {ros.map((r) => (
                    <li key={r.id}>
                      <Link href={`/admin/repair-orders/${r.id}`} className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-ink-50">
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink-900">
                            #{r.roNumber} · {vehicleLabel(r.vehicle)}
                          </p>
                          <p className="truncate text-xs text-ink-500">
                            {r.complaint || "—"} · {shortDate(r.createdAt)}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="text-sm font-semibold text-ink-900">
                            {currency(estimateTotals(r.items).subtotal)}
                          </span>
                          <StatusBadge kind="repair" status={r.status} />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Reviews */}
          <section>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
              <Icon name="star" className="h-4 w-4 text-brand-red" /> Review Requests ({custReviews.length})
            </h2>
            {custReviews.length === 0 ? (
              <EmptyState icon="star" title="No review requests" />
            ) : (
              <div className="flex flex-wrap gap-2">
                {custReviews.map((r) => (
                  <span key={r.id} className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-sm">
                    {r.channel === "sms" ? "SMS" : "Email"} <StatusBadge kind="review" status={r.status} />
                  </span>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
