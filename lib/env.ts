/**
 * Centralized environment access. Everything is optional so the app builds and
 * runs without external services — features light up as keys are provided.
 */

export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  supabaseUrl:
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "",
  supabaseAnonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",

  resendApiKey: process.env.RESEND_API_KEY || "",
  resendFromEmail: process.env.RESEND_FROM_EMAIL || "service@rudysautorepair.com",
  ownerEmail: process.env.OWNER_EMAIL || "owner@rudysautorepair.com",

  smsEnabled: process.env.SMS_ENABLED === "true",
  twilioAccountSid: process.env.TWILIO_ACCOUNT_SID || "",
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN || "",
  twilioMessagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_SID || "",
  twilioFromNumber: process.env.TWILIO_FROM_NUMBER || "",

  adminAccessToken: process.env.ADMIN_ACCESS_TOKEN || "",

  autofivestarApiKey: process.env.AUTOFIVESTAR_API_KEY || "",
  autofivestarApiUrl: process.env.AUTOFIVESTAR_API_URL || "",
};

/** True when a service-role Supabase connection is fully configured. */
export const hasDatabase = Boolean(env.supabaseUrl && env.supabaseServiceRoleKey);

/** True when public (anon) Supabase access is configured. */
export const hasPublicDatabase = Boolean(env.supabaseUrl && env.supabaseAnonKey);

export const hasEmail = Boolean(env.resendApiKey);
export const hasSms = Boolean(
  env.smsEnabled &&
    env.twilioAccountSid &&
    env.twilioAuthToken &&
    (env.twilioMessagingServiceSid || env.twilioFromNumber)
);
export const hasAutoFiveStar = Boolean(env.autofivestarApiKey && env.autofivestarApiUrl);
