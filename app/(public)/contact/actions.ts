"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { notify } from "@/lib/notifications/notify";
import { env } from "@/lib/env";

export interface ContactState {
  ok: boolean;
  errors?: Record<string, string>;
  message?: string;
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const ip = headers().get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  if (!rateLimit(`contact:${ip}`, 5, 60_000).ok) {
    return { ok: false, message: "Too many requests. Please try again shortly." };
  }

  const parsed = contactSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0];
      if (typeof k === "string" && !errors[k]) errors[k] = issue.message;
    }
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }

  const d = parsed.data;
  if (d.company) return { ok: true, message: "Thanks! We'll be in touch." };

  await notify({
    event: "owner_new_lead",
    email: env.ownerEmail,
    ctx: {
      customerName: d.name,
      phone: d.phone || "",
      email: d.email,
      serviceNeeded: "Contact form message",
      message: d.message,
    },
  });

  return { ok: true, message: "Thanks for reaching out! We'll get back to you shortly." };
}
