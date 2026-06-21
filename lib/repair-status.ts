import type { RepairStatus, AppointmentStatus, ReviewStatus, ReminderStatus } from "@/lib/types";

export interface StatusMeta {
  label: string;
  /** Tailwind classes for a badge. */
  badge: string;
  /** Short customer-friendly description. */
  customer: string;
}

export const REPAIR_STATUS_ORDER: RepairStatus[] = [
  "intake",
  "diagnosing",
  "estimate_ready",
  "waiting_approval",
  "approved",
  "in_progress",
  "waiting_parts",
  "completed",
  "picked_up",
];

export const REPAIR_STATUS: Record<RepairStatus, StatusMeta> = {
  intake: {
    label: "Intake",
    badge: "bg-ink-100 text-ink-700",
    customer: "We've received your vehicle.",
  },
  diagnosing: {
    label: "Diagnosing",
    badge: "bg-blue-100 text-blue-700",
    customer: "Our technician is inspecting your vehicle.",
  },
  estimate_ready: {
    label: "Estimate Ready",
    badge: "bg-amber-100 text-amber-700",
    customer: "Your estimate is being finalized.",
  },
  waiting_approval: {
    label: "Waiting Approval",
    badge: "bg-orange-100 text-brand-orange",
    customer: "Please review and approve your estimate.",
  },
  approved: {
    label: "Approved",
    badge: "bg-emerald-100 text-emerald-700",
    customer: "Thanks! Your repair is approved.",
  },
  in_progress: {
    label: "In Progress",
    badge: "bg-indigo-100 text-indigo-700",
    customer: "We're working on your vehicle now.",
  },
  waiting_parts: {
    label: "Waiting Parts",
    badge: "bg-purple-100 text-purple-700",
    customer: "We're waiting on parts to arrive.",
  },
  completed: {
    label: "Completed",
    badge: "bg-success/10 text-success",
    customer: "Your vehicle is ready for pickup!",
  },
  picked_up: {
    label: "Picked Up",
    badge: "bg-ink-100 text-ink-600",
    customer: "Thanks for choosing us!",
  },
  canceled: {
    label: "Canceled",
    badge: "bg-red-100 text-brand-red",
    customer: "This repair order was canceled.",
  },
};

export const APPOINTMENT_STATUS: Record<AppointmentStatus, StatusMeta> = {
  new: { label: "New", badge: "bg-brand-red/10 text-brand-red", customer: "" },
  contacted: { label: "Contacted", badge: "bg-blue-100 text-blue-700", customer: "" },
  scheduled: { label: "Scheduled", badge: "bg-indigo-100 text-indigo-700", customer: "" },
  completed: { label: "Completed", badge: "bg-success/10 text-success", customer: "" },
  no_show: { label: "No Show", badge: "bg-amber-100 text-amber-700", customer: "" },
  canceled: { label: "Canceled", badge: "bg-ink-100 text-ink-500", customer: "" },
};

export const REVIEW_STATUS: Record<ReviewStatus, StatusMeta> = {
  pending: { label: "Pending", badge: "bg-ink-100 text-ink-600", customer: "" },
  sent: { label: "Sent", badge: "bg-blue-100 text-blue-700", customer: "" },
  clicked: { label: "Clicked", badge: "bg-indigo-100 text-indigo-700", customer: "" },
  reviewed: { label: "Reviewed", badge: "bg-success/10 text-success", customer: "" },
  skipped: { label: "Skipped", badge: "bg-ink-100 text-ink-500", customer: "" },
};

export const REMINDER_STATUS: Record<ReminderStatus, StatusMeta> = {
  upcoming: { label: "Upcoming", badge: "bg-blue-100 text-blue-700", customer: "" },
  due: { label: "Due", badge: "bg-amber-100 text-amber-700", customer: "" },
  overdue: { label: "Overdue", badge: "bg-red-100 text-brand-red", customer: "" },
  completed: { label: "Completed", badge: "bg-success/10 text-success", customer: "" },
  dismissed: { label: "Dismissed", badge: "bg-ink-100 text-ink-500", customer: "" },
};

export function repairProgress(status: RepairStatus): number {
  if (status === "canceled") return 0;
  const idx = REPAIR_STATUS_ORDER.indexOf(status);
  if (idx < 0) return 0;
  return Math.round(((idx + 1) / REPAIR_STATUS_ORDER.length) * 100);
}
