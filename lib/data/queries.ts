import "server-only";
import { getServiceClient } from "@/lib/supabase/server";
import {
  mapAppointment,
  mapCustomer,
  mapVehicle,
  mapRepairOrder,
  mapReview,
  mapReminder,
} from "./map";
import {
  seedAppointments,
  seedCustomers,
  seedVehicles,
  seedRepairOrders,
  seedReviewRequests,
  seedReminders,
} from "./seed";
import type {
  AppointmentRequest,
  Customer,
  Vehicle,
  RepairOrder,
  ReviewRequest,
  MaintenanceReminder,
} from "@/lib/types";

/**
 * Read layer for the admin OS and customer portal.
 *
 * Every function uses Supabase when configured and falls back to the in-memory
 * seed dataset otherwise — so the entire platform is navigable and demoable
 * with zero external setup, and "just works" once the database is connected.
 */

const RO_SELECT =
  "*, customers(*), vehicles(*), repair_order_items(*), status_updates(*)";

// ── Appointments ────────────────────────────────────────────────────────────
export async function listAppointments(): Promise<AppointmentRequest[]> {
  const db = getServiceClient();
  if (!db) return seedAppointments;
  const { data, error } = await db
    .from("appointment_requests")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error || !data) return seedAppointments;
  return data.map(mapAppointment);
}

export async function getAppointment(id: string): Promise<AppointmentRequest | null> {
  const db = getServiceClient();
  if (!db) return seedAppointments.find((a) => a.id === id) ?? null;
  const { data } = await db.from("appointment_requests").select("*").eq("id", id).single();
  return data ? mapAppointment(data) : null;
}

// ── Customers ───────────────────────────────────────────────────────────────
export async function listCustomers(): Promise<Customer[]> {
  const db = getServiceClient();
  if (!db) return seedCustomers;
  const { data, error } = await db
    .from("customers")
    .select("*")
    .order("last_name", { ascending: true })
    .limit(500);
  if (error || !data) return seedCustomers;
  return data.map(mapCustomer);
}

export async function getCustomer(id: string): Promise<Customer | null> {
  const db = getServiceClient();
  if (!db) return seedCustomers.find((c) => c.id === id) ?? null;
  const { data } = await db.from("customers").select("*").eq("id", id).single();
  return data ? mapCustomer(data) : null;
}

export async function getCustomerVehicles(customerId: string): Promise<Vehicle[]> {
  const db = getServiceClient();
  if (!db) return seedVehicles.filter((v) => v.customerId === customerId);
  const { data } = await db.from("vehicles").select("*").eq("customer_id", customerId);
  return (data ?? []).map(mapVehicle);
}

export async function getCustomerRepairOrders(customerId: string): Promise<RepairOrder[]> {
  const db = getServiceClient();
  if (!db) return seedRepairOrders.filter((r) => r.customerId === customerId);
  const { data } = await db
    .from("repair_orders")
    .select(RO_SELECT)
    .eq("customer_id", customerId)
    .order("created_at", { ascending: false });
  return (data ?? []).map(mapRepairOrder);
}

// ── Vehicles ────────────────────────────────────────────────────────────────
export async function listVehicles(): Promise<Vehicle[]> {
  const db = getServiceClient();
  if (!db) return seedVehicles;
  const { data, error } = await db
    .from("vehicles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error || !data) return seedVehicles;
  return data.map(mapVehicle);
}

export async function getVehicle(id: string): Promise<Vehicle | null> {
  const db = getServiceClient();
  if (!db) return seedVehicles.find((v) => v.id === id) ?? null;
  const { data } = await db.from("vehicles").select("*").eq("id", id).single();
  return data ? mapVehicle(data) : null;
}

export async function getVehicleRepairOrders(vehicleId: string): Promise<RepairOrder[]> {
  const db = getServiceClient();
  if (!db) return seedRepairOrders.filter((r) => r.vehicleId === vehicleId);
  const { data } = await db
    .from("repair_orders")
    .select(RO_SELECT)
    .eq("vehicle_id", vehicleId)
    .order("created_at", { ascending: false });
  return (data ?? []).map(mapRepairOrder);
}

// ── Repair Orders ───────────────────────────────────────────────────────────
export async function listRepairOrders(): Promise<RepairOrder[]> {
  const db = getServiceClient();
  if (!db) return seedRepairOrders;
  const { data, error } = await db
    .from("repair_orders")
    .select(RO_SELECT)
    .order("created_at", { ascending: false })
    .limit(300);
  if (error || !data) return seedRepairOrders;
  return data.map(mapRepairOrder);
}

export async function getRepairOrder(id: string): Promise<RepairOrder | null> {
  const db = getServiceClient();
  if (!db) return seedRepairOrders.find((r) => r.id === id) ?? null;
  const { data } = await db.from("repair_orders").select(RO_SELECT).eq("id", id).single();
  return data ? mapRepairOrder(data) : null;
}

/** Customer status portal lookup by secure token (customer-visible data only). */
export async function getRepairOrderByToken(token: string): Promise<RepairOrder | null> {
  const db = getServiceClient();
  if (!db) return seedRepairOrders.find((r) => r.statusToken === token) ?? null;
  const { data } = await db
    .from("repair_orders")
    .select(RO_SELECT)
    .eq("status_token", token)
    .single();
  return data ? mapRepairOrder(data) : null;
}

// ── Reviews ─────────────────────────────────────────────────────────────────
export async function listReviewRequests(): Promise<ReviewRequest[]> {
  const db = getServiceClient();
  if (!db) return seedReviewRequests;
  const { data, error } = await db
    .from("review_requests")
    .select("*, customers(*)")
    .order("created_at", { ascending: false })
    .limit(300);
  if (error || !data) return seedReviewRequests;
  return data.map(mapReview);
}

// ── Maintenance Reminders ───────────────────────────────────────────────────
export async function listReminders(): Promise<MaintenanceReminder[]> {
  const db = getServiceClient();
  if (!db) return seedReminders;
  const { data, error } = await db
    .from("maintenance_reminders")
    .select("*, customers(*), vehicles(*)")
    .order("due_date", { ascending: true })
    .limit(300);
  if (error || !data) return seedReminders;
  return data.map(mapReminder);
}
