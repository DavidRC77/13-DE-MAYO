import { createClient } from "@supabase/supabase-js";

// Prefer server-only env vars for production. Fall back to public keys for local/dev convenience.
const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  // Do not throw to avoid breaking dev build; caller should handle missing client.
  // Export a dummy client could be considered, but here we throw an informative error at runtime.
  throw new Error("Faltan las variables de entorno de Supabase. Configure SUPABASE_URL y SUPABASE_SERVICE_KEY (o NEXT_PUBLIC... en desarrollo).");
}

export const supabase = createClient(url, key);
