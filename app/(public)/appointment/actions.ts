"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { appointmentSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { getServiceClient, getAnonClient } from "@/lib/supabase/server";
import { notify } from "@/lib/notifications/notify";
import { RUDYS } from "@/lib/business/rudys";
import { env } from "@/lib/env";
import { getService } from "@/lib/business/rudys";

export interface AppointmentState {
  ok: boolean;
  errors?: Record<string, string>;
  message?: string;
}

export async function submitAppointment(
  _prev: AppointmentState,
  formData: FormData
): Promise<AppointmentState> {
  const ip = headers().get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  const limited = rateLimit(`appt:${ip}`, 5, 60_000);
  if (!limited.ok) {
    return { ok: false, message: "Too many requests. Please try again in a minute." };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = appointmentSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0];
      if (typeof k === "string" && !errors[k]) errors[k] = issue.message;
    }
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }

  const d = parsed.data;
  // Honeypot tripped — pretend success, drop silently.
  if (d.company) redirect("/appointment/thank-you");

  const service = d.serviceSlug ? getService(d.serviceSlug) : undefined;
  const num = (v: unknown) => (v === "" || v == null ? null : Number(v));

  const record = {
    location_id: RUDYS.id,
    first_name: d.firstName,
    last_name: d.lastName,
    phone: d.phone,
    email: d.email || null,
    vehicle_year: num(d.vehicleYear),
    vehicle_make: d.vehicleMake || null,
    vehicle_model: d.vehicleModel || null,
    mileage: num(d.mileage),
    service_slug: d.serviceSlug || null,
    service_needed: service?.name || d.serviceSlug || null,
    issue_description: d.issueDescription || null,
    preferred_date: d.preferredDate || null,
    preferred_time: d.preferredTime || null,
    drivable: d.drivable ? d.drivable === "yes" : null,
    needs_towing: d.needsTowing ? d.needsTowing === "yes" : null,
    consent: true,
    status: "new" as const,
    source: d.source || "website",
  };

  // Persist (service role preferred; anon insert allowed via RLS policy).
  const db = getServiceClient() ?? getAnonClient();
  if (db) {
    const { error } = await db.from("appointment_requests").insert(record);
    if (error) {
      console.error("[appointment:insert]", error.message);
      return { ok: false, message: "Something went wrong saving your request. Please call us." };
    }
    // Best-effort lead event for attribution.
    await db.from("lead_events").insert({
      location_id: RUDYS.id,
      event_type: "appointment_request",
      source: record.source,
    });
  } else {
    console.info("[appointment:no-db] received request from", d.firstName, d.lastName);
  }

  const vehicle = [d.vehicleYear, d.vehicleMake, d.vehicleModel].filter(Boolean).join(" ");

  // Notify owner.
  await notify({
    event: "owner_new_lead",
    email: env.ownerEmail,
    ctx: {
      customerName: `${d.firstName} ${d.lastName}`,
      phone: d.phone,
      email: d.email || "",
      vehicle,
      serviceNeeded: record.service_needed || "",
      preferredDate: d.preferredDate || "",
      preferredTime: d.preferredTime || "",
      message: d.issueDescription || "",
    },
  });

  // Confirm to customer.
  if (d.email) {
    await notify({
      event: "appointment_created",
      email: d.email,
      ctx: {
        customerName: d.firstName,
        vehicle,
        serviceNeeded: record.service_needed || "",
        preferredDate: d.preferredDate || "",
        preferredTime: d.preferredTime || "",
      },
    });
  }

  redirect("/appointment/thank-you");
}
