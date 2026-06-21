import { listAppointments } from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { SearchBox, FilterPills } from "@/components/admin/SearchBox";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { shortDate, relativeTime } from "@/lib/format";

const STATUS_OPTIONS = [
  { label: "New", value: "new" },
  { label: "Contacted", value: "contacted" },
  { label: "Scheduled", value: "scheduled" },
  { label: "Completed", value: "completed" },
];

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: { q?: string; status?: string };
}) {
  const all = await listAppointments();
  const q = (searchParams.q ?? "").toLowerCase();
  const status = searchParams.status ?? "";

  const rows = all.filter((a) => {
    if (status && a.status !== status) return false;
    if (!q) return true;
    return [a.firstName, a.lastName, a.phone, a.email, a.serviceNeeded, a.vehicleMake, a.vehicleModel]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q));
  });

  return (
    <>
      <PageHeader title="Appointments" subtitle={`${all.length} total requests`} />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBox placeholder="Search name, phone, vehicle…" />
        <FilterPills options={STATUS_OPTIONS} />
      </div>

      {rows.length === 0 ? (
        <EmptyState icon="calendar" title="No appointment requests" description="New requests from the website will appear here." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-ink-100 bg-ink-50 text-left text-xs uppercase tracking-wider text-ink-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Customer</th>
                  <th className="px-5 py-3 font-semibold">Vehicle</th>
                  <th className="px-5 py-3 font-semibold">Service</th>
                  <th className="px-5 py-3 font-semibold">Preferred</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Requested</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {rows.map((a) => (
                  <tr key={a.id} className="hover:bg-ink-50">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-ink-900">{a.firstName} {a.lastName}</p>
                      <p className="flex items-center gap-1 text-xs text-ink-500">
                        <Icon name="phone" className="h-3 w-3" /> {a.phone}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-ink-700">
                      {[a.vehicleYear, a.vehicleMake, a.vehicleModel].filter(Boolean).join(" ") || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-ink-700">{a.serviceNeeded || "—"}</td>
                    <td className="px-5 py-3.5 text-ink-700">
                      {a.preferredDate ? shortDate(a.preferredDate) : "—"}
                      {a.preferredTime ? ` · ${a.preferredTime}` : ""}
                    </td>
                    <td className="px-5 py-3.5"><StatusBadge kind="appointment" status={a.status} /></td>
                    <td className="px-5 py-3.5 text-xs text-ink-400">{relativeTime(a.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
