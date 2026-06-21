import Link from "next/link";
import {
  listAppointments,
  listRepairOrders,
  listReviewRequests,
  listReminders,
  listCustomers,
  listVehicles,
} from "@/lib/data/queries";
import { hasDatabase } from "@/lib/env";
import { MetricCard } from "@/components/admin/MetricCard";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Icon } from "@/components/ui/Icon";
import { vehicleLabel, customerName, relativeTime, shortDate } from "@/lib/format";

export default async function AdminDashboard() {
  const [appts, ros, reviews, reminders, customers, vehicles] = await Promise.all([
    listAppointments(),
    listRepairOrders(),
    listReviewRequests(),
    listReminders(),
    listCustomers(),
    listVehicles(),
  ]);

  const newLeads = appts.filter((a) => a.status === "new").length;
  const inProgress = ros.filter((r) =>
    ["in_progress", "approved", "waiting_parts", "diagnosing", "intake"].includes(r.status)
  ).length;
  const waitingApproval = ros.filter(
    (r) => r.status === "waiting_approval" || r.status === "estimate_ready"
  ).length;
  const completed = ros.filter((r) => r.status === "completed" || r.status === "picked_up").length;
  const pendingReviews = reviews.filter((r) => r.status === "pending" || r.status === "sent").length;
  const upcomingReminders = reminders.filter(
    (r) => r.status === "upcoming" || r.status === "due" || r.status === "overdue"
  ).length;

  const recentAppts = appts.slice(0, 5);
  const actionRos = ros
    .filter((r) => r.status === "waiting_approval" || r.status === "in_progress")
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Today at Rudy's Auto Repair"
        action={
          <Link
            href="/admin/appointments"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            <Icon name="calendar" className="h-4 w-4" /> View Leads
          </Link>
        }
      />

      {!hasDatabase && (
        <div className="mb-6 flex items-start gap-2 rounded-xl border border-brand-orange/30 bg-brand-orange/5 p-4 text-sm text-brand-orange">
          <Icon name="alert-triangle" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Demo mode.</strong> Supabase isn&apos;t configured, so you&apos;re viewing seed
            data. Add your Supabase keys to <code>.env.local</code> to go live.
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="New Leads" value={newLeads} icon="calendar" accent="red" href="/admin/appointments?status=new" />
        <MetricCard label="Waiting Approval" value={waitingApproval} icon="file-check" accent="orange" href="/admin/repair-orders?status=waiting_approval" />
        <MetricCard label="In Progress" value={inProgress} icon="wrench" accent="blue" href="/admin/repair-orders" />
        <MetricCard label="Completed" value={completed} icon="check" accent="green" href="/admin/repair-orders?status=completed" />
        <MetricCard label="Customers" value={customers.length} icon="users" href="/admin/customers" />
        <MetricCard label="Vehicles" value={vehicles.length} icon="car" href="/admin/vehicles" />
        <MetricCard label="Pending Reviews" value={pendingReviews} icon="star" accent="orange" href="/admin/reviews" />
        <MetricCard label="Maintenance Due" value={upcomingReminders} icon="bell" accent="blue" href="/admin/reminders" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Recent leads */}
        <div className="rounded-2xl border border-ink-200 bg-white">
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <h2 className="font-bold text-ink-900">Recent Appointment Requests</h2>
            <Link href="/admin/appointments" className="text-sm font-semibold text-brand-red hover:underline">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-ink-100">
            {recentAppts.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink-900">
                    {a.firstName} {a.lastName}
                  </p>
                  <p className="truncate text-xs text-ink-500">
                    {a.serviceNeeded || "General service"} ·{" "}
                    {[a.vehicleYear, a.vehicleMake, a.vehicleModel].filter(Boolean).join(" ") || "—"}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <StatusBadge kind="appointment" status={a.status} />
                  <span className="text-xs text-ink-400">{relativeTime(a.createdAt)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Action needed */}
        <div className="rounded-2xl border border-ink-200 bg-white">
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <h2 className="font-bold text-ink-900">Repair Orders Needing Attention</h2>
            <Link href="/admin/repair-orders" className="text-sm font-semibold text-brand-red hover:underline">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-ink-100">
            {actionRos.map((r) => (
              <li key={r.id}>
                <Link href={`/admin/repair-orders/${r.id}`} className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-ink-50">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink-900">
                      #{r.roNumber} · {vehicleLabel(r.vehicle)}
                    </p>
                    <p className="truncate text-xs text-ink-500">
                      {customerName(r.customer)} · promised {shortDate(r.promisedAt)}
                    </p>
                  </div>
                  <StatusBadge kind="repair" status={r.status} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
