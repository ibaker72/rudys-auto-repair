import Link from "next/link";
import { notFound } from "next/navigation";
import { getRepairOrder } from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EstimateTable } from "@/components/repair/EstimateTable";
import { StatusChanger, NoteForm } from "@/components/admin/RepairControls";
import { Icon } from "@/components/ui/Icon";
import { env } from "@/lib/env";
import { vehicleLabel, customerName, dateTime, shortDate, miles } from "@/lib/format";

export default async function RepairOrderDetailPage({ params }: { params: { id: string } }) {
  const ro = await getRepairOrder(params.id);
  if (!ro) notFound();

  const updates = (ro.updates ?? []).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const statusUrl = `${env.siteUrl}/status/${ro.statusToken}`;

  return (
    <>
      <Link href="/admin/repair-orders" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-ink-900">
        <Icon name="chevron-left" className="h-4 w-4" /> Back to board
      </Link>

      <PageHeader
        title={`RO #${ro.roNumber}`}
        subtitle={vehicleLabel(ro.vehicle)}
        action={<StatusBadge kind="repair" status={ro.status} />}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-ink-500">Complaint & Diagnosis</h2>
            <div className="mt-3 space-y-3 text-sm">
              <div>
                <p className="text-xs font-semibold text-ink-400">Customer complaint</p>
                <p className="text-ink-800">{ro.complaint || "—"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-ink-400">Technician diagnosis</p>
                <p className="text-ink-800">{ro.diagnosis || "—"}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-500">Estimate</h2>
            <EstimateTable items={ro.items ?? []} />
          </div>

          {/* Timeline + note form */}
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-ink-500">Timeline</h2>
            <div className="mt-4">
              <NoteForm roId={ro.id} />
            </div>
            <ul className="mt-6 space-y-4">
              {updates.map((u) => (
                <li key={u.id} className="flex gap-3">
                  <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${u.customerVisible ? "bg-brand-red" : "bg-ink-300"}`} />
                  <div>
                    <p className="text-sm text-ink-800">{u.message}</p>
                    <p className="text-xs text-ink-400">
                      {dateTime(u.createdAt)} · {u.createdBy || "Staff"}
                      {!u.customerVisible && " · internal"}
                    </p>
                  </div>
                </li>
              ))}
              {updates.length === 0 && <li className="text-sm text-ink-400">No updates yet.</li>}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ink-500">Status</h2>
            <StatusChanger roId={ro.id} current={ro.status} />
          </div>

          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ink-500">Customer & Vehicle</h2>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Icon name="users" className="h-4 w-4 text-ink-400" />
                {ro.customerId ? (
                  <Link href={`/admin/customers/${ro.customerId}`} className="font-semibold text-brand-red hover:underline">
                    {customerName(ro.customer)}
                  </Link>
                ) : customerName(ro.customer)}
              </li>
              {ro.customer?.phone && (
                <li className="flex items-center gap-2 text-ink-700"><Icon name="phone" className="h-4 w-4 text-ink-400" /> {ro.customer.phone}</li>
              )}
              <li className="flex items-center gap-2">
                <Icon name="car" className="h-4 w-4 text-ink-400" />
                {ro.vehicleId ? (
                  <Link href={`/admin/vehicles/${ro.vehicleId}`} className="font-semibold text-brand-red hover:underline">
                    {vehicleLabel(ro.vehicle)}
                  </Link>
                ) : vehicleLabel(ro.vehicle)}
              </li>
              <li className="flex items-center gap-2 text-ink-700"><Icon name="gauge" className="h-4 w-4 text-ink-400" /> {miles(ro.mileageIn)}</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ink-500">Details</h2>
            <ul className="space-y-2 text-sm text-ink-700">
              <li className="flex justify-between"><span className="text-ink-400">Created</span> {shortDate(ro.createdAt)}</li>
              <li className="flex justify-between"><span className="text-ink-400">Promised</span> {ro.promisedAt ? dateTime(ro.promisedAt) : "—"}</li>
              <li className="flex justify-between"><span className="text-ink-400">Completed</span> {ro.completedAt ? shortDate(ro.completedAt) : "—"}</li>
            </ul>
            {ro.internalNotes && (
              <div className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                <p className="mb-1 font-semibold">Internal notes</p>
                {ro.internalNotes}
              </div>
            )}
          </div>

          <a
            href={statusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl border border-ink-200 bg-white p-4 text-sm font-semibold text-ink-700 hover:border-brand-red/30 hover:text-brand-red"
          >
            <Icon name="external-link" className="h-4 w-4" />
            View customer status portal
          </a>
        </div>
      </div>
    </>
  );
}
