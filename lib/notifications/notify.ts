import "server-only";
import { sendEmail } from "./email";
import { sendSms } from "./sms";
import type { NotificationEvent, TemplateContext } from "./templates";
import type { NotifyChannel } from "@/lib/types";

/**
 * Unified entry point for triggering a notification across one or more
 * channels. Call sites pass an event + context; channel availability and
 * fallbacks are handled internally.
 */
export async function notify(opts: {
  event: NotificationEvent;
  ctx: TemplateContext;
  email?: string | null;
  phone?: string | null;
  channels?: NotifyChannel[];
}) {
  const channels = opts.channels ?? ["email"];
  const results: Record<string, unknown> = {};
  if (channels.includes("email") && opts.email) {
    results.email = await sendEmail(opts.email, opts.event, opts.ctx);
  }
  if (channels.includes("sms") && opts.phone) {
    results.sms = await sendSms(opts.phone, opts.event, opts.ctx);
  }
  return results;
}
