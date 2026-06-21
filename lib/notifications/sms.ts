import "server-only";
import { env, hasSms } from "@/lib/env";
import { renderSms, type NotificationEvent, type TemplateContext } from "./templates";

export interface SendSmsResult {
  ok: boolean;
  skipped?: boolean;
  error?: string;
  sid?: string;
}

/**
 * SMS sender abstraction over Twilio. Dynamically imported and gated by
 * SMS_ENABLED + credentials, so the package is optional and the app runs
 * without it (messages are logged and skipped).
 */
export async function sendSms(
  to: string,
  event: NotificationEvent,
  ctx: TemplateContext
): Promise<SendSmsResult> {
  const body = renderSms(event, ctx);

  if (!hasSms) {
    console.info(`[sms:skipped] -> ${to} :: ${body.slice(0, 60)}`);
    return { ok: true, skipped: true };
  }

  try {
    const twilioModule = (await import("twilio")) as unknown as {
      default: (sid: string, token: string) => {
        messages: { create: (opts: Record<string, unknown>) => Promise<{ sid: string }> };
      };
    };
    const client = twilioModule.default(env.twilioAccountSid, env.twilioAuthToken);
    const opts: Record<string, unknown> = { to, body };
    if (env.twilioMessagingServiceSid) opts.messagingServiceSid = env.twilioMessagingServiceSid;
    else opts.from = env.twilioFromNumber;
    const msg = await client.messages.create(opts);
    return { ok: true, sid: msg.sid };
  } catch (e) {
    console.error("[sms:error]", e);
    return { ok: false, error: e instanceof Error ? e.message : "unknown" };
  }
}
