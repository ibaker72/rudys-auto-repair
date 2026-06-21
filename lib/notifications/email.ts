import "server-only";
import { env, hasEmail } from "@/lib/env";
import { renderEmail, type NotificationEvent, type TemplateContext } from "./templates";

export interface SendEmailResult {
  ok: boolean;
  skipped?: boolean;
  error?: string;
  id?: string;
}

/**
 * Email sender abstraction over Resend. Imported dynamically so the package is
 * optional — when RESEND_API_KEY is missing, sends are logged and skipped so
 * the app keeps working in development.
 */
export async function sendEmail(
  to: string,
  event: NotificationEvent,
  ctx: TemplateContext
): Promise<SendEmailResult> {
  const { subject, html, text } = renderEmail(event, ctx);

  if (!hasEmail) {
    console.info(`[email:skipped] -> ${to} :: ${subject}`);
    return { ok: true, skipped: true };
  }

  try {
    // Dynamic import keeps resend an optional dependency.
    const { Resend } = (await import("resend")) as typeof import("resend");
    const resend = new Resend(env.resendApiKey);
    const { data, error } = await resend.emails.send({
      from: env.resendFromEmail,
      to,
      subject,
      html,
      text,
    });
    if (error) return { ok: false, error: String(error) };
    return { ok: true, id: data?.id };
  } catch (e) {
    console.error("[email:error]", e);
    return { ok: false, error: e instanceof Error ? e.message : "unknown" };
  }
}
