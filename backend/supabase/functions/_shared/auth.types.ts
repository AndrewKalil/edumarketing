import type { SupabaseClient } from "npm:@supabase/supabase-js@2";

export type DatabaseClient = SupabaseClient;

export interface SignedInUser {
  id: string;
  email: string | undefined;
}
