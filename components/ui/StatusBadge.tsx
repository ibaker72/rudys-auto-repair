import {
  REPAIR_STATUS,
  APPOINTMENT_STATUS,
  REVIEW_STATUS,
  REMINDER_STATUS,
} from "@/lib/repair-status";
import type {
  RepairStatus,
  AppointmentStatus,
  ReviewStatus,
  ReminderStatus,
} from "@/lib/types";

type Kind = "repair" | "appointment" | "review" | "reminder";

const SOURCES = {
  repair: REPAIR_STATUS,
  appointment: APPOINTMENT_STATUS,
  review: REVIEW_STATUS,
  reminder: REMINDER_STATUS,
} as const;

export function StatusBadge({
  kind,
  status,
}: {
  kind: Kind;
  status: RepairStatus | AppointmentStatus | ReviewStatus | ReminderStatus;
}) {
  const meta = (SOURCES[kind] as Record<string, { label: string; badge: string }>)[status];
  if (!meta) return null;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.badge}`}
    >
      {meta.label}
    </span>
  );
}
