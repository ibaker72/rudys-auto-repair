import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, hasDatabase, hasPublicDatabase } from "@/lib/env";

/**
 * Service-role Supabase client for trusted server code (admin, server actions,
 * data layer). Bypasses RLS — never import this into client components.
 * Returns null when the database isn't configured so callers can fall back to
 * seed data and keep the app fully functional offline.
 */
let adminClient: SupabaseClient | null = null;
export function getServiceClient(): SupabaseClient | null {
  if (!hasDatabase) return null;
  if (!adminClient) {
    adminClient = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return adminClient;
}

/** Anonymous client for low-privilege server use (e.g. public form inserts). */
let anonClient: SupabaseClient | null = null;
export function getAnonClient(): SupabaseClient | null {
  if (!hasPublicDatabase) return null;
  if (!anonClient) {
    anonClient = createClient(env.supabaseUrl, env.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return anonClient;
}
