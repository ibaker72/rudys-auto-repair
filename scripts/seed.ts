/**
 * Development seed script.
 *
 * Populates a real Supabase project with the demo dataset. Safe to re-run
 * (uses upserts on stable IDs). NEVER run against production data.
 *
 * Usage:
 *   node --env-file=.env.local node_modules/.bin/tsx scripts/seed.ts
 *   (or)  npm run seed   # if your env vars are already exported
 */
import { createClient } from "@supabase/supabase-js";
import {
  seedCustomers,
  seedVehicles,
  seedAppointments,
  seedRepairOrders,
  seedReviewRequests,
  seedReminders,
} from "../lib/data/seed";

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to seed in production.");
  process.exit(1);
}
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Aborting.");
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false } });

async function main() {
  console.log("Seeding Rudy's Auto Repair OS…");

  await db.from("locations").upsert({
    id: "rudys-clifton",
    name: "Rudy's Auto Repair",
    street: "264 Clifton Ave",
    city: "Clifton",
    state: "NJ",
    zip: "07011",
  });

  await db.from("customers").upsert(
    seedCustomers.map((c) => ({
      id: c.id,
      location_id: c.locationId,
      first_name: c.firstName,
      last_name: c.lastName,
      phone: c.phone,
      email: c.email,
      marketing_opt_in: c.marketingOptIn,
      notes: c.notes,
    }))
  );

  await db.from("vehicles").upsert(
    seedVehicles.map((v) => ({
      id: v.id,
      location_id: v.locationId,
      customer_id: v.customerId,
      year: v.year,
      make: v.make,
      model: v.model,
      trim: v.trim,
      vin: v.vin,
      plate: v.plate,
      mileage: v.mileage,
      color: v.color,
      notes: v.notes,
    }))
  );

  await db.from("appointment_requests").upsert(
    seedAppointments.map((a) => ({
      id: a.id,
      location_id: a.locationId,
      customer_id: a.customerId,
      vehicle_id: a.vehicleId,
      first_name: a.firstName,
      last_name: a.lastName,
      phone: a.phone,
      email: a.email,
      vehicle_year: a.vehicleYear,
      vehicle_make: a.vehicleMake,
      vehicle_model: a.vehicleModel,
      mileage: a.mileage,
      service_slug: a.serviceSlug,
      service_needed: a.serviceNeeded,
      issue_description: a.issueDescription,
      preferred_date: a.preferredDate,
      preferred_time: a.preferredTime,
      drivable: a.drivable,
      needs_towing: a.needsTowing,
      consent: a.consent,
      status: a.status,
      source: a.source,
    }))
  );

  for (const r of seedRepairOrders) {
    await db.from("repair_orders").upsert({
      id: r.id,
      location_id: r.locationId,
      customer_id: r.customerId,
      vehicle_id: r.vehicleId,
      appointment_id: r.appointmentId,
      status: r.status,
      complaint: r.complaint,
      diagnosis: r.diagnosis,
      customer_notes: r.customerNotes,
      internal_notes: r.internalNotes,
      mileage_in: r.mileageIn,
      status_token: r.statusToken,
      promised_at: r.promisedAt,
      completed_at: r.completedAt,
    });
    if (r.items?.length) {
      await db.from("repair_order_items").upsert(
        r.items.map((i) => ({
          id: i.id,
          repair_order_id: r.id,
          type: i.type,
          description: i.description,
          quantity: i.quantity,
          unit_price: i.unitPrice,
          approved: i.approved,
          position: i.position,
        }))
      );
    }
    if (r.updates?.length) {
      await db.from("status_updates").upsert(
        r.updates.map((u) => ({
          id: u.id,
          repair_order_id: r.id,
          status: u.status,
          message: u.message,
          customer_visible: u.customerVisible,
          created_by: u.createdBy,
        }))
      );
    }
  }

  await db.from("review_requests").upsert(
    seedReviewRequests.map((r) => ({
      id: r.id,
      location_id: r.locationId,
      customer_id: r.customerId,
      repair_order_id: r.repairOrderId,
      channel: r.channel,
      status: r.status,
      sent_at: r.sentAt,
      clicked_at: r.clickedAt,
      reviewed_at: r.reviewedAt,
    }))
  );

  await db.from("maintenance_reminders").upsert(
    seedReminders.map((r) => ({
      id: r.id,
      location_id: r.locationId,
      customer_id: r.customerId,
      vehicle_id: r.vehicleId,
      title: r.title,
      due_date: r.dueDate,
      due_mileage: r.dueMileage,
      status: r.status,
    }))
  );

  console.log("✓ Seed complete.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
