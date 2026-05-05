import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Estudito Supabase client.
 * If VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set, the client is null
 * and the app runs in "demo mode" — useful for first-render in Lovable preview
 * before the project is connected to a Supabase backend.
 */
export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

export const isSupabaseConfigured = Boolean(supabase);
