/** Domain types mirroring the database schema (camelCase for app use). */

export type AppointmentStatus =
  | "new"
  | "contacted"
  | "scheduled"
  | "completed"
  | "no_show"
  | "canceled";

export type RepairStatus =
  | "intake"
  | "diagnosing"
  | "estimate_ready"
  | "waiting_approval"
  | "approved"
  | "in_progress"
  | "waiting_parts"
  | "completed"
  | "picked_up"
  | "canceled";

export type LineItemType = "labor" | "part" | "fee";
export type ReviewStatus = "pending" | "sent" | "clicked" | "reviewed" | "skipped";
export type ReminderStatus = "upcoming" | "due" | "overdue" | "completed" | "dismissed";
export type NotifyChannel = "email" | "sms";

export interface Customer {
  id: string;
  locationId: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  email?: string | null;
  marketingOptIn: boolean;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Vehicle {
  id: string;
  locationId: string;
  customerId?: string | null;
  year?: number | null;
  make?: string | null;
  model?: string | null;
  trim?: string | null;
  vin?: string | null;
  plate?: string | null;
  mileage?: number | null;
  color?: string | null;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AppointmentRequest {
  id: string;
  locationId: string;
  customerId?: string | null;
  vehicleId?: string | null;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string | null;
  vehicleYear?: number | null;
  vehicleMake?: string | null;
  vehicleModel?: string | null;
  mileage?: number | null;
  serviceSlug?: string | null;
  serviceNeeded?: string | null;
  issueDescription?: string | null;
  preferredDate?: string | null;
  preferredTime?: string | null;
  drivable?: boolean | null;
  needsTowing?: boolean | null;
  consent: boolean;
  status: AppointmentStatus;
  source?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RepairOrderItem {
  id: string;
  repairOrderId: string;
  type: LineItemType;
  description: string;
  quantity: number;
  unitPrice: number;
  approved?: boolean | null;
  position: number;
}

export interface StatusUpdate {
  id: string;
  repairOrderId: string;
  status?: RepairStatus | null;
  message: string;
  customerVisible: boolean;
  createdBy?: string | null;
  createdAt: string;
}

export interface RepairOrder {
  id: string;
  locationId: string;
  roNumber: number;
  customerId?: string | null;
  vehicleId?: string | null;
  appointmentId?: string | null;
  status: RepairStatus;
  complaint?: string | null;
  diagnosis?: string | null;
  customerNotes?: string | null;
  internalNotes?: string | null;
  mileageIn?: number | null;
  statusToken: string;
  promisedAt?: string | null;
  completedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  // Optional joined data
  customer?: Customer | null;
  vehicle?: Vehicle | null;
  items?: RepairOrderItem[];
  updates?: StatusUpdate[];
}

export interface ReviewRequest {
  id: string;
  locationId: string;
  customerId?: string | null;
  repairOrderId?: string | null;
  channel: NotifyChannel;
  status: ReviewStatus;
  sentAt?: string | null;
  clickedAt?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
  customer?: Customer | null;
}

export interface MaintenanceReminder {
  id: string;
  locationId: string;
  customerId?: string | null;
  vehicleId?: string | null;
  templateId?: string | null;
  title: string;
  dueDate?: string | null;
  dueMileage?: number | null;
  status: ReminderStatus;
  lastNotifiedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  customer?: Customer | null;
  vehicle?: Vehicle | null;
}

export interface LeadEvent {
  id: string;
  eventType: string;
  source?: string | null;
  medium?: string | null;
  campaign?: string | null;
  createdAt: string;
}
