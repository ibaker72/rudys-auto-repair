import { listReminders } from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { MetricCard } from "@/components/admin/MetricCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { customerName, vehicleLabel, shortDate, miles } from "@/lib/format";
import type { MaintenanceReminder, ReminderStatus } from "@/lib/types";

const SECTIONS: { key: string; title: string; statuses: ReminderStatus[]; icon: string }[] = [
  { key: "overdue", title: "Overdue", statuses: ["overdue"], icon: "alert-triangle" },
  { key: "due", title: "Due Now", statuses: ["due"], icon: "clock" },
  { key: "upcoming", title: "Upcoming", statuses: ["upcoming"], icon: "calendar" },
  { key: "completed", title: "Completed", statuses: ["completed", "dismissed"], icon: "check" },
];

function ReminderRow({ r }: { r: MaintenanceReminder }) {
  return (
    <li className="flex items-center justify-between gap-3 px-5 py-3.5">
      <div className="min-w-0">
        <p className="truncate font-semibold text-ink-900">{r.title}</p>
        <p className="truncate text-xs text-ink-500">
          {customerName(r.customer)} · {vehicleLabel(r.vehicle)}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1 text-right">
        <StatusBadge kind="reminder" status={r.status} />
        <span className="text-xs text-ink-400">
          {r.dueDate ? shortDate(r.dueDate) : ""}
          {r.dueMileage ? ` · ${miles(r.dueMileage)}` : ""}
        </span>
      </div>
    </li>
  );
}

export default async function RemindersPage() {
  const all = await listReminders();
  const count = (statuses: ReminderStatus[]) =>
    all.filter((r) => statuses.includes(r.status)).length;

  return (
    <>
      <PageHeader title="Maintenance Reminders" subtitle="Retention engine — keep customers coming back" />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Overdue" value={count(["overdue"])} icon="alert-triangle" accent="red" />
        <MetricCard label="Due Now" value={count(["due"])} icon="clock" accent="orange" />
        <MetricCard label="Upcoming" value={count(["upcoming"])} icon="calendar" accent="blue" />
        <MetricCard label="Completed" value={count(["completed", "dismissed"])} icon="check" accent="green" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {SECTIONS.map((section) => {
          const items = all.filter((r) => section.statuses.includes(r.status));
          return (
            <div key={section.key} className="rounded-2xl border border-ink-200 bg-white">
              <div className="flex items-center gap-2 border-b border-ink-100 px-5 py-4">
                <Icon name={section.icon} className="h-4 w-4 text-brand-red" />
                <h2 className="font-bold text-ink-900">{section.title}</h2>
                <span className="ml-auto text-xs font-semibold text-ink-400">{items.length}</span>
              </div>
              {items.length === 0 ? (
                <div className="p-5">
                  <EmptyState icon={section.icon} title={`Nothing ${section.title.toLowerCase()}`} />
                </div>
              ) : (
                <ul className="divide-y divide-ink-100">
                  {items.map((r) => (
                    <ReminderRow key={r.id} r={r} />
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
