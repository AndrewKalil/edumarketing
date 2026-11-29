import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { ABOUT_REASONS_TABLE, HISTORY_ITEMS_TABLE, PRINCIPLES_TABLE } from "./about.constants";
import type { HistoryItem, Principle, Reason } from "./about.types";

// Every live row of the school, archived included. The page hides the archived ones.
export const getReasons = (schoolId: string): Promise<Reason[]> =>
  executeQuery<Reason[]>(
    supabase.from(ABOUT_REASONS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getHistoryItems = (schoolId: string): Promise<HistoryItem[]> =>
  executeQuery<HistoryItem[]>(
    supabase.from(HISTORY_ITEMS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getPrinciples = (schoolId: string): Promise<Principle[]> =>
  executeQuery<Principle[]>(
    supabase.from(PRINCIPLES_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
