import type {
  Customer,
  Vehicle,
  AppointmentRequest,
  RepairOrder,
  RepairOrderItem,
  StatusUpdate,
  ReviewRequest,
  MaintenanceReminder,
} from "@/lib/types";

/* Mappers from snake_case DB rows to camelCase domain objects. */

export const mapCustomer = (r: any): Customer => ({
  id: r.id,
  locationId: r.location_id,
  firstName: r.first_name,
  lastName: r.last_name,
  phone: r.phone,
  email: r.email,
  marketingOptIn: r.marketing_opt_in,
  notes: r.notes,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

export const mapVehicle = (r: any): Vehicle => ({
  id: r.id,
  locationId: r.location_id,
  customerId: r.customer_id,
  year: r.year,
  make: r.make,
  model: r.model,
  trim: r.trim,
  vin: r.vin,
  plate: r.plate,
  mileage: r.mileage,
  color: r.color,
  notes: r.notes,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

export const mapAppointment = (r: any): AppointmentRequest => ({
  id: r.id,
  locationId: r.location_id,
  customerId: r.customer_id,
  vehicleId: r.vehicle_id,
  firstName: r.first_name,
  lastName: r.last_name,
  phone: r.phone,
  email: r.email,
  vehicleYear: r.vehicle_year,
  vehicleMake: r.vehicle_make,
  vehicleModel: r.vehicle_model,
  mileage: r.mileage,
  serviceSlug: r.service_slug,
  serviceNeeded: r.service_needed,
  issueDescription: r.issue_description,
  preferredDate: r.preferred_date,
  preferredTime: r.preferred_time,
  drivable: r.drivable,
  needsTowing: r.needs_towing,
  consent: r.consent,
  status: r.status,
  source: r.source,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

export const mapItem = (r: any): RepairOrderItem => ({
  id: r.id,
  repairOrderId: r.repair_order_id,
  type: r.type,
  description: r.description,
  quantity: Number(r.quantity),
  unitPrice: Number(r.unit_price),
  approved: r.approved,
  position: r.position,
});

export const mapUpdate = (r: any): StatusUpdate => ({
  id: r.id,
  repairOrderId: r.repair_order_id,
  status: r.status,
  message: r.message,
  customerVisible: r.customer_visible,
  createdBy: r.created_by,
  createdAt: r.created_at,
});

export const mapRepairOrder = (r: any): RepairOrder => ({
  id: r.id,
  locationId: r.location_id,
  roNumber: r.ro_number,
  customerId: r.customer_id,
  vehicleId: r.vehicle_id,
  appointmentId: r.appointment_id,
  status: r.status,
  complaint: r.complaint,
  diagnosis: r.diagnosis,
  customerNotes: r.customer_notes,
  internalNotes: r.internal_notes,
  mileageIn: r.mileage_in,
  statusToken: r.status_token,
  promisedAt: r.promised_at,
  completedAt: r.completed_at,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
  customer: r.customers ? mapCustomer(r.customers) : r.customer ?? null,
  vehicle: r.vehicles ? mapVehicle(r.vehicles) : r.vehicle ?? null,
  items: Array.isArray(r.repair_order_items)
    ? r.repair_order_items.map(mapItem).sort((a: RepairOrderItem, b: RepairOrderItem) => a.position - b.position)
    : r.items ?? [],
  updates: Array.isArray(r.status_updates)
    ? r.status_updates.map(mapUpdate)
    : r.updates ?? [],
});

export const mapReview = (r: any): ReviewRequest => ({
  id: r.id,
  locationId: r.location_id,
  customerId: r.customer_id,
  repairOrderId: r.repair_order_id,
  channel: r.channel,
  status: r.status,
  sentAt: r.sent_at,
  clickedAt: r.clicked_at,
  reviewedAt: r.reviewed_at,
  createdAt: r.created_at,
  customer: r.customers ? mapCustomer(r.customers) : r.customer ?? null,
});

export const mapReminder = (r: any): MaintenanceReminder => ({
  id: r.id,
  locationId: r.location_id,
  customerId: r.customer_id,
  vehicleId: r.vehicle_id,
  templateId: r.template_id,
  title: r.title,
  dueDate: r.due_date,
  dueMileage: r.due_mileage,
  status: r.status,
  lastNotifiedAt: r.last_notified_at,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
  customer: r.customers ? mapCustomer(r.customers) : r.customer ?? null,
  vehicle: r.vehicles ? mapVehicle(r.vehicles) : r.vehicle ?? null,
});
