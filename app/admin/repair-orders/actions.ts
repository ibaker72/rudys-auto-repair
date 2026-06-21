"use server";

import { revalidatePath } from "next/cache";
import { getServiceClient } from "@/lib/supabase/server";
import { getRepairOrder } from "@/lib/data/queries";
import { notify } from "@/lib/notifications/notify";
import { env } from "@/lib/env";
import { estimateTotals } from "@/lib/estimate";
import { currency } from "@/lib/format";
import { vehicleLabel } from "@/lib/format";
import type { RepairStatus } from "@/lib/types";

/**
 * Update a repair order's status, log a customer-visible timeline entry, and
 * fire the appropriate notification. No-ops gracefully against seed data.
 */
export async function updateRepairStatus(roId: string, status: RepairStatus, note?: string) {
  const ro = await getRepairOrder(roId);
  if (!ro) return { ok: false };

  const db = getServiceClient();
  if (db) {
    const patch: Record<string, unknown> = { status };
    if (status === "completed") patch.completed_at = new Date().toISOString();
    await db.from("repair_orders").update(patch).eq("id", roId);
    await db.from("status_updates").insert({
      repair_order_id: roId,
      status,
      message: note || defaultMessage(status),
      customer_visible: true,
      created_by: "Staff",
    });
    // Auto-create a review request when a repair completes.
    if (status === "completed" && ro.customerId) {
      await db.from("review_requests").insert({
        location_id: ro.locationId,
        customer_id: ro.customerId,
        repair_order_id: ro.id,
        channel: "email",
        status: "pending",
      });
    }
  }

  // Customer notification for key transitions.
  if (ro.customer?.email) {
    const statusUrl = `${env.siteUrl}/status/${ro.statusToken}`;
    if (status === "waiting_approval" || status === "estimate_ready") {
      await notify({
        event: "estimate_ready",
        email: ro.customer.email,
        ctx: {
          customerName: ro.customer.firstName,
          vehicle: vehicleLabel(ro.vehicle),
          total: currency(estimateTotals(ro.items).subtotal),
          statusUrl,
        },
      });
    } else if (status === "completed") {
      await notify({
        event: "repair_completed",
        email: ro.customer.email,
        ctx: { customerName: ro.customer.firstName, vehicle: vehicleLabel(ro.vehicle), statusUrl },
      });
    } else {
      await notify({
        event: "status_update",
        email: ro.customer.email,
        ctx: { customerName: ro.customer.firstName, message: note || defaultMessage(status), statusUrl },
      });
    }
  }

  revalidatePath(`/admin/repair-orders/${roId}`);
  revalidatePath("/admin/repair-orders");
  revalidatePath("/admin");
  return { ok: true };
}

/** Add an internal or customer-visible note to the timeline. */
export async function addRepairNote(roId: string, message: string, customerVisible: boolean) {
  if (!message.trim()) return { ok: false };
  const db = getServiceClient();
  if (db) {
    await db.from("status_updates").insert({
      repair_order_id: roId,
      message: message.trim(),
      customer_visible: customerVisible,
      created_by: "Staff",
    });
  }
  revalidatePath(`/admin/repair-orders/${roId}`);
  return { ok: true };
}

function defaultMessage(status: RepairStatus): string {
  const map: Partial<Record<RepairStatus, string>> = {
    intake: "Your vehicle has been checked in.",
    diagnosing: "Our technician is inspecting your vehicle.",
    waiting_approval: "Your estimate is ready for approval.",
    approved: "Your repair is approved — thank you!",
    in_progress: "We're working on your vehicle now.",
    waiting_parts: "We're waiting on parts to arrive.",
    completed: "Your vehicle is ready for pickup!",
    picked_up: "Thanks for choosing Rudy's Auto Repair!",
  };
  return map[status] ?? "Your repair status has been updated.";
}
