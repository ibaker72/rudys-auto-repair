"use server";

import { revalidatePath } from "next/cache";
import { getServiceClient } from "@/lib/supabase/server";
import { getRepairOrderByToken } from "@/lib/data/queries";
import { notify } from "@/lib/notifications/notify";
import { env } from "@/lib/env";

/** Customer approves the estimate from the status portal. */
export async function approveEstimate(token: string) {
  const ro = await getRepairOrderByToken(token);
  if (!ro) return { ok: false, message: "Repair order not found." };

  const db = getServiceClient();
  if (db) {
    await db.from("repair_orders").update({ status: "approved" }).eq("status_token", token);
    await db.from("repair_order_items").update({ approved: true }).eq("repair_order_id", ro.id);
    await db.from("status_updates").insert({
      repair_order_id: ro.id,
      status: "approved",
      message: "Customer approved the estimate. Thank you!",
      customer_visible: true,
      created_by: "Customer",
    });
  }

  if (ro.customer?.email) {
    await notify({
      event: "status_update",
      email: ro.customer.email,
      ctx: {
        customerName: ro.customer.firstName,
        message: "Thanks for approving your estimate — we'll get started right away!",
        statusUrl: `${env.siteUrl}/status/${token}`,
      },
    });
  }

  revalidatePath(`/status/${token}`);
  return { ok: true, message: "Estimate approved — thank you!" };
}

/** Customer declines / requests a call about the estimate. */
export async function declineEstimate(token: string) {
  const ro = await getRepairOrderByToken(token);
  if (!ro) return { ok: false, message: "Repair order not found." };

  const db = getServiceClient();
  if (db) {
    await db.from("status_updates").insert({
      repair_order_id: ro.id,
      status: ro.status,
      message: "Customer requested a call about the estimate.",
      customer_visible: true,
      created_by: "Customer",
    });
  }

  await notify({
    event: "owner_new_lead",
    email: env.ownerEmail,
    ctx: {
      customerName: ro.customer ? `${ro.customer.firstName} ${ro.customer.lastName}` : "Customer",
      phone: ro.customer?.phone || "",
      serviceNeeded: `RO #${ro.roNumber} — customer wants to discuss the estimate`,
      message: ro.complaint || "",
    },
  });

  revalidatePath(`/status/${token}`);
  return { ok: true, message: "Got it — we'll give you a call to discuss." };
}
