import { RUDYS } from "@/lib/business/rudys";
import { env } from "@/lib/env";

/**
 * Centralized notification content. Events return both an email (subject/html/
 * text) and an SMS body so channels stay consistent and nothing is hardcoded
 * at the call site.
 */

export type NotificationEvent =
  | "appointment_created"
  | "appointment_confirmed"
  | "status_update"
  | "estimate_ready"
  | "repair_completed"
  | "review_request"
  | "maintenance_reminder"
  | "owner_new_lead";

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

export interface TemplateContext {
  customerName?: string;
  vehicle?: string;
  statusUrl?: string;
  reviewUrl?: string;
  message?: string;
  serviceNeeded?: string;
  preferredDate?: string;
  preferredTime?: string;
  phone?: string;
  email?: string;
  total?: string;
  reminderTitle?: string;
}

function shell(title: string, body: string): string {
  return `<!doctype html><html><body style="margin:0;background:#F9FAFB;font-family:Arial,Helvetica,sans-serif;color:#111827;">
  <div style="max-width:560px;margin:0 auto;padding:24px;">
    <div style="background:#111827;border-radius:12px 12px 0 0;padding:20px 24px;">
      <span style="color:#fff;font-size:20px;font-weight:700;">Rudy's Auto Repair</span>
      <span style="color:#EA580C;font-size:20px;font-weight:700;"> </span>
    </div>
    <div style="background:#fff;border:1px solid #E5E7EB;border-top:none;border-radius:0 0 12px 12px;padding:24px;">
      <h1 style="font-size:20px;margin:0 0 12px;">${title}</h1>
      ${body}
    </div>
    <p style="color:#6B7280;font-size:12px;text-align:center;margin-top:16px;">
      ${RUDYS.address.street}, ${RUDYS.address.city}, ${RUDYS.address.state} ${RUDYS.address.zip} ·
      <a href="tel:+1${RUDYS.phoneRaw}" style="color:#DC2626;">${RUDYS.phone}</a>
    </p>
  </div></body></html>`;
}

const btn = (href: string, label: string) =>
  `<a href="${href}" style="display:inline-block;background:#DC2626;color:#fff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:600;margin-top:8px;">${label}</a>`;

export function renderEmail(event: NotificationEvent, ctx: TemplateContext): RenderedEmail {
  const name = ctx.customerName || "there";
  const vehicle = ctx.vehicle ? ` for your ${ctx.vehicle}` : "";
  switch (event) {
    case "appointment_created":
      return {
        subject: "We received your appointment request",
        html: shell(
          "Thanks — we've got your request!",
          `<p>Hi ${name},</p><p>Thanks for choosing Rudy's Auto Repair. We received your request${vehicle} and will reach out shortly to confirm your appointment.</p>
           <p><strong>Service:</strong> ${ctx.serviceNeeded || "General service"}<br/>
           <strong>Preferred:</strong> ${ctx.preferredDate || "—"} ${ctx.preferredTime || ""}</p>
           <p>Questions? Call us at ${RUDYS.phone}.</p>`
        ),
        text: `Hi ${name}, thanks for your request${vehicle}. We'll confirm shortly. Call ${RUDYS.phone}.`,
      };
    case "appointment_confirmed":
      return {
        subject: "Your appointment is confirmed",
        html: shell(
          "You're all set!",
          `<p>Hi ${name},</p><p>Your appointment${vehicle} is confirmed for ${ctx.preferredDate || ""} ${ctx.preferredTime || ""}. See you soon!</p>`
        ),
        text: `Hi ${name}, your appointment${vehicle} is confirmed for ${ctx.preferredDate || ""} ${ctx.preferredTime || ""}.`,
      };
    case "status_update":
      return {
        subject: "Update on your repair",
        html: shell(
          "Repair update",
          `<p>Hi ${name},</p><p>${ctx.message || "We have an update on your vehicle."}</p>
           ${ctx.statusUrl ? btn(ctx.statusUrl, "View Repair Status") : ""}`
        ),
        text: `Hi ${name}, ${ctx.message || "update on your vehicle."} ${ctx.statusUrl || ""}`,
      };
    case "estimate_ready":
      return {
        subject: "Your estimate is ready for approval",
        html: shell(
          "Your estimate is ready",
          `<p>Hi ${name},</p><p>We've finished inspecting your ${ctx.vehicle || "vehicle"} and your estimate${ctx.total ? ` (${ctx.total})` : ""} is ready for your approval.</p>
           ${ctx.statusUrl ? btn(ctx.statusUrl, "Review & Approve") : ""}`
        ),
        text: `Hi ${name}, your estimate${ctx.total ? ` (${ctx.total})` : ""} is ready. Review: ${ctx.statusUrl || ""}`,
      };
    case "repair_completed":
      return {
        subject: "Your vehicle is ready for pickup",
        html: shell(
          "All done — ready for pickup!",
          `<p>Hi ${name},</p><p>Your ${ctx.vehicle || "vehicle"} is ready for pickup. Thank you for trusting Rudy's Auto Repair!</p>
           ${ctx.statusUrl ? btn(ctx.statusUrl, "View Details") : ""}`
        ),
        text: `Hi ${name}, your ${ctx.vehicle || "vehicle"} is ready for pickup! ${ctx.statusUrl || ""}`,
      };
    case "review_request":
      return {
        subject: "How did we do?",
        html: shell(
          "We'd love your feedback",
          `<p>Hi ${name},</p><p>Thanks for choosing Rudy's Auto Repair! If we earned it, a quick review means the world to our small shop.</p>
           ${btn(ctx.reviewUrl || RUDYS.reviewUrl, "Leave a Review")}`
        ),
        text: `Hi ${name}, thanks for visiting Rudy's! Leave a review: ${ctx.reviewUrl || RUDYS.reviewUrl}`,
      };
    case "maintenance_reminder":
      return {
        subject: `Maintenance reminder: ${ctx.reminderTitle || "service due"}`,
        html: shell(
          "Time for service",
          `<p>Hi ${name},</p><p>Your ${ctx.vehicle || "vehicle"} is due for <strong>${ctx.reminderTitle || "service"}</strong>. Keep it running its best — book your next visit today.</p>
           ${ctx.statusUrl ? btn(ctx.statusUrl, "Request Appointment") : btn(`${env.siteUrl}/appointment`, "Request Appointment")}`
        ),
        text: `Hi ${name}, your ${ctx.vehicle || "vehicle"} is due for ${ctx.reminderTitle || "service"}. Book: ${env.siteUrl}/appointment`,
      };
    case "owner_new_lead":
      return {
        subject: `New appointment request: ${ctx.customerName || "Customer"}`,
        html: shell(
          "New lead from the website",
          `<p><strong>${ctx.customerName}</strong> requested an appointment.</p>
           <p><strong>Phone:</strong> ${ctx.phone || "—"}<br/>
           <strong>Email:</strong> ${ctx.email || "—"}<br/>
           <strong>Vehicle:</strong> ${ctx.vehicle || "—"}<br/>
           <strong>Service:</strong> ${ctx.serviceNeeded || "—"}<br/>
           <strong>Preferred:</strong> ${ctx.preferredDate || "—"} ${ctx.preferredTime || ""}</p>
           <p><strong>Notes:</strong> ${ctx.message || "—"}</p>`
        ),
        text: `New lead: ${ctx.customerName} (${ctx.phone}). ${ctx.serviceNeeded}. ${ctx.vehicle}.`,
      };
  }
}

export function renderSms(event: NotificationEvent, ctx: TemplateContext): string {
  return renderEmail(event, ctx).text;
}
