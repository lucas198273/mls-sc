import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;

  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

  // 🔥 Falha explícita (melhor que retornar null)
  if (!url) {
    throw new Error("VITE_SUPABASE_URL não definida");
  }

  if (!key) {
    throw new Error("VITE_SUPABASE_ANON_KEY não definida");
  }

  client = createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });

  return client;
}