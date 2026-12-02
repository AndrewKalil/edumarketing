import { createClient } from "@supabase/supabase-js";
import type { Database } from "@edumarketing/backend/types";

import { SUPABASE_ANON_KEY, SUPABASE_URL } from "~constants";

// Anonymous visitors only ever see the public_api schema.
export const supabase = createClient<Database, "public_api">(SUPABASE_URL, SUPABASE_ANON_KEY, {
  db: { schema: "public_api" },
  auth: { persistSession: false, autoRefreshToken: false },
});
