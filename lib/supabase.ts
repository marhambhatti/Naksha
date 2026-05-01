import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

// Only create Supabase clients if credentials are configured
const isConfigured = supabaseUrl && supabaseAnonKey;

// Dummy client that throws helpful error if used without config
function createDummyClient(name: string): SupabaseClient {
  return new Proxy({} as SupabaseClient, {
    get() {
      throw new Error(
        `Supabase ${name} client used without configuration. ` +
        `Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY env vars.`
      );
    }
  });
}

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createDummyClient("public");

export const supabaseAdmin = (supabaseUrl && serviceRole)
  ? createClient(supabaseUrl, serviceRole, { auth: { persistSession: false } })
  : createDummyClient("admin");
