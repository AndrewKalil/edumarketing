import { createClient } from "@supabase/supabase-js";
import type { Database } from "@edumarketing/backend/types";

import { SUPABASE_ANON_KEY, SUPABASE_URL } from "~constants";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  db: { schema: "public" },
});
